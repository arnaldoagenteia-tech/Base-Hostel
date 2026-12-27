import { createRemoteJWKSet, jwtVerify } from 'jose';
import { errorResponse, type AdminContext } from '../../_lib/types';

// Cache do JWKS em escopo de módulo por team domain
let cachedDomain: string | null = null;
let cachedJwks: ReturnType<typeof createRemoteJWKSet> | null = null;

function getJwks(teamDomain: string): ReturnType<typeof createRemoteJWKSet> {
  if (!cachedJwks || cachedDomain !== teamDomain) {
    cachedDomain = teamDomain;
    cachedJwks = createRemoteJWKSet(new URL(`${teamDomain}/cdn-cgi/access/certs`));
  }
  return cachedJwks;
}

function parseAdminEmails(raw: string | undefined): Set<string> {
  if (!raw) return new Set();
  return new Set(
    raw
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean)
  );
}

function getCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}

const MUTATING_METHODS = new Set(['POST', 'PUT', 'DELETE']);

export const onRequest = async (context: AdminContext): Promise<Response> => {
  const { request, env } = context;
  const url = new URL(request.url);
  const allowedEmails = parseAdminEmails(env.ADMIN_EMAILS);

  let verifiedEmail: string | null = null;

  // BYPASS SOMENTE LOCAL: .dev.vars NUNCA vai para produção (está no .gitignore).
  // Só é aceito quando o hostname é exatamente localhost ou 127.0.0.1.
  const isLocalHost = url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  if (isLocalHost && env.DEV_BYPASS_EMAIL) {
    const candidate = env.DEV_BYPASS_EMAIL.trim().toLowerCase();
    if (allowedEmails.has(candidate)) {
      verifiedEmail = candidate;
    }
  }

  if (!verifiedEmail) {
    const teamDomain = env.ACCESS_TEAM_DOMAIN?.replace(/\/+$/, '');
    const aud = env.ACCESS_AUD?.trim();

    if (!teamDomain || !aud) {
      return errorResponse('nao_autorizado', 401);
    }

    const token =
      request.headers.get('Cf-Access-Jwt-Assertion')?.trim() ||
      getCookieValue(request.headers.get('Cookie'), 'CF_Authorization');

    if (!token) {
      return errorResponse('nao_autorizado', 401);
    }

    try {
      const jwks = getJwks(teamDomain);
      const { payload } = await jwtVerify(token, jwks, {
        algorithms: ['RS256'],
        audience: aud,
        issuer: teamDomain,
      });

      const emailClaim = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
      if (!emailClaim) {
        return errorResponse('nao_autorizado', 401);
      }
      if (!allowedEmails.has(emailClaim)) {
        return errorResponse('email_sem_permissao', 403, {
          mensagem: 'Este e-mail não tem permissão para o painel',
        });
      }

      verifiedEmail = emailClaim;
    } catch {
      return errorResponse('nao_autorizado', 401);
    }
  }

  // Proteção CSRF para métodos de escrita: exigir Origin === url.origin
  if (MUTATING_METHODS.has(request.method.toUpperCase())) {
    const origin = request.headers.get('Origin');
    if (!origin || origin !== url.origin) {
      return errorResponse('origem_invalida', 403);
    }
  }

  context.data.email = verifiedEmail;

  const response = await context.next();

  // Garantir cabeçalhos padrão em toda resposta /api/admin/*
  const headers = new Headers(response.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json; charset=utf-8');
  }
  headers.set('Cache-Control', 'no-store');

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
};
