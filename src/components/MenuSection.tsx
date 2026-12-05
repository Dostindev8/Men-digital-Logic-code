import type { Category, MenuItem } from "../data/menu";
import { CATEGORY_LABELS } from "../data/menu";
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
      <h2
        id={`heading-${category}`}
        className="font-display text-2xl font-bold text-cream-50 mb-4 flex items-center gap-2"
      >
        {category === "especiales-navidenos" && (
          <span aria-hidden="true">🎄</span>
        )}
        {CATEGORY_LABELS[category]}
      </h2>

      <div
        className="grid gap-4
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4"
      >
        {items.map((item) => (
          <MenuCard key={item.id} item={item} onOpenDetail={onOpenDetail} />
        ))}
      </div>
    </section>
  );
}
