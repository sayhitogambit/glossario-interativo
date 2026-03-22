"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { Search, BookOpen } from "lucide-react";
import { CATEGORIES, type CategoryKey } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { Term } from "@/types";

interface TermWithMastery extends Term {
  mastery: number;
}

export default function GlossarioPage() {
  const [terms, setTerms] = useState<TermWithMastery[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null!);

  useEffect(() => {
    fetch("/api/terms")
      .then((r) => r.json())
      .then(setTerms);
  }, []);

  useEffect(() => {
    if (terms.length === 0 || !gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".term-card", {
        y: 50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
      });
    }, gridRef);
    return () => ctx.revert();
  }, [terms, activeCategory, search]);

  const filtered = terms.filter((t) => {
    const matchSearch = t.term.toLowerCase().includes(search.toLowerCase());
    const matchCat = !activeCategory || t.category === activeCategory;
    return matchSearch && matchCat;
  });

  const categoryColor = (cat: string) =>
    CATEGORIES[cat as CategoryKey]?.color ?? "#a89cc8";

  return (
    <div className="space-y-6">
      <div>
        <h1
          className="text-3xl font-bold"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Glossario
        </h1>
        <p className="text-text-secondary mt-1">
          {terms.length} termos para dominar
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          size={18}
        />
        <input
          type="text"
          placeholder="Buscar termos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-bg-input border border-white/10 rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-purple/50 focus:ring-1 focus:ring-accent-purple/20 transition-all"
        />
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setActiveCategory(null)}
          className={cn(
            "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
            !activeCategory
              ? "bg-accent-gold/15 text-accent-gold"
              : "text-text-secondary hover:text-text-primary hover:bg-white/5"
          )}
        >
          Todos
        </button>
        {Object.entries(CATEGORIES).map(([key, { label, color }]) => (
          <button
            key={key}
            onClick={() =>
              setActiveCategory(activeCategory === key ? null : key)
            }
            className={cn(
              "px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
              activeCategory === key
                ? "bg-opacity-15 text-opacity-100"
                : "text-text-secondary hover:text-text-primary hover:bg-white/5"
            )}
            style={
              activeCategory === key
                ? { backgroundColor: `${color}20`, color }
                : undefined
            }
          >
            {label}
          </button>
        ))}
      </div>

      {/* Term grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {filtered.map((term) => (
          <Link
            key={term.id}
            href={`/termo/${term.slug}`}
            className="term-card group bg-bg-card rounded-2xl p-5 border border-white/5 hover:border-white/10 hover:bg-bg-card-hover transition-all duration-300 hover:-translate-y-1"
          >
            {/* Category badge */}
            <div className="flex items-center justify-between mb-3">
              <span
                className="text-xs font-medium px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: `${categoryColor(term.category)}20`,
                  color: categoryColor(term.category),
                }}
              >
                {CATEGORIES[term.category as CategoryKey]?.label ??
                  term.category}
              </span>
              {/* Mastery indicator */}
              <div className="flex items-center gap-1">
                <div className="w-16 h-1.5 bg-bg-primary rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${term.mastery}%`,
                      backgroundColor:
                        term.mastery >= 80
                          ? "var(--color-success)"
                          : term.mastery >= 40
                            ? "var(--color-warning)"
                            : "var(--color-danger)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Term name */}
            <h3 className="text-lg font-semibold group-hover:text-accent-gold transition-colors">
              {term.term}
            </h3>

            {/* Short definition */}
            <p className="text-sm text-text-secondary mt-2 line-clamp-2">
              {term.definition}
            </p>

            {/* Difficulty dots */}
            <div className="flex gap-1 mt-3">
              {[1, 2, 3, 4, 5].map((d) => (
                <div
                  key={d}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full",
                    d <= term.difficultyLevel
                      ? "bg-accent-gold"
                      : "bg-white/10"
                  )}
                />
              ))}
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="mx-auto text-text-muted mb-3" size={40} />
          <p className="text-text-secondary">Nenhum termo encontrado.</p>
        </div>
      )}
    </div>
  );
}
