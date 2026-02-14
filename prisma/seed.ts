import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { PrismaClient } from '../generated/prisma/client.js'

const adapter = new PrismaBetterSqlite3({
  url: "file:./dev.db"
})

const prisma = new PrismaClient({ adapter })

async function main() {
  await prisma.postCategory.deleteMany()
  await prisma.post.deleteMany()
  await prisma.category.deleteMany()
  await prisma.profile.deleteMany()
  await prisma.user.deleteMany()
  await prisma.tenant.deleteMany()

  const tenant1 = await prisma.tenant.create({
    data: {},
  })

  const tenant2 = await prisma.tenant.create({
    data: {},
  })

  const user1 = await prisma.user.create({
    data: {
      tenantId: tenant1.id,
    },
  })

  const user2 = await prisma.user.create({
    data: {
      tenantId: tenant1.id,
    },
  })

  const user3 = await prisma.user.create({
    data: {
      tenantId: tenant2.id,
    },
  })

  await prisma.profile.create({
    data: {
      id: 1,
      userId: user1.id,
    },
  })

  await prisma.profile.create({
    data: {
      id: 2,
      userId: user3.id,
    },
  })

  const category1 = await prisma.category.create({
    data: { id: 1 },
  })

  const category2 = await prisma.category.create({
    data: { id: 2 },
  })

  const category3 = await prisma.category.create({
    data: { id: 3 },
  })

  const post1 = await prisma.post.create({
    data: { id: 1 },
  })

  const post2 = await prisma.post.create({
    data: { id: 2 },
  })

  await prisma.postCategory.createMany({
    data: [
      { postId: post1.id, categoryId: category1.id },
      { postId: post1.id, categoryId: category2.id },
      { postId: post2.id, categoryId: category3.id },
    ],
  })
}

main()
  .catch((e) => {
    console.error('Error en seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
