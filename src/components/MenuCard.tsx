import { useCallback, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";

import type { MenuItem, Tag } from "../data/menu";
import { cn } from "../lib/cn";
import { formatPrice } from "../lib/format";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useCart } from "../state/CartProvider";
import { ImageWithFallback } from "./ImageWithFallback";

const TAG_LABELS: Record<Tag, string> = {
  popular: "Popular",
  navideno: "Navideño",
  nuevo: "Nuevo",
  picante: "Picante",
  compartir: "Para compartir",
};

const TAG_STYLES: Record<Tag, string> = {
  popular: "bg-gold-500/15 text-gold-700 border border-gold-500/30",
  navideno: "bg-pine/10 text-pine border border-pine/25",
  nuevo: "bg-berry/10 text-berry border border-berry/25",
  picante: "bg-berry/10 text-berry border border-berry/25",
  compartir: "bg-navy-900/5 text-navy-800 border border-navy-900/10",
};

interface MenuCardProps {
  item: MenuItem;
  onOpenDetail: (item: MenuItem) => void;
}

export function MenuCard({ item, onOpenDetail }: MenuCardProps) {
  const { dispatch, triggerFlyingChip } = useCart();
  const addBtnRef = useRef<HTMLButtonElement>(null);
  const [justAdded, setJustAdded] = useState(false);
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>): void => {
      if (!finePointer || reducedMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rotateY.set(x * 4);
      rotateX.set(-y * 4);
    },
    [finePointer, reducedMotion, rotateX, rotateY],
  );

  const handleMouseLeave = useCallback((): void => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  const handleAdd = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>): void => {
      e.stopPropagation();
      dispatch({
        type: "addItem",
        payload: { itemId: item.id, name: item.name, price: item.price },
      });
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 700);

      const rect = addBtnRef.current?.getBoundingClientRect();
      if (rect) triggerFlyingChip(rect);
    },
    [dispatch, item, triggerFlyingChip],
  );

  return (
    <motion.article
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenDetail(item)}
      className={cn(
        "flex flex-col bg-white border border-cream-200 rounded-[var(--radius-20)]",
        "overflow-hidden cursor-pointer shadow-[var(--shadow-card)]",
        "hover:shadow-[var(--shadow-md)] transition-shadow",
        "active:scale-[0.99]",
      )}
      aria-label={`${item.name} — ${formatPrice(item.price)}`}
    >
      <div className="relative aspect-[4/3] bg-cream-100">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          objectPosition={item.focus}
          className="w-full h-full"
        />
      </div>

      <div className="flex flex-col flex-1 p-4 gap-3">
        <div className="space-y-1.5 min-w-0">
          <h3 className="font-display font-bold text-navy-900 text-base leading-snug line-clamp-1">
            {item.name}
          </h3>
          <p className="text-ink-muted text-xs line-clamp-2 leading-relaxed">
            {item.description}
          </p>
          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-0.5">
              {item.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className={cn(
                    "text-[10px] font-medium px-1.5 py-0.5 rounded-full",
                    TAG_STYLES[tag],
                  )}
                >
                  {TAG_LABELS[tag]}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1">
          <span className="text-navy-900 font-bold text-base tabular-nums">
            {formatPrice(item.price)}
          </span>
          <button
            ref={addBtnRef}
            type="button"
            aria-label={`Agregar ${item.name} al carrito`}
            onClick={handleAdd}
            className={cn(
              "btn-gold text-sm px-3.5 py-2 min-h-11 rounded-[var(--radius-btn)]",
              justAdded && "scale-105",
            )}
          >
            {justAdded ? "✓ Agregado" : "Agregar"}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
