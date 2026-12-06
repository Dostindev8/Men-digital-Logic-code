import { useCallback, useRef } from "react";

import {
  CATEGORY_ICONS,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
} from "../data/menu";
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
    const offset = 130;
    const y = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  return (
    <nav
      id="menu"
      aria-label="Categorías del menú"
      className="sticky top-16 z-30 w-full bg-surface/95 backdrop-blur-md border-b border-cream-200"
    >
      <div
        ref={scrollRef}
        className="max-w-6xl mx-auto flex overflow-x-auto scrollbar-thin gap-2 px-4 py-3 scroll-smooth"
        role="list"
      >
        {CATEGORY_ORDER.map((cat: Category) => {
          const isActive = activeCategory === cat;
          return (
            <div key={cat} role="listitem" className="shrink-0">
              <button
                type="button"
                onClick={() => scrollTo(cat)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap min-h-11 border transition-colors",
                  isActive
                    ? "bg-navy-900 text-white border-navy-900 shadow-[var(--shadow-sm)]"
                    : "bg-white text-ink-muted border-cream-200 hover:border-navy-900/30 hover:text-navy-900",
                )}
              >
                <span aria-hidden="true">{CATEGORY_ICONS[cat]}</span>
                {CATEGORY_LABELS[cat]}
              </button>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
