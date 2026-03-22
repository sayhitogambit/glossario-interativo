import { db } from "@/db";
import { achievements, userProgress, feynmanExplanations } from "@/db/schema";
import { eq, isNull, sql } from "drizzle-orm";

export async function checkAchievements(): Promise<
  Array<{ id: number; name: string; icon: string; description: string }>
> {
  const unlocked: Array<{
    id: number;
    name: string;
    icon: string;
    description: string;
  }> = [];

  const locked = db
    .select()
    .from(achievements)
    .where(isNull(achievements.unlockedAt))
    .all();

  if (locked.length === 0) return unlocked;

  const progress = db.select().from(userProgress).limit(1).all()[0];
  if (!progress) return unlocked;

  const feynmanCount = db
    .select({ count: sql<number>`count(DISTINCT term_id)` })
    .from(feynmanExplanations)
    .all()[0]?.count ?? 0;

  for (const a of locked) {
    let met = false;
    switch (a.conditionType) {
      case "reviews":
        met = progress.totalReviews >= a.conditionValue;
        break;
      case "streak":
        met = progress.streakDays >= a.conditionValue;
        break;
      case "terms_learned":
        met = progress.termsLearned >= a.conditionValue;
        break;
      case "xp":
        met = progress.xp >= a.conditionValue;
        break;
      case "level":
        met = progress.level >= a.conditionValue;
        break;
      case "feynman":
        met = feynmanCount >= a.conditionValue;
        break;
    }

    if (met) {
      db.update(achievements)
        .set({ unlockedAt: new Date().toISOString() })
        .where(eq(achievements.id, a.id))
        .run();
      unlocked.push({
        id: a.id,
        name: a.name,
        icon: a.icon,
        description: a.description,
      });
    }
  }

  return unlocked;
}
