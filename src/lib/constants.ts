export const CATEGORIES = {
  filosofia: { label: "Filosofia", color: "var(--color-cat-filosofia)" },
  linguistica: { label: "Linguistica", color: "var(--color-cat-linguistica)" },
  sociologia: { label: "Sociologia", color: "var(--color-cat-sociologia)" },
  metodologia: { label: "Metodologia", color: "var(--color-cat-metodologia)" },
} as const;

export type CategoryKey = keyof typeof CATEGORIES;

export const DIFFICULTY_LABELS: Record<number, string> = {
  1: "Iniciante",
  2: "Basico",
  3: "Intermediario",
  4: "Avancado",
  5: "Expert",
};

export const RATING_CONFIG = {
  1: { label: "De novo", color: "#f87171", key: "again" },
  2: { label: "Dificil", color: "#fbbf24", key: "hard" },
  3: { label: "Bom", color: "#4ade80", key: "good" },
  5: { label: "Facil", color: "#60a5fa", key: "easy" },
} as const;

export const NAV_ITEMS = [
  { href: "/", label: "Inicio", icon: "home" },
  { href: "/glossario", label: "Glossario", icon: "book-open" },
  { href: "/flashcards", label: "Flashcards", icon: "layers" },
  { href: "/conquistas", label: "Conquistas", icon: "trophy" },
  { href: "/estatisticas", label: "Estatisticas", icon: "bar-chart-3" },
] as const;
