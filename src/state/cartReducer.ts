import { MAX_CART_QTY, MAX_NOTE_LENGTH } from "../config";

const CART_STORAGE_KEY = "buen-sabor-cart-v1";
import { safeLocalStorage } from "../lib/storage";
import type { CartLine } from "../lib/pricing";

export interface CartState {
  lines: CartLine[];
}

export type CartAction =
  | {
      type: "addItem";
      payload: {
        itemId: string;
        name: string;
        price: number;
        quantity?: number;
        note?: string;
      };
    }
  | { type: "removeItem"; payload: { itemId: string; note?: string } }
  | {
      type: "setQuantity";
      payload: { itemId: string; note?: string; quantity: number };
    }
  | {
      type: "setNote";
      payload: { itemId: string; note?: string; nextNote: string };
    }
  | { type: "clear" }
  | { type: "replace"; payload: { lines: CartLine[] } };

export const cartInitialState: CartState = {
  lines: [],
};

function lineKey(itemId: string, note?: string): string {
  return `${itemId}::${note?.trim() ?? ""}`;
}

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1;
  return Math.min(MAX_CART_QTY, Math.max(1, Math.floor(quantity)));
}

function sanitizeNote(note?: string): string | undefined {
  const trimmed = note?.trim() ?? "";
  if (!trimmed) return undefined;
  return trimmed.slice(0, MAX_NOTE_LENGTH);
}

function findLineIndex(lines: CartLine[], itemId: string, note?: string): number {
  const key = lineKey(itemId, note);
  return lines.findIndex((line) => lineKey(line.itemId, line.note) === key);
}

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case "addItem": {
      const note = sanitizeNote(action.payload.note);
      const quantity = clampQuantity(action.payload.quantity ?? 1);
      const index = findLineIndex(state.lines, action.payload.itemId, note);

      if (index >= 0) {
        const existing = state.lines[index];
        if (!existing) return state;
        const nextQty = clampQuantity(existing.quantity + quantity);
        const lines = state.lines.map((line, i) =>
          i === index ? { ...line, quantity: nextQty } : line,
        );
        return { lines };
      }

      return {
        lines: [
          ...state.lines,
          {
            itemId: action.payload.itemId,
            name: action.payload.name,
            price: action.payload.price,
            quantity,
            note,
          },
        ],
      };
    }

    case "removeItem": {
      const note = sanitizeNote(action.payload.note);
      const key = lineKey(action.payload.itemId, note);
      return {
        lines: state.lines.filter((line) => lineKey(line.itemId, line.note) !== key),
      };
    }

    case "setQuantity": {
      const note = sanitizeNote(action.payload.note);
      const quantity = clampQuantity(action.payload.quantity);
      const index = findLineIndex(state.lines, action.payload.itemId, note);
      if (index < 0) return state;

      const lines = state.lines.map((line, i) =>
        i === index ? { ...line, quantity } : line,
      );
      return { lines };
    }

    case "setNote": {
      const currentNote = sanitizeNote(action.payload.note);
      const nextNote = sanitizeNote(action.payload.nextNote);
      const index = findLineIndex(state.lines, action.payload.itemId, currentNote);
      if (index < 0) return state;

      const line = state.lines[index];
      if (!line) return state;
      const withoutCurrent = state.lines.filter((_, i) => i !== index);
      const mergeIndex = findLineIndex(withoutCurrent, line.itemId, nextNote);

      if (mergeIndex >= 0) {
        const other = withoutCurrent[mergeIndex];
        if (!other) return state;
        const mergedLine: CartLine = {
          ...other,
          quantity: clampQuantity(other.quantity + line.quantity),
        };
        const merged: CartLine[] = withoutCurrent.map((entry, i) =>
          i === mergeIndex ? mergedLine : entry,
        );
        return { lines: merged };
      }

      const updated: CartLine = { ...line, note: nextNote };
      return { lines: [...withoutCurrent, updated] };
    }

    case "clear":
      return cartInitialState;

    case "replace":
      return { lines: action.payload.lines };

    default:
      return state;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidCartLine(value: unknown): value is CartLine {
  if (!isRecord(value)) return false;
  if (typeof value.itemId !== "string" || value.itemId.trim() === "") return false;
  if (typeof value.name !== "string" || value.name.trim() === "") return false;
  if (typeof value.price !== "number" || !Number.isFinite(value.price) || value.price < 0) {
    return false;
  }
  if (
    typeof value.quantity !== "number" ||
    !Number.isInteger(value.quantity) ||
    value.quantity < 1 ||
    value.quantity > MAX_CART_QTY
  ) {
    return false;
  }
  if (value.note !== undefined) {
    if (typeof value.note !== "string") return false;
    if (value.note.length > MAX_NOTE_LENGTH) return false;
  }
  return true;
}

function parseStoredCart(raw: string): CartState {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    return cartInitialState;
  }

  if (!isRecord(parsed) || !Array.isArray(parsed.lines)) {
    return cartInitialState;
  }

  const lines: CartLine[] = [];
  for (const entry of parsed.lines) {
    if (!isValidCartLine(entry)) {
      return cartInitialState;
    }
    lines.push({
      itemId: entry.itemId,
      name: entry.name,
      price: entry.price,
      quantity: entry.quantity,
      note: entry.note?.trim() ? entry.note.trim().slice(0, MAX_NOTE_LENGTH) : undefined,
    });
  }

  return { lines };
}

export function loadCartFromStorage(): CartState {
  const raw = safeLocalStorage.get(CART_STORAGE_KEY);
  if (!raw) return cartInitialState;
  return parseStoredCart(raw);
}

export function saveCartToStorage(state: CartState): void {
  safeLocalStorage.set(CART_STORAGE_KEY, JSON.stringify(state));
}