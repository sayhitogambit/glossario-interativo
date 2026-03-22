import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { flashcards, userProgress } from "@/db/schema";
import { eq } from "drizzle-orm";
import { sm2 } from "@/lib/sm2";
import { xpForQuality, levelFromXp } from "@/lib/xp";
import { checkAchievements } from "@/lib/achievements";

export async function POST(request: NextRequest) {
  const { flashcardId, quality } = await request.json();

  const card = db
    .select()
    .from(flashcards)
    .where(eq(flashcards.id, flashcardId))
    .limit(1)
    .all()[0];

  if (!card) {
    return NextResponse.json({ error: "Card not found" }, { status: 404 });
  }

  // Run SM-2
  const result = sm2({
    quality,
    repetitions: card.repetitions,
    easeFactor: card.easeFactor,
    interval: card.interval,
  });

  // Update flashcard
  db.update(flashcards)
    .set({
      easeFactor: result.easeFactor,
      interval: result.interval,
      repetitions: result.repetitions,
      nextReview: result.nextReview,
      lastReview: new Date().toISOString(),
    })
    .where(eq(flashcards.id, flashcardId))
    .run();

  // Update user progress
  const progress = db.select().from(userProgress).limit(1).all()[0];
  if (progress) {
    const xpGained = xpForQuality(quality);
    const newXp = progress.xp + xpGained;
    const newLevel = levelFromXp(newXp);

    const today = new Date().toISOString().split("T")[0];
    const lastDate = progress.lastStudyDate?.split("T")[0];

    let newStreak = progress.streakDays;
    if (lastDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      newStreak = lastDate === yesterdayStr ? progress.streakDays + 1 : 1;
    }

    // Count unique terms with repetitions > 0
    const learnedCount = db
      .select()
      .from(flashcards)
      .all()
      .filter((f) => {
        if (f.id === flashcardId) return result.repetitions > 0;
        return f.repetitions > 0;
      }).length;

    db.update(userProgress)
      .set({
        xp: newXp,
        level: newLevel,
        totalReviews: progress.totalReviews + 1,
        streakDays: newStreak,
        lastStudyDate: new Date().toISOString(),
        termsLearned: learnedCount,
      })
      .where(eq(userProgress.id, progress.id))
      .run();

    const newAchievements = await checkAchievements();

    const updatedProgress = db
      .select()
      .from(userProgress)
      .limit(1)
      .all()[0];

    const updatedCard = db
      .select()
      .from(flashcards)
      .where(eq(flashcards.id, flashcardId))
      .limit(1)
      .all()[0];

    return NextResponse.json({
      updatedCard,
      xpGained,
      newAchievements,
      userProgress: updatedProgress,
    });
  }

  return NextResponse.json({ error: "No user progress" }, { status: 500 });
}
