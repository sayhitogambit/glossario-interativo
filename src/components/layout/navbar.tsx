"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Layers,
  Trophy,
  BarChart3,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useSound } from "@/components/providers/sound-provider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Inicio", Icon: Home },
  { href: "/glossario", label: "Glossario", Icon: BookOpen },
  { href: "/flashcards", label: "Flashcards", Icon: Layers },
  { href: "/conquistas", label: "Conquistas", Icon: Trophy },
  { href: "/estatisticas", label: "Estatisticas", Icon: BarChart3 },
];

export function Navbar() {
  const pathname = usePathname();
  const { enabled, toggle } = useSound();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl flex items-center justify-between px-4 h-14">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-accent-gold"
        >
          Glossario
        </Link>

        <div className="flex items-center gap-1">
          {NAV_ITEMS.map(({ href, label, Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200",
                  active
                    ? "bg-accent-gold/10 text-accent-gold"
                    : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                )}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}

          <button
            onClick={toggle}
            className="ml-2 p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors"
          >
            {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </div>
    </nav>
  );
}
