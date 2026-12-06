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

  it("especiales navideños del brief con precios correctos", () => {
    const expected: Record<string, number> = {
      "pernil-horno": 480,
      "pastel-hoja": 180,
      "moro-guandules": 150,
      "ensalada-rusa": 140,
      "arroz-pollo": 120,
      "ponche-crema": 130,
    };
    for (const [id, price] of Object.entries(expected)) {
      const item = MENU_ITEMS.find((i) => i.id === id);
      expect(item?.price).toBe(price);
      expect(item?.category).toBe("especiales-navidenos");
    }
  });

  it("no reutiliza la misma imagen entre especiales distintos (salvo placeholder de marca)", () => {
    const specials = MENU_ITEMS.filter((i) => i.category === "especiales-navidenos");
    const images = specials.map((i) => i.image).filter(Boolean) as string[];
    const nonPlaceholder = images.filter((src) => !src.includes("dish-placeholder"));
    expect(new Set(nonPlaceholder).size).toBe(nonPlaceholder.length);
  });
});
