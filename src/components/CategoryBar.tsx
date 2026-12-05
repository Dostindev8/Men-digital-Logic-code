import { useCallback, useRef } from "react";
import { LayoutGroup, motion } from "motion/react";

import { CATEGORY_LABELS, CATEGORY_ORDER } from "../data/menu";
import type { Category } from "../data/menu";
import { cn } from "../lib/cn";

interface CategoryBarProps {
  activeCategory: string | null;
}

export function CategoryBar({ activeCategory }: CategoryBarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollTo = useCallback((categoryId: string): void => {
    const el = document.getElementById(categoryId);
    if (!el) return;
    const offset = 120; // header + this bar height
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return (
    <nav
      aria-label="Categorías del menú"
      className="sticky top-16 z-30 w-full bg-ink-950/95 backdrop-blur-md border-b border-ink-700/50"
    >
      <div
        ref={scrollRef}
        className="max-w-6xl mx-auto flex overflow-x-auto scrollbar-thin gap-0 px-2 scroll-smooth"
        role="list"
      >
        <LayoutGroup>
          {CATEGORY_ORDER.map((cat: Category) => {
            const isActive = activeCategory === cat;
            return (
              <div key={cat} role="listitem" className="shrink-0">
                <button
                  type="button"
                  onClick={() => scrollTo(cat)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative px-4 py-3.5 text-sm font-medium transition-colors whitespace-nowrap min-h-11 flex items-center",
                    isActive ? "text-gold-400" : "text-cream-50/60 hover:text-cream-50/90",
                  )}
                >
                  {CATEGORY_LABELS[cat]}
                  {isActive && (
                    <motion.div
                      layoutId="category-underline"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-400"
                      style={{ borderRadius: 2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              </div>
            );
          })}
        </LayoutGroup>
      </div>
    </nav>
  );
}
