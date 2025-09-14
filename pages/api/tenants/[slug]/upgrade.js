import { PrismaClient } from '@prisma/client';
import { requireAuth } from '../../../../middleware/auth';

const prisma = new PrismaClient();

async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { role, tenantId } = req.user;
  const slug = req.query.slug;

  if (role !== 'Admin') return res.status(403).json({ error: 'Admin only' });

  const tenant = await prisma.tenant.findUnique({ where: { slug } });
  if (!tenant || tenant.id !== tenantId) return res.status(403).json({ error: 'Unauthorized tenant' });

  await prisma.tenant.update({ where: { id: tenantId }, data: { plan: 'pro' } });

  res.status(200).json({ message: 'Subscription upgraded to Pro' });
}

export default requireAuth(handler);
