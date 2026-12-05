import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";

import { PRICES_INCLUDE_TAX, SERVICE_RATE, TAX_RATE } from "../config";
import type { CartLine, CartTotals } from "../lib/pricing";
import { computeTotals } from "../lib/pricing";
import {
  cartInitialState,
  cartReducer,
  loadCartFromStorage,
  saveCartToStorage,
} from "./cartReducer";
import type { CartAction, CartState } from "./cartReducer";

export interface FlyingChipOptions {
  fromRect: DOMRect;
}

interface CartContextValue {
  lines: CartLine[];
  totals: CartTotals;
  itemCount: number;
  dispatch: React.Dispatch<CartAction>;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  triggerFlyingChip: (fromRect: DOMRect) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function useSavedCart(): [CartState, React.Dispatch<CartAction>] {
  const [state, dispatch] = useReducer(cartReducer, cartInitialState, () =>
    loadCartFromStorage(),
  );

  const prevLinesRef = useRef(state.lines);
  useEffect(() => {
    if (prevLinesRef.current !== state.lines) {
      prevLinesRef.current = state.lines;
      saveCartToStorage(state);
    }
  }, [state]);

  return [state, dispatch];
}

interface FlyingChip {
  id: number;
  fromRect: DOMRect;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useSavedCart();
  const [isOpen, setIsOpen] = useState(false);
  const [flyingChips, setFlyingChips] = useState<FlyingChip[]>([]);
  const chipIdRef = useRef(0);

  const totals = useMemo(
    () =>
      computeTotals(state.lines, {
        taxRate: TAX_RATE,
        serviceRate: SERVICE_RATE,
        pricesIncludeTax: PRICES_INCLUDE_TAX,
      }),
    [state.lines],
  );

  const itemCount = useMemo(
    () => state.lines.reduce((sum, l) => sum + l.quantity, 0),
    [state.lines],
  );

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const triggerFlyingChip = useCallback((fromRect: DOMRect) => {
    const id = ++chipIdRef.current;
    setFlyingChips((prev) => [...prev, { id, fromRect }]);
    setTimeout(() => {
      setFlyingChips((prev) => prev.filter((c) => c.id !== id));
    }, 700);
  }, []);

  return (
    <CartContext.Provider
      value={{
        lines: state.lines,
        totals,
        itemCount,
        dispatch,
        isOpen,
        openCart,
        closeCart,
        triggerFlyingChip,
      }}
    >
      {children}
      {/* Flying chip portal particles */}
      {flyingChips.map((chip) => (
        <FlyingChipEl key={chip.id} fromRect={chip.fromRect} />
      ))}
    </CartContext.Provider>
  );
}

function FlyingChipEl({ fromRect }: { fromRect: DOMRect }) {
  const style: React.CSSProperties = {
    position: "fixed",
    top: fromRect.top + fromRect.height / 2,
    left: fromRect.left + fromRect.width / 2,
    width: 12,
    height: 12,
    borderRadius: "50%",
    background: "var(--color-gold-400)",
    pointerEvents: "none",
    zIndex: 9999,
    transform: "translate(-50%, -50%)",
    animation: "chip-fly 0.65s cubic-bezier(0.3,0,0.5,1) forwards",
  };
  return <div style={style} aria-hidden="true" />;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
