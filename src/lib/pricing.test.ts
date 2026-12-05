import { describe, expect, it } from "vitest";
import { computeTotals } from "./pricing";

describe("pricing", () => {
  const lines = [
    { itemId: "a", name: "A", price: 100, quantity: 2 },
    { itemId: "b", name: "B", price: 50, quantity: 1 },
  ];

  it("calcula subtotal, ITBIS 18%, propina 10% y total", () => {
    const totals = computeTotals(lines, {
      taxRate: 0.18,
      serviceRate: 0.1,
      pricesIncludeTax: false,
    });
    expect(totals.subtotal).toBe(250);
    expect(totals.tax).toBe(45);
    expect(totals.service).toBe(25);
    expect(totals.total).toBe(320);
  });

  it("no suma ITBIS dos veces si pricesIncludeTax", () => {
    const totals = computeTotals(lines, {
      taxRate: 0.18,
      serviceRate: 0.1,
      pricesIncludeTax: true,
    });
    expect(totals.tax).toBe(0);
    expect(totals.service).toBe(25);
    expect(totals.total).toBe(275);
  });

  it("redondea a enteros RD$", () => {
    const totals = computeTotals(
      [{ itemId: "a", name: "A", price: 333, quantity: 1 }],
      { taxRate: 0.18, serviceRate: 0.1, pricesIncludeTax: false },
    );
    expect(Number.isInteger(totals.tax)).toBe(true);
    expect(Number.isInteger(totals.service)).toBe(true);
    expect(Number.isInteger(totals.total)).toBe(true);
  });
});
