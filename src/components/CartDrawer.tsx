import { useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";

import { formatPrice } from "../lib/format";
import { cn } from "../lib/cn";
import { useCart } from "../state/CartProvider";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { ImageWithFallback } from "./ImageWithFallback";
import { getMenuItemById } from "../data/menu";

interface CartDrawerProps {
  onCheckout: () => void;
}

export function CartDrawer({ onCheckout }: CartDrawerProps) {
  const { lines, totals, dispatch, isOpen, closeCart, itemCount } = useCart();
  const isDesktop = useMediaQuery("(min-width: 640px)");

  // Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent): void => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, closeCart]);

  // Scroll lock
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { y: number; x: number } }): void => {
      if (!isDesktop && info.offset.y > 80) closeCart();
      if (isDesktop && info.offset.x > 80) closeCart();
    },
    [closeCart, isDesktop],
  );

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[90] flex"
          style={isDesktop ? { justifyContent: "flex-end" } : { alignItems: "flex-end" }}
        >
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeCart}
            aria-hidden="true"
          />

          {/* Drawer panel */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compras"
            className={cn(
              "relative z-10 bg-ink-800 flex flex-col",
              isDesktop
                ? "w-full max-w-sm h-full rounded-l-[var(--radius-sheet)] shadow-[var(--shadow-sheet)]"
                : "w-full max-h-[88dvh] rounded-t-[var(--radius-sheet)] shadow-[var(--shadow-sheet)]",
            )}
            drag={isDesktop ? "x" : "y"}
            dragConstraints={isDesktop ? { right: 0 } : { top: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            initial={isDesktop ? { x: "100%" } : { y: "100%" }}
            animate={isDesktop ? { x: 0 } : { y: 0 }}
            exit={isDesktop ? { x: "100%" } : { y: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 350 }}
          >
            {/* Drag handle (mobile) */}
            {!isDesktop && (
              <div className="flex justify-center pt-3 pb-1" aria-hidden="true">
                <div className="w-10 h-1 bg-ink-600 rounded-full" />
              </div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-ink-700 shrink-0">
              <h2 className="font-display text-lg font-bold text-cream-50">
                Carrito
                {itemCount > 0 && (
                  <span className="ml-2 text-sm text-cream-50/50 font-sans font-normal">
                    ({itemCount} {itemCount === 1 ? "artículo" : "artículos"})
                  </span>
                )}
              </h2>
              <div className="flex gap-2">
                {lines.length > 0 && (
                  <button
                    type="button"
                    onClick={() => dispatch({ type: "clear" })}
                    className="text-xs text-cream-50/40 hover:text-cream-50/70 transition-colors min-h-9 px-2"
                    aria-label="Vaciar carrito"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeCart}
                  className="p-2 rounded-lg text-cream-50/60 hover:text-cream-50 hover:bg-ink-700 transition-colors min-h-11 min-w-11 flex items-center justify-center"
                  aria-label="Cerrar carrito"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Cart items */}
            <div
              className="flex-1 overflow-y-auto scrollbar-thin py-2"
              aria-live="polite"
              aria-label="Artículos en el carrito"
            >
              {lines.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center px-6">
                  <span className="text-5xl" aria-hidden="true">🛒</span>
                  <p className="text-cream-50/50 text-sm">Tu carrito está vacío.</p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="text-gold-400 text-sm hover:underline min-h-9"
                  >
                    Explorar el menú
                  </button>
                </div>
              ) : (
                <ul className="space-y-0 divide-y divide-ink-700/50">
                  {lines.map((line, idx) => {
                    const menuItem = getMenuItemById(line.itemId);
                    return (
                      <li key={`${line.itemId}-${idx}`} className="flex gap-3 px-5 py-3">
                        {/* Thumbnail */}
                        <div className="shrink-0 w-14 h-14 rounded-lg overflow-hidden">
                          <ImageWithFallback
                            src={menuItem?.image}
                            alt={line.name}
                            objectPosition={menuItem?.focus}
                            className="w-full h-full"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-cream-50 text-sm font-medium line-clamp-1">
                            {line.name}
                          </p>
                          {line.note && (
                            <p className="text-cream-50/40 text-xs line-clamp-1 mt-0.5">
                              📝 {line.note}
                            </p>
                          )}
                          <p className="text-gold-400 text-sm font-bold mt-0.5">
                            {formatPrice(line.price * line.quantity)}
                          </p>
                        </div>

                        {/* Qty controls */}
                        <div
                          className="flex items-center bg-ink-700 rounded-lg overflow-hidden shrink-0"
                          role="group"
                          aria-label={`Cantidad de ${line.name}`}
                        >
                          <button
                            type="button"
                            aria-label={`Reducir ${line.name}`}
                            onClick={() => {
                              if (line.quantity <= 1) {
                                dispatch({ type: "removeItem", payload: { itemId: line.itemId, note: line.note } });
                              } else {
                                dispatch({ type: "setQuantity", payload: { itemId: line.itemId, note: line.note, quantity: line.quantity - 1 } });
                              }
                            }}
                            className="w-9 h-9 flex items-center justify-center text-cream-50/70 hover:text-cream-50 transition-colors text-sm"
                          >
                            {line.quantity <= 1 ? (
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                                <path d="M1.293 1.293a1 1 0 011.414 0L6 4.586l3.293-3.293a1 1 0 111.414 1.414L7.414 6l3.293 3.293a1 1 0 01-1.414 1.414L6 7.414l-3.293 3.293a1 1 0 01-1.414-1.414L4.586 6 1.293 2.707a1 1 0 010-1.414z" />
                              </svg>
                            ) : "−"}
                          </button>
                          <span
                            className="w-8 text-center text-cream-50 text-sm font-medium tabular-nums"
                            aria-live="polite"
                          >
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar ${line.name}`}
                            onClick={() =>
                              dispatch({ type: "setQuantity", payload: { itemId: line.itemId, note: line.note, quantity: line.quantity + 1 } })
                            }
                            disabled={line.quantity >= 20}
                            className="w-9 h-9 flex items-center justify-center text-cream-50/70 hover:text-cream-50 disabled:opacity-30 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer */}
            {lines.length > 0 && (
              <div className="shrink-0 border-t border-ink-700 px-5 py-4 space-y-3">
                {/* Totals */}
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-cream-50/50">
                    <span>Subtotal</span>
                    <span>{formatPrice(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-cream-50">
                    <span>Total estimado</span>
                    <span className="text-gold-400">{formatPrice(totals.total)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => { closeCart(); onCheckout(); }}
                  className="btn-gold w-full text-base"
                >
                  💬 Proceder al pedido
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
