import { NextResponse } from "next/server";
import { db } from "@/db";
import { achievements } from "@/db/schema";

export async function GET() {
  const all = db.select().from(achievements).all();
  return NextResponse.json(all);
}
