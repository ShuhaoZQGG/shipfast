import { PrismaClient } from "@prisma/client";

// Only initialize Prisma if using Supabase (not MongoDB)
const isSupabase = process.env.DATABASE_PROVIDER === "supabase";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

let prisma: PrismaClient;

if (isSupabase) {
  prisma =
    globalForPrisma.prisma ??
    new PrismaClient({
      log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
    });

  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
} else {
  // If using MongoDB, create a dummy Prisma client that won't be used
  prisma = {} as PrismaClient;
}

export { prisma };
export default prisma;
