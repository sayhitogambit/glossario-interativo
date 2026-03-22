"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Flame,
  Zap,
  BookOpen,
  Layers,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { ProgressRing } from "@/components/ui/progress-ring";
import { xpProgress } from "@/lib/xp";
import type { UserProgress, FlashcardWithTerm } from "@/types";

export default function DashboardPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [dueCards, setDueCards] = useState<FlashcardWithTerm[]>([]);
  const containerRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    Promise.all([
      fetch("/api/progress").then((r) => r.json()),
      fetch("/api/flashcards").then((r) => r.json()),
    ]).then(([p, cards]) => {
      setProgress(p);
      setDueCards(cards);
    });
  }, []);

  useEffect(() => {
    if (!progress || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".dash-card", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, [progress]);

  if (!progress) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const xp = xpProgress(progress.xp);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Header */}
      <div className="dash-card">
        <h1 className="text-3xl font-bold" style={{ fontFamily: "var(--font-playfair)" }}>
          Bem-vindo de volta
        </h1>
        <p className="text-text-secondary mt-1">
          Continue dominando o vocabulario academico.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          icon={<Flame className="text-accent-warm" size={24} />}
          label="Sequencia"
          value={progress.streakDays}
          suffix="dias"
          className="dash-card"
        />
        <StatCard
          icon={<Zap className="text-accent-gold" size={24} />}
          label="XP Total"
          value={progress.xp}
          className="dash-card"
        />
        <StatCard
          icon={<BookOpen className="text-accent-purple" size={24} />}
          label="Termos Aprendidos"
          value={progress.termsLearned}
          suffix="/30"
          className="dash-card"
        />
        <StatCard
          icon={<Layers className="text-info" size={24} />}
          label="Revisoes"
          value={progress.totalReviews}
          className="dash-card"
        />
      </div>

      {/* Level progress */}
      <div className="dash-card bg-bg-card rounded-2xl p-6 border border-white/5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-lg font-semibold">Nivel {progress.level}</h2>
            <p className="text-sm text-text-secondary">
              {xp.current} / {xp.needed} XP para o proximo nivel
            </p>
          </div>
          <ProgressRing
            percent={xp.percent}
            size={56}
            strokeWidth={4}
            color="var(--color-accent-gold)"
          >
            <span className="text-xs font-bold text-accent-gold">
              {xp.percent}%
            </span>
          </ProgressRing>
        </div>
        <div className="w-full h-2 bg-bg-primary rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-gold to-accent-amber rounded-full transition-all duration-1000"
            style={{ width: `${xp.percent}%` }}
          />
        </div>
      </div>

      {/* Due cards + Quick start */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="dash-card bg-bg-card rounded-2xl p-6 border border-white/5">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <Layers size={20} className="text-accent-gold" />
            Revisoes Pendentes
          </h2>
          {dueCards.length > 0 ? (
            <>
              <p className="text-4xl font-bold text-accent-gold">
                <AnimatedNumber value={dueCards.length} />
              </p>
              <p className="text-sm text-text-secondary mt-1">
                {dueCards.length === 1 ? "cartao aguarda" : "cartoes aguardam"}{" "}
                revisao
              </p>
              <Link
                href="/flashcards"
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-accent-gold text-bg-primary font-semibold rounded-xl hover:brightness-110 transition-all"
              >
                Revisar agora
                <ArrowRight size={16} />
              </Link>
            </>
          ) : (
            <div className="text-center py-4">
              <Sparkles className="mx-auto text-accent-gold mb-2" size={32} />
              <p className="text-text-secondary">
                Tudo em dia! Volte amanha.
              </p>
            </div>
          )}
        </div>

        <div className="dash-card bg-bg-card rounded-2xl p-6 border border-white/5">
          <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
            <BookOpen size={20} className="text-accent-purple" />
            Explorar Glossario
          </h2>
          <p className="text-sm text-text-secondary mb-4">
            Navegue pelos 30 termos essenciais das ciencias humanas e aprofunde
            seu conhecimento.
          </p>
          <Link
            href="/glossario"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-accent-purple/30 text-accent-purple rounded-xl hover:bg-accent-purple/10 transition-all"
          >
            Ver glossario
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  suffix,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  suffix?: string;
  className?: string;
}) {
  return (
    <div
      className={`bg-bg-card rounded-2xl p-5 border border-white/5 ${className}`}
    >
      <div className="mb-2">{icon}</div>
      <div className="text-2xl font-bold">
        <AnimatedNumber value={value} />
        {suffix && (
          <span className="text-sm text-text-muted ml-1">{suffix}</span>
        )}
      </div>
      <div className="text-sm text-text-secondary">{label}</div>
    </div>
  );
}
