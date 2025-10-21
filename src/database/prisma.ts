import { PrismaClient } from '@prisma/client'

export const prisma = new PrismaClient()

async function shutdown() {
  await prisma.$disconnect()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
