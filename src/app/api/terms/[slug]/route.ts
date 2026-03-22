import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { terms, flashcards, feynmanExplanations } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const term = db
    .select()
    .from(terms)
    .where(eq(terms.slug, slug))
    .limit(1)
    .all()[0];

  if (!term) {
    return NextResponse.json({ error: "Term not found" }, { status: 404 });
  }

  const card = db
    .select()
    .from(flashcards)
    .where(eq(flashcards.termId, term.id))
    .limit(1)
    .all()[0];

  const explanations = db
    .select()
    .from(feynmanExplanations)
    .where(eq(feynmanExplanations.termId, term.id))
    .all();

  return NextResponse.json({
    ...term,
    examples:
      typeof term.examples === "string"
        ? JSON.parse(term.examples as string)
        : term.examples,
    flashcard: card ?? null,
    feynmanExplanations: explanations,
  });
}
