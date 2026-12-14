import { PrismaClient } from "@prisma/client";

const FALLBACK_DATABASE_URL =
  "postgresql://postgres:postgres@localhost:5432/apexia?schema=public";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Singleton do PrismaClient para runtime Node.js.
 * Fornece URL de fallback segura na inicialização para que o app
 * não quebre localmente caso DATABASE_URL ainda não esteja definida.
 */
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasourceUrl: process.env.DATABASE_URL?.trim() || FALLBACK_DATABASE_URL,
    log:
      process.env.NODE_ENV === "development"
        ? ["warn", "error"]
        : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(url && url.length > 0);
}
