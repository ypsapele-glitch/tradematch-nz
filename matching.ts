/**
 * Core matching engine for TradeMatch NZ
 * Matches open jobs to eligible tradies based on region, trade, urgency and subscription tier.
 */

export type TradeType = "PLUMBING" | "DRAINLAYING" | "GASFITTING" | "ELECTRICAL" | "CARPENTRY" | "GENERAL";
export type Urgency = "EMERGENCY" | "URGENT" | "STANDARD" | "FLEXIBLE";

export interface MatchableJob {
  id: string;
  tradeType: TradeType;
  urgency: Urgency;
  suburb: string;
  region: string;
}

export interface MatchableTradie {
  id: string;
  userId: string;
  trades: TradeType[];
  serviceRegions: string[];
  isVerified: boolean;
  isFeatured: boolean;
  plan: "basic" | "pro" | "none";
}

export interface MatchResult {
  tradieId: string;
  score: number;
  reasons: string[];
}

/**
 * Score and rank tradies for a given job.
 * Higher score = better match / higher priority.
 */
export function matchTradiesToJob(job: MatchableJob, tradies: MatchableTradie[]): MatchResult[] {
  const results: MatchResult[] = [];

  for (const tradie of tradies) {
    // Must offer the trade
    if (!tradie.trades.includes(job.tradeType) && !tradie.trades.includes("GENERAL")) {
      continue;
    }

    // Must cover the region (simple string match — improve with geo later)
    const regionMatch =
      tradie.serviceRegions.some(
        (r) =>
          r.toLowerCase() === job.region.toLowerCase() ||
          r.toLowerCase() === job.suburb.toLowerCase() ||
          job.region.toLowerCase().includes(r.toLowerCase())
      );

    if (!regionMatch) continue;

    let score = 50;
    const reasons: string[] = ["Trade match", "Region match"];

    // Subscription tier boost
    if (tradie.plan === "pro") {
      score += 30;
      reasons.push("Pro subscriber");
    } else if (tradie.plan === "basic") {
      score += 10;
      reasons.push("Basic subscriber");
    }

    // Verification & featured
    if (tradie.isVerified) {
      score += 15;
      reasons.push("Verified licence");
    }
    if (tradie.isFeatured) {
      score += 10;
      reasons.push("Featured");
    }

    // Urgency priority: Pro + verified get emergency jobs first
    if (job.urgency === "EMERGENCY") {
      if (tradie.plan === "pro") score += 20;
      if (tradie.isVerified) score += 10;
    }

    results.push({
      tradieId: tradie.id,
      score,
      reasons,
    });
  }

  // Sort highest score first
  return results.sort((a, b) => b.score - a.score);
}

/**
 * Simple helper to decide how many tradies to notify for a job.
 */
export function getNotifyLimit(urgency: Urgency): number {
  switch (urgency) {
    case "EMERGENCY":
      return 8;
    case "URGENT":
      return 5;
    default:
      return 3;
  }
}
