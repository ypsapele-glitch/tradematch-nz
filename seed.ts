/**
 * Seed script — run with: npx tsx prisma/seed.ts
 * Creates sample Waikato demand + a couple of tradies so the platform looks alive.
 */
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding TradeMatch NZ...");

  // Admin / demo homeowner
  const homeowner = await prisma.user.upsert({
    where: { email: "homeowner@demo.nz" },
    update: {},
    create: {
      email: "homeowner@demo.nz",
      name: "Demo Homeowner",
      role: "HOMEOWNER",
      passwordHash: await bcrypt.hash("demo1234", 10),
    },
  });

  // Sample tradie 1
  const tradie1 = await prisma.user.upsert({
    where: { email: "plumber@hamilton.nz" },
    update: {},
    create: {
      email: "plumber@hamilton.nz",
      name: "James Plumbing",
      role: "TRADIE",
      phone: "021 000 0001",
      passwordHash: await bcrypt.hash("demo1234", 10),
      tradieProfile: {
        create: {
          businessName: "Hamilton Fast Plumbing",
          bio: "Licensed plumber & drainlayer. Emergency callouts available.",
          trades: ["PLUMBING", "DRAINLAYING"],
          serviceRegions: ["Hamilton", "Cambridge", "Te Awamutu", "Waikato"],
          licenceNumber: "PGDB-DEMO-001",
          isVerified: true,
          isFeatured: true,
          hourlyRate: 12000, // $120
          rating: 4.8,
          reviewCount: 47,
        },
      },
      subscription: {
        create: {
          status: "ACTIVE",
          plan: "pro",
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      },
    },
  });

  // Sample tradie 2
  await prisma.user.upsert({
    where: { email: "drains@waikato.nz" },
    update: {},
    create: {
      email: "drains@waikato.nz",
      name: "Waikato Drain Solutions",
      role: "TRADIE",
      phone: "021 000 0002",
      passwordHash: await bcrypt.hash("demo1234", 10),
      tradieProfile: {
        create: {
          businessName: "Waikato Drain Solutions",
          bio: "Specialist drainlaying and CCTV inspection.",
          trades: ["DRAINLAYING", "PLUMBING"],
          serviceRegions: ["Hamilton", "Morrinsville", "Matamata"],
          licenceNumber: "PGDB-DEMO-002",
          isVerified: true,
          hourlyRate: 11000,
          rating: 4.6,
          reviewCount: 23,
        },
      },
      subscription: {
        create: {
          status: "ACTIVE",
          plan: "basic",
          currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        },
      },
    },
  });

  // Sample open jobs
  await prisma.job.createMany({
    data: [
      {
        posterId: homeowner.id,
        title: "Blocked sewer main — urgent",
        description: "Toilet and shower backing up. Possible main line blockage. Need CCTV + clear ASAP.",
        tradeType: "DRAINLAYING",
        urgency: "EMERGENCY",
        suburb: "Hamilton East",
        region: "Waikato",
        budgetMin: 30000,
        budgetMax: 80000,
        status: "OPEN",
      },
      {
        posterId: homeowner.id,
        title: "Hot water cylinder replacement",
        description: "150L mains pressure cylinder failed. Prefer same-day if possible.",
        tradeType: "PLUMBING",
        urgency: "URGENT",
        suburb: "Cambridge",
        region: "Waikato",
        budgetMin: 150000,
        budgetMax: 250000,
        status: "OPEN",
      },
      {
        posterId: homeowner.id,
        title: "New bathroom rough-in",
        description: "Renovating bathroom. Need full rough-in plumbing for shower, vanity, toilet.",
        tradeType: "PLUMBING",
        urgency: "STANDARD",
        suburb: "Te Awamutu",
        region: "Waikato",
        status: "OPEN",
      },
    ],
  });

  console.log("Seed complete.");
  console.log("Demo logins:");
  console.log("  Homeowner: homeowner@demo.nz / demo1234");
  console.log("  Tradie:    plumber@hamilton.nz / demo1234");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
