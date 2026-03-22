"use client";

import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import {
  Trophy,
  Lock,
  Footprints,
  Flame,
  BookOpen,
  GraduationCap,
  Repeat,
  PenTool,
  Brain,
  Zap,
  Star,
  Award,
  Crown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types";

const ICON_MAP: Record<string, React.ReactNode> = {
  footprints: <Footprints size={28} />,
  flame: <Flame size={28} />,
  trophy: <Trophy size={28} />,
  "book-open": <BookOpen size={28} />,
  "graduation-cap": <GraduationCap size={28} />,
  repeat: <Repeat size={28} />,
  "pen-tool": <PenTool size={28} />,
  brain: <Brain size={28} />,
  zap: <Zap size={28} />,
  star: <Star size={28} />,
  award: <Award size={28} />,
  crown: <Crown size={28} />,
};

export default function ConquistasPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const gridRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    fetch("/api/achievements")
      .then((r) => r.json())
      .then(setAchievements);
  }, []);

  useEffect(() => {
    if (achievements.length === 0 || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".achievement-card", {
        scale: 0.8,
        opacity: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "back.out(1.7)",
      });
    }, gridRef);
    return () => ctx.revert();
  }, [achievements]);

  const unlocked = achievements.filter((a) => a.unlockedAt);
  const locked = achievements.filter((a) => !a.unlockedAt);

  return (
    <div className="space-y-8">
      <div>
        <h1
          className="text-3xl font-bold"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Conquistas
        </h1>
        <p className="text-text-secondary mt-1">
          {unlocked.length} de {achievements.length} desbloqueadas
        </p>
      </div>

      {/* Progress */}
      <div className="w-full h-2 bg-bg-card rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent-gold to-accent-amber rounded-full transition-all duration-1000"
          style={{
            width: `${achievements.length > 0 ? (unlocked.length / achievements.length) * 100 : 0}%`,
          }}
        />
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {achievements.map((a) => {
          const isUnlocked = !!a.unlockedAt;
          return (
            <div
              key={a.id}
              className={cn(
                "achievement-card rounded-2xl p-5 border text-center transition-all",
                isUnlocked
                  ? "bg-bg-card border-accent-gold/20 hover:border-accent-gold/40"
                  : "bg-bg-card/50 border-white/5 opacity-50"
              )}
            >
              <div
                className={cn(
                  "mx-auto w-14 h-14 rounded-xl flex items-center justify-center mb-3",
                  isUnlocked
                    ? "bg-accent-gold/15 text-accent-gold"
                    : "bg-white/5 text-text-muted"
                )}
              >
                {isUnlocked ? (
                  ICON_MAP[a.icon] ?? <Trophy size={28} />
                ) : (
                  <Lock size={24} />
                )}
              </div>
              <h3
                className={cn(
                  "font-semibold text-sm",
                  isUnlocked ? "text-text-primary" : "text-text-muted"
                )}
              >
                {a.name}
              </h3>
              <p className="text-xs text-text-muted mt-1">{a.description}</p>
              {isUnlocked && a.unlockedAt && (
                <p className="text-xs text-accent-gold/60 mt-2">
                  {new Date(a.unlockedAt).toLocaleDateString("pt-BR")}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
