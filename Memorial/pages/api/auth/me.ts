import type { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../../lib/auth';
import { db } from '../../../lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.cookies.token;
  const payload = token ? verifyToken(token) : null;
  if (!payload) return res.status(401).json({ error: 'Não autenticado' });
  const user = db.getUsers().find(u => u.id === payload.uid);
  if (!user) return res.status(401).json({ error: 'Sessão inválida' });
  res.json({ id: user.id, email: user.email });
}

