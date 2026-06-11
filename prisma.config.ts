import dotenv from "dotenv";
import { defineConfig } from "prisma/config";

// Next.js loads .env.local automatically, but the Prisma CLI does not —
// it only sees what we load here.
dotenv.config({ path: ".env.local" });

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    // CLI commands (migrate, db push) need Neon's DIRECT (non-pooled) URL;
    // the pooled URL is only for the app at runtime via the driver adapter.
    url: process.env.DIRECT_URL,
  },
});
