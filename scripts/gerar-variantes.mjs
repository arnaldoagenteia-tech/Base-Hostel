import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC_DIR = path.resolve('src/assets/images/reais');
const OUT_DIR = path.resolve('src/assets/images/reais/variantes');

const USED_PHOTOS = [
  'hero-fachada',
  'patio',
  'patio-luzes',
  'quarto-coletivo',
  'quarto-coletivo-2',
  'quarto-coletivo-3',
  'cama-detalhe',
  'quarto-camas-ferro',
  'sala-de-estar',
  'cozinha',
  'lockers',
  'vestiario',
  'recepcao-escada',
  'recepcao',
  'cozinha-completa',
  'quarto-luz-leitura',
  'vestiario-chuveiros',
  'estacao-trabalho',
  'quarto-familiar',
  'quarto-privativo',
];

const WIDTHS = [640, 1024, 1600];
const STRICT_200KB = new Set(['hero-fachada', 'patio']);
const MAX_200KB = 200 * 1024;

async function generateVariant(name, width) {
  const inputPath = path.join(SRC_DIR, `${name}.webp`);
  const outputPath = path.join(OUT_DIR, `${name}-${width}w.webp`);

  const isStrict = STRICT_200KB.has(name);
  let quality = isStrict ? 75 : 76;

  const encode = async (q) =>
    sharp(inputPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: q, effort: 5 })
      .toBuffer();

  let buffer = await encode(quality);

  // Para hero-fachada e patio, tentar <= 200 KB na versão 1600w mantendo qualidade entre 70 e 78
  if (isStrict && width === 1600) {
    while (buffer.byteLength > MAX_200KB && quality - 2 >= 70) {
      quality -= 2;
      buffer = await encode(quality);
    }
  }

  await fs.writeFile(outputPath, buffer);
  const kb = (buffer.byteLength / 1024).toFixed(1);
  return { file: `${name}-${width}w.webp`, kb, quality };
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  for (const name of USED_PHOTOS) {
    const results = [];
    for (const width of WIDTHS) {
      results.push(await generateVariant(name, width));
    }
    const summary = results.map((r) => `${r.file} (${r.kb} KB, q${r.quality})`).join(' | ');
    console.log(summary);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
