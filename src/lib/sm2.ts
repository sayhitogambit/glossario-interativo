export interface SM2Input {
  quality: number; // 1=Again, 2=Hard, 3=Good, 5=Easy
  repetitions: number;
  easeFactor: number;
  interval: number; // days
}

export interface SM2Output {
  repetitions: number;
  easeFactor: number;
  interval: number;
  nextReview: string;
}

export function sm2(input: SM2Input): SM2Output {
  const { quality, repetitions, easeFactor, interval } = input;

  let newRepetitions: number;
  let newInterval: number;
  let newEaseFactor: number;

  if (quality < 3) {
    newRepetitions = 0;
    newInterval = quality <= 1 ? 0 : 1;
  } else {
    newRepetitions = repetitions + 1;
    if (newRepetitions === 1) {
      newInterval = 1;
    } else if (newRepetitions === 2) {
      newInterval = 6;
    } else {
      newInterval = Math.round(interval * easeFactor);
    }
  }

  newEaseFactor =
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  newEaseFactor = Math.max(1.3, newEaseFactor);

  const now = new Date();
  const nextReview = new Date(now);
  nextReview.setDate(nextReview.getDate() + newInterval);

  return {
    repetitions: newRepetitions,
    easeFactor: Math.round(newEaseFactor * 100) / 100,
    interval: newInterval,
    nextReview: nextReview.toISOString(),
  };
}

export function predictIntervals(
  easeFactor: number,
  interval: number,
  repetitions: number
): Record<string, string> {
  const labels: Record<number, string> = { 1: "again", 2: "hard", 3: "good", 5: "easy" };
  const result: Record<string, string> = {};
  for (const [q, label] of Object.entries(labels)) {
    const out = sm2({ quality: Number(q), repetitions, easeFactor, interval });
    result[label] = formatInterval(out.interval);
  }
  return result;
}

function formatInterval(days: number): string {
  if (days === 0) return "agora";
  if (days === 1) return "1d";
  if (days < 30) return `${days}d`;
  if (days < 365) return `${Math.round(days / 30)}m`;
  return `${(days / 365).toFixed(1)}a`;
}
