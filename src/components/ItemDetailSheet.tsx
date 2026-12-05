import { useCallback, useState } from "react";

import type { MenuItem } from "../data/menu";
import { MAX_NOTE_LENGTH } from "../config";
import { formatPrice } from "../lib/format";
import { useCart } from "../state/CartProvider";
import { Dialog } from "./Dialog";
import { ImageWithFallback } from "./ImageWithFallback";

interface ItemDetailSheetProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function ItemDetailSheet({ item, onClose }: ItemDetailSheetProps) {
  const { dispatch, triggerFlyingChip } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState("");

  const handleAdd = useCallback(
    (e: React.FormEvent<HTMLFormElement>): void => {
      e.preventDefault();
      if (!item) return;

      dispatch({
        type: "addItem",
        payload: {
          itemId: item.id,
          name: item.name,
          price: item.price,
          quantity,
          note: note.trim() || undefined,
        },
      });

      const btn = (e.currentTarget as HTMLFormElement).querySelector<HTMLButtonElement>(
        "[data-add-btn]",
      );
      const rect = btn?.getBoundingClientRect();
      if (rect) triggerFlyingChip(rect);

      setQuantity(1);
      setNote("");
      onClose();
    },
    [dispatch, item, note, onClose, quantity, triggerFlyingChip],
  );

  const decrement = (): void => setQuantity((q) => Math.max(1, q - 1));
  const increment = (): void => setQuantity((q) => Math.min(20, q + 1));

  return (
    <Dialog
      isOpen={item !== null}
      onClose={() => {
        setQuantity(1);
        setNote("");
        onClose();
      }}
      title={item?.name ?? ""}
      placement="bottom"
    >
      {item && (
        <form onSubmit={handleAdd} className="p-5 space-y-5">
          {/* Image */}
          <div className="w-full h-48 rounded-[var(--radius-card)] overflow-hidden">
            <ImageWithFallback
              src={item.image}
              alt={item.name}
              objectPosition={item.focus}
              className="w-full h-full"
            />
          </div>

          {/* Description */}
          <p className="text-cream-50/70 text-sm leading-relaxed">{item.description}</p>

          {/* Price */}
          <p className="text-gold-400 font-bold text-xl font-sans">
            {formatPrice(item.price)}
          </p>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="text-cream-50/70 text-sm font-medium min-w-20">Cantidad</span>
            <div
              className="flex items-center bg-ink-700 rounded-[var(--radius-btn)] overflow-hidden"
              role="group"
              aria-label="Cantidad"
            >
              <button
                type="button"
                onClick={decrement}
                aria-label="Reducir cantidad"
                disabled={quantity <= 1}
                className="w-11 h-11 flex items-center justify-center text-cream-50/70 hover:text-cream-50 disabled:opacity-30 transition-colors"
              >
                −
              </button>
              <span
                className="w-10 text-center font-bold text-cream-50 tabular-nums text-base"
                aria-live="polite"
                aria-atomic="true"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={increment}
                aria-label="Aumentar cantidad"
                disabled={quantity >= 20}
                className="w-11 h-11 flex items-center justify-center text-cream-50/70 hover:text-cream-50 disabled:opacity-30 transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Note */}
          <div className="space-y-1.5">
            <label
              htmlFor="item-note"
              className="text-sm text-cream-50/70 font-medium"
            >
              Nota especial{" "}
              <span className="text-cream-50/40 font-normal">(opcional)</span>
            </label>
            <textarea
              id="item-note"
              rows={3}
              maxLength={MAX_NOTE_LENGTH}
              placeholder="Sin sal, sin cebolla, vegetariano…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full bg-ink-700/70 border border-ink-600 rounded-[var(--radius-btn)] px-3 py-2 text-sm text-cream-50 placeholder:text-cream-50/30 resize-none focus:outline-none focus:border-gold-400 transition-colors"
            />
            <p className="text-xs text-cream-50/30 text-right">
              {note.length}/{MAX_NOTE_LENGTH}
            </p>
          </div>

          {/* Add button */}
          <button
            type="submit"
            data-add-btn
            className="btn-gold w-full text-base"
          >
            Agregar al carrito — {formatPrice(item.price * quantity)}
          </button>
        </form>
      )}
    </Dialog>
  );
}
