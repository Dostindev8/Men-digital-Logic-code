import { describe, expect, it } from "vitest";
import {
  DEMO_MODE,
  DEMO_WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER,
} from "../config";
import { MENU_ITEMS } from "../data/menu";
import { buildOrderMessage, buildWhatsAppUrl } from "./whatsapp";

describe("whatsapp", () => {
  const order = {
    customerName: "Dostin",
    serviceType: "mesa" as const,
    mesa: 7,
    lines: [
      { itemId: "pizza-especial", name: "Pizza Especial", price: 450, quantity: 1, note: "sin pepperoni" },
    ],
    totals: { subtotal: 450, tax: 81, service: 45, total: 576 },
  };

  it("URL usa wa.me con el número correcto", () => {
    const url = buildWhatsAppUrl({
      demoMode: true,
      demoMessage: DEMO_WHATSAPP_MESSAGE,
      number: WHATSAPP_NUMBER,
    });
    expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true);
  });

  it("DEMO_MODE=true usa mensaje demo sin productos", () => {
    expect(DEMO_MODE).toBe(true);
    const url = buildWhatsAppUrl({
      demoMode: true,
      demoMessage: DEMO_WHATSAPP_MESSAGE,
      number: WHATSAPP_NUMBER,
      order,
    });
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toBe(DEMO_WHATSAPP_MESSAGE);
    for (const item of MENU_ITEMS) {
      expect(text.includes(item.name)).toBe(false);
    }
  });

  it("DEMO_MODE=false incluye ítems, notas, totales y mesa", () => {
    const msg = buildOrderMessage(order);
    expect(msg).toContain("Pizza Especial");
    expect(msg).toContain("sin pepperoni");
    expect(msg).toContain("Mesa: *7*");
    expect(msg).toContain("Dostin");
    expect(msg).toContain("576");

    const url = buildWhatsAppUrl({
      demoMode: false,
      demoMessage: DEMO_WHATSAPP_MESSAGE,
      number: WHATSAPP_NUMBER,
      order,
    });
    const text = decodeURIComponent(url.split("text=")[1] ?? "");
    expect(text).toContain("Pizza Especial");
    expect(text).toContain("🍽️");
    expect(text).toContain("Propina legal");
  });

  it("codifica tildes y emojis", () => {
    const url = buildWhatsAppUrl({
      demoMode: true,
      demoMessage: DEMO_WHATSAPP_MESSAGE,
      number: WHATSAPP_NUMBER,
    });
    expect(url).toContain("%");
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toContain("Buen Sabor");
  });
});
