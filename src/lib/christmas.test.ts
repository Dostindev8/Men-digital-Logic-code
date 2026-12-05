import { describe, expect, it } from "vitest";
import { CHRISTMAS } from "../config";
import { getChristmasStatus } from "./christmas";

describe("christmas", () => {
  it("cuenta regresiva antes del 25-dic", () => {
    const status = getChristmasStatus(
      new Date("2026-12-20T12:00:00-04:00"),
      CHRISTMAS.date,
      CHRISTMAS.hideAfter,
    );
    expect(status.visible).toBe(true);
    expect(status.days).toBe(4);
    expect(status.message).toContain("Navidad");
  });

  it("muestra ¡Feliz Navidad! el 25-dic", () => {
    const status = getChristmasStatus(
      new Date("2026-12-25T00:00:00-04:00"),
      CHRISTMAS.date,
      CHRISTMAS.hideAfter,
    );
    expect(status.visible).toBe(true);
    expect(status.message).toBe("¡Feliz Navidad!");
  });

  it("oculta desde el 7-ene-2027", () => {
    const status = getChristmasStatus(
      new Date("2027-01-07T00:00:00-04:00"),
      CHRISTMAS.date,
      CHRISTMAS.hideAfter,
    );
    expect(status.visible).toBe(false);
  });
});
