import { NextResponse } from "next/server";
import { db } from "@/db";
import { userProgress } from "@/db/schema";

export async function GET() {
  const progress = db.select().from(userProgress).limit(1).all()[0];
  if (!progress) {
    return NextResponse.json({
      id: 0,
      termsLearned: 0,
      totalReviews: 0,
      streakDays: 0,
      lastStudyDate: null,
      xp: 0,
      level: 1,
    });
  }
  return NextResponse.json(progress);
}
