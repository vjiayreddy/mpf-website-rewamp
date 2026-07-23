import { betterAuth } from "better-auth";
import { memoryAdapter } from "better-auth/adapters/memory";

/**
 * Better Auth server instance.
 * Memory adapter for local scaffold — swap to Postgres/MySQL (Prisma/Drizzle)
 * before production.
 */
const db = memoryAdapter({});

export const auth = betterAuth({
  database: db,
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
  },
});
