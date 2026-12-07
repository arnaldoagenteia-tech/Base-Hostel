import { errorResponse, jsonResponse, type AdminContext } from '../../_lib/types';

const MAX_PHOTO_BYTES = Math.floor(1.5 * 1024 * 1024); // 1,5 MB = 1.572.864 bytes

function hasWebpSignature(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 12) return false;
  // Bytes 0..3: "RIFF" (0x52, 0x49, 0x46, 0x46)
  // Bytes 8..11: "WEBP" (0x57, 0x45, 0x42, 0x50)
  return (
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  );
}

function hasJpegSignature(bytes: Uint8Array): boolean {
  if (bytes.byteLength < 3) return false;
  return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
}

export const onRequestPost = async (context: AdminContext): Promise<Response> => {
  const contentType = context.request.headers.get('content-type')?.toLowerCase() ?? '';
  const isWebp = contentType.startsWith('image/webp');
  const isJpeg = contentType.startsWith('image/jpeg');

  if (!isWebp && !isJpeg) {
    return errorResponse('tipo_arquivo_nao_suportado', 415);
  }

  const contentLength = context.request.headers.get('content-length');
  if (contentLength && Number(contentLength) > MAX_PHOTO_BYTES) {
    return errorResponse('arquivo_muito_grande', 413);
  }

  let buffer: ArrayBuffer;
  try {
    buffer = await context.request.arrayBuffer();
  } catch {
    return errorResponse('erro_leitura_arquivo', 400);
  }

  if (buffer.byteLength === 0) {
    return errorResponse('arquivo_vazio', 400);
  }

  if (buffer.byteLength > MAX_PHOTO_BYTES) {
    return errorResponse('arquivo_muito_grande', 413);
  }

  const bytes = new Uint8Array(buffer);
  if (isWebp && !hasWebpSignature(bytes)) {
    return errorResponse('assinatura_webp_invalida', 415);
  }
  if (isJpeg && !hasJpegSignature(bytes)) {
    return errorResponse('assinatura_jpeg_invalida', 415);
  }

  try {
    const ext = isJpeg ? 'jpg' : 'webp';
    const mime = isJpeg ? 'image/jpeg' : 'image/webp';
    const key = `${crypto.randomUUID().toLowerCase()}.${ext}`;
    await context.env.FOTOS.put(key, buffer, {
      httpMetadata: { contentType: mime },
    });

    return jsonResponse(
      {
        foto_key: key,
        foto_url: `/api/foto/${key}`,
      },
      201
    );
  } catch {
    return errorResponse('erro_interno', 500);
  }
};
