import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const createJobSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(10),
  tradeType: z.enum(["PLUMBING", "DRAINLAYING", "GASFITTING", "ELECTRICAL", "CARPENTRY", "GENERAL"]),
  urgency: z.enum(["EMERGENCY", "URGENT", "STANDARD", "FLEXIBLE"]),
  suburb: z.string().min(2),
  region: z.string().min(2),
  budgetMin: z.number().optional(),
  budgetMax: z.number().optional(),
  posterId: z.string(), // in real app from session
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = createJobSchema.parse(body);

    // In production require auth session and set posterId from session
    const job = await prisma.job.create({
      data: {
        title: data.title,
        description: data.description,
        tradeType: data.tradeType,
        urgency: data.urgency,
        suburb: data.suburb,
        region: data.region,
        budgetMin: data.budgetMin,
        budgetMax: data.budgetMax,
        posterId: data.posterId,
      },
    });

    // TODO: trigger matching + notifications here
    // const matches = matchTradiesToJob(job, eligibleTradies)
    // notify top matches

    return NextResponse.json({ job }, { status: 201 });
  } catch (err: any) {
    if (err.name === "ZodError") {
      return NextResponse.json({ error: err.errors }, { status: 400 });
    }
    console.error(err);
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const region = searchParams.get("region") || "Waikato";

    const jobs = await prisma.job.findMany({
      where: { status: "OPEN", region },
      orderBy: { createdAt: "desc" },
      take: 50,
      include: { poster: { select: { name: true } } },
    });

    return NextResponse.json({ jobs });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }
}
