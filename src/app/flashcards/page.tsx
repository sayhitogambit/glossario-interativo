"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { Layers, ArrowRight, Sparkles, RotateCcw } from "lucide-react";
import { CATEGORIES, RATING_CONFIG, type CategoryKey } from "@/lib/constants";
import { predictIntervals } from "@/lib/sm2";
import { useSound } from "@/components/providers/sound-provider";
import { useConfetti } from "@/components/ui/confetti-burst";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import type { FlashcardWithTerm, ReviewResult } from "@/types";

export default function FlashcardsPage() {
  const router = useRouter();
  const { play } = useSound();
  const { burst, sides } = useConfetti();
  const [cards, setCards] = useState<FlashcardWithTerm[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [reviewed, setReviewed] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpGained, setXpGained] = useState(0);
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    Promise.all([
      fetch("/api/flashcards").then((r) => r.json()),
      fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start" }),
      }).then((r) => r.json()),
    ]).then(([c, s]) => {
      setCards(c);
      setSessionId(s.sessionId);
      setLoading(false);
      if (c.length === 0) setDone(true);
    });
  }, []);

  const flipCard = useCallback(() => {
    if (!cardRef.current) return;
    const tl = gsap.timeline();
    tl.to(cardRef.current, {
      rotateY: 90,
      duration: 0.25,
      ease: "power2.in",
    }).to(cardRef.current, {
      rotateY: 0,
      duration: 0.25,
      ease: "power2.out",
      onStart: () => setFlipped((f) => !f),
    });
  }, []);

  const handleRating = async (quality: number) => {
    const card = cards[currentIndex];
    if (!card) return;

    const res = await fetch("/api/flashcards/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ flashcardId: card.id, quality }),
    });

    if (!res.ok) return;

    const result: ReviewResult = await res.json();

    setReviewed((r) => r + 1);
    setXpGained((x) => x + result.xpGained);
    if (quality >= 3) setCorrectCount((c) => c + 1);

    // Sound + toast
    if (quality >= 3) {
      play("correct");
    } else {
      play("wrong");
    }

    toast.success(`+${result.xpGained} XP`, {
      duration: 1500,
    });

    // Achievement toasts
    for (const a of result.newAchievements) {
      play("achievement");
      toast(a.name, {
        description: a.description,
        duration: 4000,
      });
      burst();
    }

    // Next card or done
    if (currentIndex + 1 >= cards.length) {
      // End session
      if (sessionId) {
        fetch("/api/sessions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "end",
            sessionId,
            termsReviewed: reviewed + 1,
            correctCount: correctCount + (quality >= 3 ? 1 : 0),
          }),
        });
      }
      play("levelup");
      sides();
      setDone(true);
    } else {
      setFlipped(false);
      // Animate card exit and entrance
      gsap.to(cardRef.current, {
        x: -300,
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          setCurrentIndex((i) => i + 1);
          gsap.set(cardRef.current, { x: 300, opacity: 0 });
          gsap.to(cardRef.current, {
            x: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power3.out",
          });
        },
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Session complete
  if (done) {
    return (
      <div className="max-w-md mx-auto text-center space-y-6 py-12">
        <Sparkles className="mx-auto text-accent-gold" size={48} />
        <h1
          className="text-3xl font-bold"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {reviewed === 0 ? "Tudo em dia!" : "Sessao Completa!"}
        </h1>
        {reviewed > 0 ? (
          <>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-bg-card rounded-2xl p-4 border border-white/5">
                <p className="text-2xl font-bold text-accent-gold">
                  <AnimatedNumber value={reviewed} />
                </p>
                <p className="text-xs text-text-secondary">Revisados</p>
              </div>
              <div className="bg-bg-card rounded-2xl p-4 border border-white/5">
                <p className="text-2xl font-bold text-success">
                  <AnimatedNumber value={correctCount} />
                </p>
                <p className="text-xs text-text-secondary">Corretos</p>
              </div>
              <div className="bg-bg-card rounded-2xl p-4 border border-white/5">
                <p className="text-2xl font-bold text-accent-amber">
                  +<AnimatedNumber value={xpGained} />
                </p>
                <p className="text-xs text-text-secondary">XP</p>
              </div>
            </div>
            <p className="text-text-secondary">
              {correctCount === reviewed
                ? "Perfeito! Voce acertou tudo!"
                : `Acertou ${Math.round((correctCount / reviewed) * 100)}% - continue praticando!`}
            </p>
          </>
        ) : (
          <p className="text-text-secondary">
            Nenhum cartao pendente. Volte amanha para revisar!
          </p>
        )}
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => router.push("/")}
            className="px-5 py-2.5 border border-white/10 rounded-xl text-text-secondary hover:bg-white/5 transition-all"
          >
            Voltar ao inicio
          </button>
          <button
            onClick={() => router.push("/glossario")}
            className="px-5 py-2.5 bg-accent-gold text-bg-primary font-semibold rounded-xl hover:brightness-110 transition-all flex items-center gap-2"
          >
            Explorar termos <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  const current = cards[currentIndex];
  const categoryColor =
    CATEGORIES[current.term.category as CategoryKey]?.color ?? "#a89cc8";
  const intervals = predictIntervals(
    current.easeFactor,
    current.interval,
    current.repetitions
  );

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Progress bar */}
      <div className="flex items-center justify-between text-sm text-text-secondary">
        <span>
          {currentIndex + 1} / {cards.length}
        </span>
        <span>
          +<AnimatedNumber value={xpGained} duration={0.5} /> XP
        </span>
      </div>
      <div className="w-full h-1.5 bg-bg-card rounded-full overflow-hidden">
        <div
          className="h-full bg-accent-gold rounded-full transition-all duration-500"
          style={{
            width: `${((currentIndex + 1) / cards.length) * 100}%`,
          }}
        />
      </div>

      {/* Flashcard */}
      <div
        className="perspective-[1000px] cursor-pointer"
        onClick={() => !flipped && flipCard()}
      >
        <div
          ref={cardRef}
          className="relative min-h-[320px] bg-bg-card rounded-2xl border border-white/5 p-8 flex flex-col justify-center items-center text-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {!flipped ? (
            // Front
            <div className="space-y-4">
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-md inline-block"
                style={{
                  backgroundColor: `${categoryColor}20`,
                  color: categoryColor,
                }}
              >
                {CATEGORIES[current.term.category as CategoryKey]?.label}
              </span>
              <h2
                className="text-3xl font-bold"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {current.term.term}
              </h2>
              <p className="text-text-muted text-sm">
                Toque para revelar a definicao
              </p>
              <RotateCcw
                className="mx-auto text-text-muted animate-pulse"
                size={20}
              />
            </div>
          ) : (
            // Back
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-accent-gold">
                {current.term.term}
              </h3>
              <p className="text-text-primary leading-relaxed text-sm">
                {current.term.definition}
              </p>
              <p className="text-xs text-text-muted italic">
                {current.term.etymology}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Rating buttons - only visible when flipped */}
      {flipped && (
        <div className="grid grid-cols-4 gap-2">
          {([1, 2, 3, 5] as const).map((q) => {
            const config = RATING_CONFIG[q];
            return (
              <button
                key={q}
                onClick={() => handleRating(q)}
                className="flex flex-col items-center gap-1 py-3 px-2 rounded-xl border border-white/5 hover:border-white/15 transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: `${config.color}10`,
                }}
              >
                <span
                  className="text-sm font-semibold"
                  style={{ color: config.color }}
                >
                  {config.label}
                </span>
                <span className="text-xs text-text-muted">
                  {intervals[config.key]}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
