export const XP_REWARDS = {
  REVIEW_AGAIN: 2,
  REVIEW_HARD: 5,
  REVIEW_GOOD: 10,
  REVIEW_EASY: 15,
  FEYNMAN_COMPLETE: 20,
  SESSION_COMPLETE: 25,
  STREAK_BONUS: 5,
} as const;

export function xpForQuality(quality: number): number {
  switch (quality) {
    case 1: return XP_REWARDS.REVIEW_AGAIN;
    case 2: return XP_REWARDS.REVIEW_HARD;
    case 3: return XP_REWARDS.REVIEW_GOOD;
    case 5: return XP_REWARDS.REVIEW_EASY;
    default: return 0;
  }
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (25 * level * (level + 1) <= xp) {
    level++;
  }
  return level;
}

export function xpForLevel(level: number): number {
  return 25 * (level - 1) * level;
}

export function xpProgress(xp: number): {
  current: number;
  needed: number;
  percent: number;
  level: number;
} {
  const level = levelFromXp(xp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const progress = xp - currentLevelXp;
  const needed = nextLevelXp - currentLevelXp;
  return {
    current: progress,
    needed,
    percent: needed > 0 ? Math.round((progress / needed) * 100) : 100,
    level,
  };
}
