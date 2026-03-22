import { NextResponse } from "next/server";
import { db } from "@/db";
import { flashcards, terms } from "@/db/schema";
import { lte, eq } from "drizzle-orm";

export async function GET() {
  const now = new Date().toISOString();

  const dueCards = db
    .select()
    .from(flashcards)
    .where(lte(flashcards.nextReview, now))
    .all();

  const result = dueCards.map((card) => {
    const term = db
      .select()
      .from(terms)
      .where(eq(terms.id, card.termId))
      .limit(1)
      .all()[0];
    return {
      ...card,
      term: {
        ...term,
        examples:
          typeof term.examples === "string"
            ? JSON.parse(term.examples as string)
            : term.examples,
      },
    };
  });

  return NextResponse.json(result);
}
