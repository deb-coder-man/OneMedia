import { PrismaClient } from "@prisma/client/extension";

const globalForPrimsa = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma = 
    globalForPrimsa.prisma ??
    new PrismaClient({
        log: ["error", "warn"],
    });

if (process.env.NODE_ENV !== "production") globalForPrimsa.prisma = prisma;
