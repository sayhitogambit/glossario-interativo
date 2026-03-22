"use client";

import { useEffect, useState, useRef, use } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import Image from "next/image";
import {
  ArrowLeft,
  BookOpen,
  Languages,
  Lightbulb,
  PenTool,
  ChevronDown,
  Star,
  Zap,
} from "lucide-react";
import { CATEGORIES, type CategoryKey, DIFFICULTY_LABELS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useSound } from "@/components/providers/sound-provider";
import { toast } from "sonner";
import type { Term, FeynmanExplanation } from "@/types";

interface TermDetail extends Term {
  flashcard: { id: number; repetitions: number } | null;
  feynmanExplanations: FeynmanExplanation[];
}

export default function TermoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { play } = useSound();
  const [term, setTerm] = useState<TermDetail | null>(null);
  const [feynmanText, setFeynmanText] = useState("");
  const [showDefinition, setShowDefinition] = useState(false);
  const [showEvalModal, setShowEvalModal] = useState(false);
  const [selfRating, setSelfRating] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    fetch(`/api/terms/${slug}`)
      .then((r) => r.json())
      .then(setTerm);
  }, [slug]);

  useEffect(() => {
    if (!term || !containerRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".section-animate", {
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, containerRef);
    return () => ctx.revert();
  }, [term]);

  if (!term) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="w-8 h-8 border-2 border-accent-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const categoryColor =
    CATEGORIES[term.category as CategoryKey]?.color ?? "#a89cc8";

  const handleRevealDefinition = () => {
    setShowDefinition(true);
  };

  const handleSaveFeynman = async () => {
    if (!selfRating || !feynmanText.trim()) return;

    const res = await fetch("/api/feynman", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        termId: term.id,
        explanation: feynmanText,
        selfRating,
      }),
    });

    if (res.ok) {
      const data = await res.json();
      play("correct");
      toast.success(`+${data.xpGained} XP`, {
        description: "Explicacao Feynman salva!",
      });
      setShowEvalModal(false);
      setFeynmanText("");
      setSelfRating(0);
      setShowDefinition(false);
      // Reload term data
      fetch(`/api/terms/${slug}`)
        .then((r) => r.json())
        .then(setTerm);
    }
  };

  return (
    <div ref={containerRef} className="max-w-3xl mx-auto space-y-6">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="section-animate flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft size={16} />
        <span className="text-sm">Voltar</span>
      </button>

      {/* Header */}
      <div className="section-animate">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-md"
            style={{
              backgroundColor: `${categoryColor}20`,
              color: categoryColor,
            }}
          >
            {CATEGORIES[term.category as CategoryKey]?.label ?? term.category}
          </span>
          <span className="text-xs text-text-muted">
            {DIFFICULTY_LABELS[term.difficultyLevel]}
          </span>
        </div>
        <h1
          className="text-4xl font-bold"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {term.term}
        </h1>
      </div>

      {/* Image */}
      {term.imageUrl && (
        <div className="section-animate relative w-full h-48 rounded-2xl overflow-hidden">
          <Image
            src={term.imageUrl}
            alt={term.term}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 768px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent" />
        </div>
      )}

      {/* Feynman Section - FIRST (before definition) */}
      <div className="section-animate bg-bg-card rounded-2xl p-6 border border-accent-gold/20">
        <div className="flex items-center gap-2 mb-3">
          <PenTool size={20} className="text-accent-gold" />
          <h2 className="text-lg font-semibold">Metodo Feynman</h2>
        </div>
        <p className="text-sm text-text-secondary mb-4">
          Explique <strong>{term.term}</strong> com suas proprias palavras, como
          se estivesse ensinando a alguem que nunca ouviu falar. Depois, revele a
          definicao e compare.
        </p>
        <textarea
          value={feynmanText}
          onChange={(e) => setFeynmanText(e.target.value)}
          placeholder="Escreva sua explicacao aqui..."
          rows={4}
          className="w-full p-4 bg-bg-input border border-white/10 rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-gold/40 focus:ring-1 focus:ring-accent-gold/20 transition-all resize-none"
        />
        <button
          onClick={handleRevealDefinition}
          className="mt-3 flex items-center gap-2 px-4 py-2 bg-accent-gold/10 text-accent-gold rounded-xl hover:bg-accent-gold/20 transition-all text-sm font-medium"
        >
          <ChevronDown size={16} />
          Revelar definicao
        </button>
      </div>

      {/* Definition - hidden until revealed */}
      {showDefinition && (
        <div className="section-animate bg-bg-card rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={20} className="text-accent-purple" />
            <h2 className="text-lg font-semibold">Definicao</h2>
          </div>
          <p className="text-text-primary leading-relaxed">
            {term.definition}
          </p>
          {feynmanText.trim().length > 0 && !showEvalModal && (
            <button
              onClick={() => setShowEvalModal(true)}
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-accent-purple/10 text-accent-purple rounded-xl hover:bg-accent-purple/20 transition-all text-sm font-medium"
            >
              <Star size={16} />
              Como me sai? Avaliar minha explicacao
            </button>
          )}
        </div>
      )}

      {/* Self-eval modal */}
      {showEvalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
          <div className="bg-bg-card rounded-2xl p-6 border border-white/10 max-w-md w-full mx-4 space-y-4">
            <h3 className="text-lg font-semibold text-center">
              Quao perto voce chegou?
            </h3>
            <p className="text-sm text-text-secondary text-center">
              Compare sua explicacao com a definicao oficial e avalie-se.
            </p>
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  key={r}
                  onClick={() => setSelfRating(r)}
                  className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center transition-all",
                    selfRating === r
                      ? "bg-accent-gold text-bg-primary font-bold"
                      : "bg-white/5 text-text-secondary hover:bg-white/10"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-text-muted px-2">
              <span>Longe</span>
              <span>Perfeito</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowEvalModal(false);
                  setSelfRating(0);
                }}
                className="flex-1 px-4 py-2 border border-white/10 rounded-xl text-text-secondary hover:bg-white/5 transition-all text-sm"
              >
                Pular
              </button>
              <button
                onClick={handleSaveFeynman}
                disabled={!selfRating}
                className="flex-1 px-4 py-2 bg-accent-gold text-bg-primary rounded-xl font-semibold hover:brightness-110 transition-all text-sm disabled:opacity-40"
              >
                <span className="flex items-center justify-center gap-1">
                  Salvar <Zap size={14} /> +20 XP
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Etymology */}
      <div className="section-animate bg-bg-card rounded-2xl p-6 border border-white/5">
        <div className="flex items-center gap-2 mb-3">
          <Languages size={20} className="text-cat-linguistica" />
          <h2 className="text-lg font-semibold">Etimologia</h2>
        </div>
        <p className="text-text-secondary leading-relaxed">{term.etymology}</p>
      </div>

      {/* Examples */}
      <div className="section-animate bg-bg-card rounded-2xl p-6 border border-white/5">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb size={20} className="text-accent-gold" />
          <h2 className="text-lg font-semibold">Exemplos Praticos</h2>
        </div>
        <ul className="space-y-3">
          {term.examples.map((ex, i) => (
            <li
              key={i}
              className="flex gap-3 text-text-secondary leading-relaxed"
            >
              <span className="text-accent-gold font-bold shrink-0">
                {i + 1}.
              </span>
              {ex}
            </li>
          ))}
        </ul>
      </div>

      {/* Previous Feynman explanations */}
      {term.feynmanExplanations.length > 0 && (
        <div className="section-animate bg-bg-card rounded-2xl p-6 border border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <Star size={20} className="text-accent-amber" />
            <h2 className="text-lg font-semibold">
              Suas Explicacoes Anteriores
            </h2>
          </div>
          <div className="space-y-3">
            {term.feynmanExplanations.map((fe) => (
              <div
                key={fe.id}
                className="p-3 bg-bg-primary/50 rounded-xl border border-white/5"
              >
                <p className="text-sm text-text-secondary">{fe.explanation}</p>
                <div className="flex items-center gap-2 mt-2 text-xs text-text-muted">
                  {fe.selfRating && (
                    <span className="flex items-center gap-1">
                      Autoavaliacao: {fe.selfRating}/5
                    </span>
                  )}
                  <span>
                    {new Date(fe.createdAt).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
