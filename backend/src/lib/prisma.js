import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../generated/prisma/client.ts";

// Get database connection URL
const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is missing from .env");
}

// Create PostgreSQL adapter
const adapter = new PrismaPg({
  connectionString,
});

// Create a single Prisma Client instance
export const prisma = new PrismaClient({
  adapter,
});