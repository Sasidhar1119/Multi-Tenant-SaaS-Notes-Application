import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../../../middleware/auth';

const prisma = new PrismaClient();

async function handler(req, res) {
  const { tenantId, userId } = req.user || {};

  if (!tenantId || !userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    try {
      const notes = await prisma.note.findMany({
        where: { tenantId },
        orderBy: { createdAt: 'desc' },
      });
      return res.status(200).json(notes);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch notes' });
    }
  }

  if (req.method === 'POST') {
    try {
      const { title, content } = req.body;
      const note = await prisma.note.create({
        data: { title, content, tenantId, ownerId: userId },
      });
      return res.status(201).json(note);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to create note' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

export default requireAuth(handler);
