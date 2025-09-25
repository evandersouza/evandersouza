import type { NextApiRequest, NextApiResponse } from 'next';
import { db, User } from '../../../lib/db';
import { v4 as uuid } from 'uuid';
import { signToken, authCookie } from '../../../lib/auth';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Email e senha são obrigatórios' });

  const users = db.getUsers();
  if (users.find(u => u.email === email)) return res.status(409).json({ error: 'E-mail já cadastrado' });
  const user: User = { id: uuid(), email, password };
  users.push(user);
  db.saveUsers(users);

  const token = signToken({ uid: user.id, email: user.email });
  res.setHeader('Set-Cookie', authCookie(token));
  res.json({ ok: true });
}

