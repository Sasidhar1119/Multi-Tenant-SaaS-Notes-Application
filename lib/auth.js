
import jwt from 'jsonwebtoken'
import prisma from './prisma'

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_change_me'

export function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '12h' })
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (err) {
    return null
  }
}

// Return user object (without password) if token valid.
export async function getUserFromToken(token) {
  const data = verifyToken(token)
  if (!data) return null
  const user = await prisma.user.findUnique({ where: { id: data.id }, include: { tenant: true } })
  if (!user) return null
  return {
    id: user.id, email: user.email, role: user.role,
    tenantId: user.tenantId, tenant: { id: user.tenant.id, slug: user.tenant.slug, plan: user.tenant.plan }
  }
}
