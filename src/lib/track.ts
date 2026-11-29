// Declaração de tipos para dataLayer global
declare global {
  interface Window {
    dataLayer?: any[];
  }
}

/**
 * Dispara evento seguro para o dataLayer (compatível com GTM / GA4).
 */
export function track(event: string, params: Record<string, any> = {}): void {
  try {
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event,
        ...params,
      });
    }
  } catch (e) {
    console.error('[track error]', e);
  }
}

/**
 * Encaminha parâmetros de campanha e tracking da URL atual para o link do motor de reservas HQBeds.
 * Captura: utm_source, utm_medium, utm_campaign, utm_content, utm_term, gclid, fbclid.
 */
export function buildHqBedsUrl(baseUrl = 'https://booking.hqbeds.com.br/basehostel'): string {
  try {
    if (typeof window === 'undefined' || !window.location || !window.location.search) {
      return baseUrl;
    }

    const currentParams = new URLSearchParams(window.location.search);
    const trackingKeys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
      'gclid',
      'fbclid',
    ];

    const targetUrl = new URL(baseUrl);

    for (const key of trackingKeys) {
      const val = currentParams.get(key);
      if (val) {
        targetUrl.searchParams.set(key, val);
      }
    }

    return targetUrl.toString();
  } catch (e) {
    console.error('[buildHqBedsUrl error]', e);
    return baseUrl;
  }
}
