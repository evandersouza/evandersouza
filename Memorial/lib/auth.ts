import jwt from 'jsonwebtoken';
import { serialize } from 'cookie';

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

export type AuthToken = { uid: string; email: string };

export function signToken(payload: AuthToken) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): AuthToken | null {
  try { return jwt.verify(token, JWT_SECRET) as AuthToken; } catch { return null; }
}

export function authCookie(token: string) {
  return serialize('token', token, {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60,
  });
}

