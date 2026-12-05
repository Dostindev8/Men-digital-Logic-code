import { useCallback, useRef } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";

import type { MenuItem, Tag } from "../data/menu";
import { cn } from "../lib/cn";
import { formatPrice } from "../lib/format";
import { useCart } from "../state/CartProvider";
import { ImageWithFallback } from "./ImageWithFallback";

const TAG_LABELS: Record<Tag, string> = {
  popular: "Popular",
  navideno: "🎄 Navideño",
  nuevo: "Nuevo",
  picante: "🌶 Picante",
  compartir: "Para compartir",
};

const TAG_STYLES: Record<Tag, string> = {
  popular: "bg-gold-700/30 text-gold-400 border border-gold-700/40",
  navideno: "bg-pine/20 text-green-400 border border-pine/40",
  nuevo: "bg-berry/20 text-berry-light border border-berry/40",
  picante: "bg-red-900/30 text-red-400 border border-red-900/40",
  compartir: "bg-navy-900/40 text-blue-300 border border-navy-800/40",
};

interface MenuCardProps {
  item: MenuItem;
  onOpenDetail: (item: MenuItem) => void;
}

export function MenuCard({ item, onOpenDetail }: MenuCardProps) {
  const { dispatch, triggerFlyingChip } = useCart();
  const addBtnRef = useRef<HTMLButtonElement>(null);

  // 3D tilt – only for fine pointer devices
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const shadowY = useTransform(rotateX, [-8, 8], [4, -4]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>): void => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      rotateY.set(x * 6);
      rotateX.set(-y * 6);
    },
    [rotateX, rotateY],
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
        boxShadow: useTransform(shadowY, (v) => `0 ${v + 4}px 24px rgba(0,0,0,0.5)`),
        transformStyle: "preserve-3d",
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpenDetail(item)}
      className={cn(
        "flex gap-3 bg-ink-800/70 border border-ink-700/50 rounded-[var(--radius-card)]",
        "overflow-hidden cursor-pointer transition-colors",
        "hover:border-gold-700/50 active:scale-[0.99]",
        "[@media(hover:none)]:cursor-default",
      )}
      aria-label={`${item.name} — ${formatPrice(item.price)}`}
    >
      {/* Image */}
      <div className="relative shrink-0 w-28 h-28 sm:w-32 sm:h-32">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          objectPosition={item.focus}
          className="w-full h-full"
        />
      </div>

      {/* Info */}
      <div className="flex flex-col justify-between flex-1 p-3 min-w-0">
        <div>
          <h3 className="font-display font-bold text-cream-50 text-base leading-snug line-clamp-1">
            {item.name}
          </h3>
          <p className="text-cream-50/55 text-xs mt-0.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {item.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1.5">
              {item.tags.map((tag) => (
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

        <div className="flex items-center justify-between mt-2 gap-2">
          <span className="text-gold-400 font-bold text-base font-sans">
            {formatPrice(item.price)}
          </span>
          <button
            ref={addBtnRef}
            type="button"
            aria-label={`Agregar ${item.name} al carrito`}
            onClick={handleAdd}
            className="btn-gold text-sm px-3 py-1.5 min-h-[36px] rounded-[var(--radius-btn)]"
          >
            + Agregar
          </button>
        </div>
      </div>
    </motion.article>
  );
}
