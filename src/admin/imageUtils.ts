import { apiFetch } from './api';

const MAX_BYTES = Math.floor(1.5 * 1024 * 1024); // 1,5 MB

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), type, quality);
  });
}

async function renderCompressedBlob(bitmap: ImageBitmap, maxSide: number): Promise<Blob> {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Não foi possível processar a imagem neste navegador.');
  }

  // Recompressão no canvas remove metadados EXIF (incluindo GPS)
  ctx.drawImage(bitmap, 0, 0, width, height);

  // Tenta WebP primeiro; se o navegador não suportar (ex.: Safari/iPhone), cai para JPEG
  const webp = await canvasToBlob(canvas, 'image/webp', 0.8);
  if (webp && webp.type === 'image/webp') {
    return webp;
  }

  const jpeg = await canvasToBlob(canvas, 'image/jpeg', 0.82);
  if (jpeg && jpeg.type === 'image/jpeg') {
    return jpeg;
  }

  throw new Error('Não consegui converter essa foto. Tente outra imagem.');
}

export async function compressAndUploadPhoto(
  file: File
): Promise<{ foto_key: string; foto_url: string }> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new Error('Não consegui abrir essa foto. Tente outra ou tire um print dela.');
  }

  try {
    let blob = await renderCompressedBlob(bitmap, 1600);
    if (blob.size > MAX_BYTES) {
      blob = await renderCompressedBlob(bitmap, 1280);
    }
    if (blob.size > MAX_BYTES) {
      throw new Error('A foto ficou muito grande mesmo após reduzir. Tente outra imagem.');
    }

    const result = await apiFetch<{ foto_key: string; foto_url: string }>('/api/admin/foto', {
      method: 'POST',
      headers: { 'Content-Type': blob.type },
      body: blob,
    });

    return result;
  } finally {
    bitmap.close();
  }
}
