#!/usr/bin/env node
/**
 * Script reutilizável de backfill de slugs para itens do Guia "O que fazer".
 * Uso:
 *   node scripts/backfill-slugs.mjs --local
 *   node scripts/backfill-slugs.mjs --remote
 */
import { execFileSync } from 'node:child_process';

const DB_NAME = 'basehostel-guia';
const args = process.argv.slice(2);
const isRemote = args.includes('--remote');
const targetFlag = isRemote ? '--remote' : '--local';

function slugify(input) {
  return String(input || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeSqlString(str) {
  return String(str).replace(/'/g, "''");
}

function runD1Json(sql) {
  const stdout = execFileSync(
    'npx',
    ['wrangler', 'd1', 'execute', DB_NAME, targetFlag, '--json', '--command', sql],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }
  );
  const parsed = JSON.parse(stdout);
  if (!Array.isArray(parsed) || !parsed[0]) return [];
  return parsed[0].results || [];
}

function main() {
  console.log(`[backfill-slugs] Alvo: ${DB_NAME} (${targetFlag})`);

  const categorias = runD1Json('SELECT slug FROM categorias;');
  const reserved = new Set(categorias.map((c) => String(c.slug || '').toLowerCase()));

  const itens = runD1Json('SELECT id, titulo, slug FROM itens ORDER BY id ASC;');
  if (itens.length === 0) {
    console.log('[backfill-slugs] Nenhum item encontrado na tabela itens.');
    return;
  }

  const used = new Set(reserved);
  for (const item of itens) {
    if (item.slug && String(item.slug).trim()) {
      used.add(String(item.slug).trim().toLowerCase());
    }
  }

  let updatedCount = 0;
  for (const item of itens) {
    if (item.slug && String(item.slug).trim()) {
      continue;
    }

    let base = slugify(item.titulo).slice(0, 72).replace(/-+$/, '');
    if (base.length < 3) {
      base = `item-${item.id}`;
    }

    let candidate = base;
    let suffix = 2;
    while (used.has(candidate)) {
      const suffixStr = `-${suffix}`;
      candidate = `${base.slice(0, 80 - suffixStr.length).replace(/-+$/, '')}${suffixStr}`;
      suffix += 1;
    }

    used.add(candidate);
    runD1Json(
      `UPDATE itens SET slug = '${escapeSqlString(candidate)}' WHERE id = ${Number(item.id)};`
    );
    item.slug = candidate;
    updatedCount += 1;
  }

  console.log(`[backfill-slugs] Itens atualizados: ${updatedCount} de ${itens.length}`);
  console.log('id | titulo | slug');
  console.log('---|--------|-----');
  for (const item of itens) {
    console.log(`${item.id} | ${item.titulo} | ${item.slug}`);
  }
}

main();
