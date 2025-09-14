import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../../../middleware/auth';

const prisma = new PrismaClient();

async function handler(req, res) {
  const { tenantId, userId, role } = req.user;
  const noteId = Number(req.query.id);

  const note = await prisma.note.findUnique({ where: { id: noteId } });
  if (!note || note.tenantId !== tenantId) return res.status(404).json({ error: 'Note not found' });

  if (req.method === 'GET') {
    return res.status(200).json(note);
  }

  if (req.method === 'PUT') {
    if (note.ownerId !== userId && role !== 'Admin') {
      return res.status(403).json({ error: 'Not authorized to update this note' });
    }
    const { title, content } = req.body;
    const updatedNote = await prisma.note.update({ where: { id: noteId }, data: { title, content } });
    return res.status(200).json(updatedNote);
  }

  if (req.method === 'DELETE') {
    if (note.ownerId !== userId && role !== 'Admin') {
      return res.status(403).json({ error: 'Not authorized to delete this note' });
    }
    await prisma.note.delete({ where: { id: noteId } });
    return res.status(204).end();
  }

  return res.status(405).end();
}

export default requireAuth(handler);
