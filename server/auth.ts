import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const SYNC_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const TOKEN_TTL_SEC = 60 * 60 * 24 * 30; // 30 days

function getTokenSecret(): string {
  const secret = process.env.API_TOKEN_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error('API_TOKEN_SECRET (min 16 chars) is required');
  }
  return secret;
}

export function sha256Hex(value: string): string {
  return createHash('sha256').update(value).digest('hex');
}

export function generateSyncCode(): string {
  const bytes = randomBytes(12);
  let raw = '';
  for (let i = 0; i < 12; i++) {
    raw += SYNC_ALPHABET[bytes[i] % SYNC_ALPHABET.length];
  }
  return `QF-${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8, 12)}`;
}

export function normalizeSyncCode(code: string): string {
  return code.trim().toUpperCase();
}

interface TokenPayload {
  sub: string;
  iat: number;
  exp: number;
}

export function signPlayerToken(playerId: string): string {
  const secret = getTokenSecret();
  const now = Math.floor(Date.now() / 1000);
  const payload: TokenPayload = {
    sub: playerId,
    iat: now,
    exp: now + TOKEN_TTL_SEC,
  };
  const headerB64 = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sigB64 = createHmac('sha256', secret).update(`${headerB64}.${payloadB64}`).digest('base64url');
  return `${headerB64}.${payloadB64}.${sigB64}`;
}

export function verifyPlayerToken(token: string): string | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sigB64] = parts;
    const secret = getTokenSecret();
    const expectedSig = createHmac('sha256', secret)
      .update(`${headerB64}.${payloadB64}`)
      .digest('base64url');

    const providedBuf = Buffer.from(sigB64);
    const expectedBuf = Buffer.from(expectedSig);
    if (providedBuf.length !== expectedBuf.length) return null;
    if (!timingSafeEqual(providedBuf, expectedBuf)) return null;

    const payload = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as TokenPayload;
    if (!payload.sub || typeof payload.exp !== 'number') return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload.sub;
  } catch {
    return null;
  }
}
