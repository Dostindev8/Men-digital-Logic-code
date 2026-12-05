import type { MenuItem } from "../data/menu";
import { MENU_ITEMS } from "../data/menu";
import { formatPrice } from "../lib/format";
import { useTheme } from "../state/ThemeProvider";
import { useCart } from "../state/CartProvider";
import { ImageWithFallback } from "./ImageWithFallback";

const NAVIDENO_ITEMS: readonly MenuItem[] = MENU_ITEMS.filter((item) =>
  item.tags.includes("navideno"),
);

interface SpecialsProps {
  onOpenDetail: (item: MenuItem) => void;
}

export function Specials({ onOpenDetail }: SpecialsProps) {
  const { christmasOn } = useTheme();
  const { dispatch } = useCart();

  if (!christmasOn || NAVIDENO_ITEMS.length === 0) return null;

  return (
    <section
      aria-labelledby="specials-heading"
      className="py-10 px-4 bg-gradient-to-b from-navy-900/40 to-transparent"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2
            id="specials-heading"
            className="font-display text-2xl font-bold text-cream-50"
          >
            🌟 Especiales Navideños
          </h2>
          <p className="text-cream-50/50 text-sm mt-1">Desliza para ver todos</p>
        </div>

        {/* Scroll-snap horizontal carousel */}
        <div
          className="flex gap-4 overflow-x-auto pb-3 scrollbar-thin snap-x snap-mandatory -mx-4 px-4"
          role="list"
          aria-label="Especiales navideños"
        >
          {NAVIDENO_ITEMS.map((item) => (
            <article
              key={item.id}
              role="listitem"
              className="shrink-0 snap-start w-56 sm:w-64 bg-ink-800/70 border border-pine/30 rounded-[var(--radius-card)] overflow-hidden cursor-pointer hover:border-gold-400/50 transition-colors"
              onClick={() => onOpenDetail(item)}
              aria-label={`${item.name} — ${formatPrice(item.price)}`}
            >
              <div className="w-full h-36 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  objectPosition={item.focus}
                  className="w-full h-full"
                />
              </div>
              <div className="p-3">
                <h3 className="font-display font-bold text-cream-50 text-sm line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-cream-50/50 text-xs mt-0.5 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-gold-400 font-bold text-sm">
                    {formatPrice(item.price)}
                  </span>
                  <button
                    type="button"
                    aria-label={`Agregar ${item.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      dispatch({
                        type: "addItem",
                        payload: {
                          itemId: item.id,
                          name: item.name,
                          price: item.price,
                        },
                      });
                    }}
                    className="btn-gold text-xs px-2.5 py-1 min-h-9 rounded-[var(--radius-btn)]"
                  >
                    + Agregar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
