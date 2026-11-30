import crypto from 'crypto';

const AUTH_COOKIE_NAME = 'diferensa_session';
const SECRET_KEY = process.env.AUTH_SECRET || 'diferensa-super-secure-secret-key-2026';

export interface AuthSessionUser {
  id: string;
  name: string;
  email: string;
  school: string;
  role: 'teacher' | 'admin';
}

/**
 * Hash password menggunakan scrypt dengan salt acak
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return `${salt}:${derivedKey.toString('hex')}`;
}

/**
 * Verifikasi kecocokan password dengan hash scrypt
 */
export function verifyPassword(password: string, combinedHash: string): boolean {
  try {
    const [salt, key] = combinedHash.split(':');
    if (!salt || !key) return false;
    const keyBuffer = Buffer.from(key, 'hex');
    const derivedKey = crypto.scryptSync(password, salt, 64);
    return crypto.timingSafeEqual(keyBuffer, derivedKey);
  } catch {
    return false;
  }
}

/**
 * Buat signed token cookie untuk session pengguna
 */
export function signSessionToken(payload: AuthSessionUser): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SECRET_KEY)
    .update(data)
    .digest('base64url');
  return `${data}.${signature}`;
}

/**
 * Verifikasi dan decode signed token cookie
 */
export function verifySessionToken(token: string): AuthSessionUser | null {
  try {
    const [data, signature] = token.split('.');
    if (!data || !signature) return null;

    const expectedSignature = crypto
      .createHmac('sha256', SECRET_KEY)
      .update(data)
      .digest('base64url');

    const expectedBuf = Buffer.from(expectedSignature);
    const actualBuf = Buffer.from(signature);

    if (expectedBuf.length !== actualBuf.length || !crypto.timingSafeEqual(expectedBuf, actualBuf)) {
      return null;
    }

    const jsonStr = Buffer.from(data, 'base64url').toString('utf8');
    return JSON.parse(jsonStr) as AuthSessionUser;
  } catch {
    return null;
  }
}

export { AUTH_COOKIE_NAME };
