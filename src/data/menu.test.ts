import { describe, expect, it } from "vitest";
import { CATEGORY_ORDER, MENU_ITEMS } from "./menu";

describe("menu.ts", () => {
  it("ids únicos", () => {
    const ids = MENU_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("precios enteros > 0", () => {
    for (const item of MENU_ITEMS) {
      expect(Number.isInteger(item.price)).toBe(true);
      expect(item.price).toBeGreaterThan(0);
    }
  });

  it("categorías válidas", () => {
    for (const item of MENU_ITEMS) {
      expect(CATEGORY_ORDER).toContain(item.category);
    }
  });

  it("4 platos del mockup con precios correctos", () => {
    const expected: Record<string, number> = {
      "pechuga-plancha": 350,
      "pasta-alfredo": 320,
      "hamburguesa-clasica": 300,
      "pizza-especial": 450,
    };
    for (const [id, price] of Object.entries(expected)) {
      const item = MENU_ITEMS.find((i) => i.id === id);
      expect(item?.price).toBe(price);
    }
  });
});
