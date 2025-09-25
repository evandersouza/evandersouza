import type { NextApiRequest, NextApiResponse } from 'next';
import slugify from 'slugify';
import { v4 as uuid } from 'uuid';
import { db, Memorial } from '../../../lib/db';
import { verifyToken } from '../../../lib/auth';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const token = req.cookies.token;
  const payload = token ? verifyToken(token) : null;
  if (!payload) return res.status(401).json({ error: 'Não autenticado' });

  const { name, birthDate, deathDate, location, bio, photos = [], videos = [], messages = [] } = req.body || {};
  if (!name) return res.status(400).json({ error: 'Nome é obrigatório' });

  const slug = slugify(name, { lower: true, strict: true });
  const existing = db.getMemorials();
  if (existing.find(m => m.slug === slug)) return res.status(409).json({ error: 'Já existe memorial com este nome (slug)' });

  const memorial: Memorial = { id: uuid(), userId: payload.uid, name, slug, birthDate, deathDate, location, bio, photos, videos, messages };
  existing.push(memorial);
  db.saveMemorials(existing);
  res.json({ ok: true, slug });
}
