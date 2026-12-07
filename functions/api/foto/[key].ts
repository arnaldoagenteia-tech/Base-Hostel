interface KVNamespace {
  get(key: string, type: 'arrayBuffer'): Promise<ArrayBuffer | null>;
}

interface Env {
  FOTOS: KVNamespace;
}

const KEY_REGEX = /^[a-z0-9-]{8,64}\.webp$/;

export const onRequestGet = async (context: {
  params: { key?: string | string[] };
  env: Env;
}): Promise<Response> => {
  const rawKey = context.params?.key;
  const key = Array.isArray(rawKey) ? rawKey.join('/') : rawKey ?? '';

  if (!KEY_REGEX.test(key)) {
    return new Response('Not Found', { status: 404 });
  }

  try {
    const data = await context.env.FOTOS.get(key, 'arrayBuffer');
    if (!data) {
      return new Response('Not Found', { status: 404 });
    }

    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not Found', { status: 404 });
  }
};
