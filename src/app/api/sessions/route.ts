import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { studySessions } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  const { action, sessionId, termsReviewed, correctCount } =
    await request.json();

  if (action === "start") {
    const result = db
      .insert(studySessions)
      .values({
        startedAt: new Date().toISOString(),
      })
      .run();
    return NextResponse.json({ sessionId: result.lastInsertRowid });
  }

  if (action === "end" && sessionId) {
    db.update(studySessions)
      .set({
        endedAt: new Date().toISOString(),
        termsReviewed: termsReviewed ?? 0,
        correctCount: correctCount ?? 0,
      })
      .where(eq(studySessions.id, sessionId))
      .run();
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}

export async function GET() {
  const sessions = db.select().from(studySessions).all();
  return NextResponse.json(sessions);
}
