import type { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { slug, author, text } = req.body || {};
  if (!slug || !author || !text) return res.status(400).json({ error: 'Dados incompletos' });
  const memorials = db.getMemorials();
  const mem = memorials.find(m => m.slug === slug);
  if (!mem) return res.status(404).json({ error: 'Memorial não encontrado' });
  mem.messages.push({ author, text, createdAt: new Date().toISOString() });
  db.saveMemorials(memorials);
  res.json({ ok: true });
}

