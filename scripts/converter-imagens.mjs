/**
 * REGRA PARA O FUTURO:
 * Ao adicionar imagem nova em src/assets: rodar `npm run imagens` e importar o arquivo .webp no componente.
 */

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ASSETS_DIR = path.resolve('src/assets');
const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png']);

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

function getAllFiles(dirPath, arrayOfFiles = []) {
  if (!fs.existsSync(dirPath)) return arrayOfFiles;
  const files = fs.readdirSync(dirPath);

  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push(fullPath);
    }
  }

  return arrayOfFiles;
}

async function convertImages() {
  const allFiles = getAllFiles(ASSETS_DIR);
  const targets = allFiles.filter(file => {
    const ext = path.extname(file).toLowerCase();
    return SUPPORTED_EXTS.has(ext);
  });

  const results = [];
  let convertedCount = 0;
  let skippedCount = 0;

  for (const file of targets) {
    const ext = path.extname(file);
    const webpPath = file.slice(0, -ext.length) + '.webp';
    const relativePath = path.relative(process.cwd(), file);
    const beforeBytes = fs.statSync(file).size;

    if (fs.existsSync(webpPath)) {
      const afterBytes = fs.statSync(webpPath).size;
      results.push({
        arquivo: relativePath,
        antes: formatBytes(beforeBytes),
        depois: `${formatBytes(afterBytes)} (já existia)`,
      });
      skippedCount++;
      continue;
    }

    const isHero = path.basename(file).toLowerCase().includes('hero');
    const maxWidth = isHero ? 1920 : 1200;

    await sharp(file)
      .resize({
        width: maxWidth,
        withoutEnlargement: true,
      })
      .webp({ quality: 78 })
      .toFile(webpPath);

    const afterBytes = fs.statSync(webpPath).size;
    results.push({
      arquivo: relativePath,
      antes: formatBytes(beforeBytes),
      depois: formatBytes(afterBytes),
    });
    convertedCount++;
  }

  console.log('\n=== Tabela de Conversão de Imagens (src/assets) ===\n');
  console.table(results);
  console.log(`\nResumo: ${convertedCount} convertida(s), ${skippedCount} já existente(s).\n`);
}

convertImages().catch(err => {
  console.error('Erro ao converter imagens:', err);
  process.exit(1);
});
