import type { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/db';
import { signToken, authCookie } from '../../../lib/auth';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email e senha são obrigatórios' });
  const user = db.getUsers().find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });
  const token = signToken({ uid: user.id, email: user.email });
  res.setHeader('Set-Cookie', authCookie(token));
  res.json({ ok: true });
}

