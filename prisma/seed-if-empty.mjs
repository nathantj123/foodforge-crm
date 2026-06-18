import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

try {
  const accountCount = await prisma.account.count();
  await prisma.$disconnect();

  if (accountCount === 0) {
    await import("./seed.mjs");
  }
} catch (error) {
  await prisma.$disconnect();
  throw error;
}
