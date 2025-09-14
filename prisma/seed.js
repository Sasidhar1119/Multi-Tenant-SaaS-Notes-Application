import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password', 10);

  await prisma.tenant.create({
    data: {
      name: 'Acme',
      slug: 'acme',
      users: {
        create: [
          { email: 'admin@acme.test', password: hashedPassword, role: 'Admin' },
          { email: 'user@acme.test', password: hashedPassword, role: 'Member' },
        ],
      },
    },
  });

  await prisma.tenant.create({
    data: {
      name: 'Globex',
      slug: 'globex',
      users: {
        create: [
          { email: 'admin@globex.test', password: hashedPassword, role: 'Admin' },
          { email: 'user@globex.test', password: hashedPassword, role: 'Member' },
        ],
      },
    },
  });
}

main()
  .then(() => console.log('✅ Seeding finished'))
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect());
