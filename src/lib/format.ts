import { BUSINESS } from "../config";

const priceFormatter = new Intl.NumberFormat(BUSINESS.locale, {
  style: "currency",
  currency: BUSINESS.currency,
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  const rounded = Math.round(amount);
  const parts = priceFormatter.formatToParts(rounded);
  const numeric = parts
    .filter((part) => part.type === "integer" || part.type === "group" || part.type === "decimal" || part.type === "fraction")
    .map((part) => part.value)
    .join("")
    .trim();

  const value = numeric.length > 0 ? numeric : rounded.toLocaleString(BUSINESS.locale);
  return `RD$ ${value}`;
}

const MESA_PARAM_RE = /^\d{1,2}$/;

/** Mesa válida: entero 1–99. Cualquier otro valor → null (ignorar). */
export function parseMesaParam(raw: string | null | undefined): number | null {
  if (raw == null || raw.trim() === "") return null;
  const value = raw.trim();
  if (!MESA_PARAM_RE.test(value)) return null;
  const mesa = Number.parseInt(value, 10);
  if (!Number.isFinite(mesa) || mesa < 1 || mesa > 99) return null;
  return mesa;
}

export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .trim();
}