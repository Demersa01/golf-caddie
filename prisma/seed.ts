import dotenv from "dotenv";
import { PrismaNeon } from "@prisma/adapter-neon";

import { PrismaClient } from "../src/generated/prisma/client";

dotenv.config({ path: ".env.local" });

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

// Fixed ids make the seed idempotent: re-running upserts instead of duplicating.
const COURSE_ID = "seed-callippe-preserve";
const TEE_ID = "seed-callippe-blue";

// ============================================================================
// PLACEHOLDER scorecard — replace with real Callippe Preserve data.
// Par sequence, handicap indexes, yardages, slope, and rating are realistic
// inventions, NOT the actual scorecard. Course lat/lng is approximate.
// ============================================================================
const TEE = { name: "Blue", slope: 131, rating: 71.6, totalYards: 6404 };

// [par, strokeIndex (1 = hardest), yards]
const HOLES: Array<[number, number, number]> = [
  [4, 7, 392],
  [5, 3, 528],
  [4, 11, 366],
  [3, 17, 158],
  [4, 1, 437],
  [5, 9, 512],
  [3, 15, 175],
  [4, 5, 410],
  [4, 13, 348], // front 9: par 36
  [4, 8, 388],
  [3, 16, 167],
  [5, 2, 545],
  [4, 12, 359],
  [4, 4, 425],
  [3, 18, 142],
  [4, 10, 380],
  [5, 6, 501],
  [4, 14, 351], // back 9: par 36
];

async function main() {
  const course = await prisma.course.upsert({
    where: { id: COURSE_ID },
    update: {},
    create: {
      id: COURSE_ID,
      name: "Callippe Preserve Golf Course",
      city: "Pleasanton",
      state: "CA",
      lat: 37.6453,
      lng: -121.8513,
      tees: {
        create: [{ id: TEE_ID, ...TEE }],
      },
      holes: {
        create: HOLES.map(([par, handicapIndex, yards], i) => ({
          number: i + 1,
          par,
          handicapIndex,
          yardsByTee: { [TEE.name]: yards },
        })),
      },
    },
    include: { tees: true, holes: true },
  });

  console.log(
    `Seeded ${course.name}: ${course.tees.length} tee set(s), ${course.holes.length} holes`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
