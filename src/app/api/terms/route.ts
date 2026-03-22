import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { terms, flashcards } from "@/db/schema";
import { like, eq } from "drizzle-orm";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  let query = db.select().from(terms);

  if (category) {
    query = query.where(eq(terms.category, category)) as typeof query;
  }

  if (search) {
    query = query.where(like(terms.term, `%${search}%`)) as typeof query;
  }

  const allTerms = query.all();

  // Get mastery data
  const cards = db.select().from(flashcards).all();
  const masteryMap = new Map<number, number>();
  for (const card of cards) {
    // Mastery = repetitions capped at 5 as a 0-100 scale
    masteryMap.set(card.termId, Math.min(100, (card.repetitions / 5) * 100));
  }

  const result = allTerms.map((t) => ({
    ...t,
    examples: typeof t.examples === "string" ? JSON.parse(t.examples as string) : t.examples,
    mastery: masteryMap.get(t.id) ?? 0,
  }));

  return NextResponse.json(result);
}
