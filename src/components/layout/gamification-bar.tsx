"use client";

import { useEffect, useState } from "react";
import { Flame, Zap } from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { ProgressRing } from "@/components/ui/progress-ring";
import type { UserProgress } from "@/types";
import { xpProgress } from "@/lib/xp";

export function GamificationBar() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    fetch("/api/progress")
      .then((r) => r.json())
      .then(setProgress)
      .catch(() => {});
  }, []);

  if (!progress) return null;

  const xp = xpProgress(progress.xp);

  return (
    <div className="fixed top-14 left-0 right-0 z-40 border-b border-white/5 bg-bg-secondary/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 h-10">
        <div className="flex items-center gap-4">
          {/* Streak */}
          <div className="flex items-center gap-1.5">
            <Flame
              size={16}
              className={
                progress.streakDays > 0
                  ? "text-accent-warm"
                  : "text-text-muted"
              }
            />
            <span className="text-sm font-medium">
              <AnimatedNumber value={progress.streakDays} duration={0.8} />
            </span>
          </div>

          {/* XP */}
          <div className="flex items-center gap-1.5">
            <Zap size={16} className="text-accent-gold" />
            <span className="text-sm font-medium">
              <AnimatedNumber value={progress.xp} duration={1} />
              <span className="text-text-muted ml-0.5">XP</span>
            </span>
          </div>
        </div>

        {/* Level + progress ring */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-text-secondary">
            Nivel {progress.level}
          </span>
          <ProgressRing
            percent={xp.percent}
            size={28}
            strokeWidth={3}
            color="var(--color-accent-gold)"
          />
        </div>
      </div>
    </div>
  );
}
