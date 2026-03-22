import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

export const terms = sqliteTable("terms", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  term: text("term").notNull(),
  slug: text("slug").notNull().unique(),
  definition: text("definition").notNull(),
  etymology: text("etymology").notNull(),
  category: text("category").notNull(),
  examples: text("examples", { mode: "json" }).notNull().$type<string[]>(),
  imageUrl: text("image_url"),
  difficultyLevel: integer("difficulty_level").notNull().default(1),
  createdAt: text("created_at").notNull().default(sql`(datetime('now'))`),
});

export const flashcards = sqliteTable("flashcards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  termId: integer("term_id")
    .notNull()
    .references(() => terms.id),
  easeFactor: real("ease_factor").notNull().default(2.5),
  interval: integer("interval").notNull().default(0),
  repetitions: integer("repetitions").notNull().default(0),
  nextReview: text("next_review").notNull(),
  lastReview: text("last_review"),
});

export const userProgress = sqliteTable("user_progress", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  termsLearned: integer("terms_learned").notNull().default(0),
  totalReviews: integer("total_reviews").notNull().default(0),
  streakDays: integer("streak_days").notNull().default(0),
  lastStudyDate: text("last_study_date"),
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
});

export const achievements = sqliteTable("achievements", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  conditionType: text("condition_type").notNull(),
  conditionValue: integer("condition_value").notNull(),
  unlockedAt: text("unlocked_at"),
});

export const studySessions = sqliteTable("study_sessions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  startedAt: text("started_at")
    .notNull()
    .default(sql`(datetime('now'))`),
  endedAt: text("ended_at"),
  termsReviewed: integer("terms_reviewed").notNull().default(0),
  correctCount: integer("correct_count").notNull().default(0),
});

export const feynmanExplanations = sqliteTable("feynman_explanations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  termId: integer("term_id")
    .notNull()
    .references(() => terms.id),
  explanation: text("explanation").notNull(),
  selfRating: integer("self_rating"),
  createdAt: text("created_at")
    .notNull()
    .default(sql`(datetime('now'))`),
});
