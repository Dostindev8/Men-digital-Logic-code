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

const MESA_PARAM_RE = /^\d{1,3}$/;

export function parseMesaParam(raw: string | null | undefined): number | null {
  if (raw == null || raw.trim() === "") return null;
  const value = raw.trim();
  if (!MESA_PARAM_RE.test(value)) return null;
  const mesa = Number.parseInt(value, 10);
  if (!Number.isFinite(mesa) || mesa < 1 || mesa > 999) return null;
  return mesa;
}