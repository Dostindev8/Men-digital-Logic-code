import type { Category, MenuItem } from "../data/menu";
import { CATEGORY_ICONS, CATEGORY_LABELS } from "../data/menu";
import { MenuCard } from "./MenuCard";

interface MenuSectionProps {
  category: Category;
  items: readonly MenuItem[];
  onOpenDetail: (item: MenuItem) => void;
}

export function MenuSection({ category, items, onOpenDetail }: MenuSectionProps) {
  if (items.length === 0) return null;

  return (
    <section
      id={category}
      aria-labelledby={`heading-${category}`}
      className="scroll-mt-32"
    >
      <div className="text-center mb-6 space-y-1">
        <p className="text-2xl" aria-hidden="true">
          {CATEGORY_ICONS[category]}
        </p>
        <h2
          id={`heading-${category}`}
          className="font-display text-2xl sm:text-3xl font-bold text-navy-900"
        >
          {CATEGORY_LABELS[category]}
        </h2>
        {category === "especiales-navidenos" && (
          <p className="text-ink-muted text-sm">
            Tradición y sabor en cada bocado.
          </p>
        )}
      </div>

      <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onOpenDetail={onOpenDetail} />
        ))}
      </div>
    </section>
  );
}
