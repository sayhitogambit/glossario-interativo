import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { feynmanExplanations, userProgress } from "@/db/schema";
import { eq } from "drizzle-orm";
import { XP_REWARDS, levelFromXp } from "@/lib/xp";
import { checkAchievements } from "@/lib/achievements";

export async function POST(request: NextRequest) {
  const { termId, explanation, selfRating } = await request.json();

  db.insert(feynmanExplanations)
    .values({
      termId,
      explanation,
      selfRating,
    })
    .run();

  // Award XP
  const progress = db.select().from(userProgress).limit(1).all()[0];
  if (progress) {
    const newXp = progress.xp + XP_REWARDS.FEYNMAN_COMPLETE;
    db.update(userProgress)
      .set({
        xp: newXp,
        level: levelFromXp(newXp),
      })
      .where(eq(userProgress.id, progress.id))
      .run();
  }

  const newAchievements = await checkAchievements();

  return NextResponse.json({
    success: true,
    xpGained: XP_REWARDS.FEYNMAN_COMPLETE,
    newAchievements,
  });
}
