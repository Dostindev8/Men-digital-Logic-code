import { describe, expect, it } from "vitest";
import { formatPrice, parseMesaParam } from "./format";

describe("format", () => {
  it("formatea precios como RD$", () => {
    const formatted = formatPrice(1250);
    expect(formatted.startsWith("RD$")).toBe(true);
    expect(formatted.replace(/\s/g, "")).toContain("1");
    expect(formatted).toMatch(/1[,.]?250|1250/);
  });

  it("parseMesaParam solo acepta enteros 1–99", () => {
    expect(parseMesaParam("7")).toBe(7);
    expect(parseMesaParam("12")).toBe(12);
    expect(parseMesaParam("99")).toBe(99);
    expect(parseMesaParam("0")).toBeNull();
    expect(parseMesaParam("100")).toBeNull();
    expect(parseMesaParam("999")).toBeNull();
    expect(parseMesaParam("ab")).toBeNull();
    expect(parseMesaParam("")).toBeNull();
    expect(parseMesaParam(null)).toBeNull();
  });
});
