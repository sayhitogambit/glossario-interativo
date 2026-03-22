export interface Term {
  id: number;
  term: string;
  slug: string;
  definition: string;
  etymology: string;
  category: string;
  examples: string[];
  imageUrl: string | null;
  difficultyLevel: number;
  createdAt: string;
}

export interface Flashcard {
  id: number;
  termId: number;
  easeFactor: number;
  interval: number;
  repetitions: number;
  nextReview: string;
  lastReview: string | null;
}

export interface FlashcardWithTerm extends Flashcard {
  term: Term;
}

export interface UserProgress {
  id: number;
  termsLearned: number;
  totalReviews: number;
  streakDays: number;
  lastStudyDate: string | null;
  xp: number;
  level: number;
}

export interface Achievement {
  id: number;
  name: string;
  description: string;
  icon: string;
  conditionType: string;
  conditionValue: number;
  unlockedAt: string | null;
}

export interface StudySession {
  id: number;
  startedAt: string;
  endedAt: string | null;
  termsReviewed: number;
  correctCount: number;
}

export interface FeynmanExplanation {
  id: number;
  termId: number;
  explanation: string;
  selfRating: number | null;
  createdAt: string;
}

export interface ReviewResult {
  updatedCard: Flashcard;
  xpGained: number;
  newAchievements: Array<{
    id: number;
    name: string;
    icon: string;
    description: string;
  }>;
  userProgress: UserProgress;
}
