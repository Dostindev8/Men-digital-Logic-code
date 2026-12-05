import { expect, test } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";
import {
  DEMO_WHATSAPP_MESSAGE,
  WHATSAPP_NUMBER,
} from "../src/config";

const screenshotsDir = path.resolve("e2e/screenshots");

test.beforeAll(() => {
  fs.mkdirSync(screenshotsDir, { recursive: true });
});

test("flujo demo: carga, menú, carrito y WhatsApp", async ({ page }, testInfo) => {
  const consoleErrors: string[] = [];
  page.on("pageerror", (err) => consoleErrors.push(err.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  await page.goto("/?intro=0&mesa=5");
  await expect(page).toHaveTitle(/Buen Sabor/i);

  const skip = page.getByRole("button", { name: /saltar/i });
  if (await skip.isVisible().catch(() => false)) {
    await skip.click();
  }

  await expect(page.getByRole("heading", { name: /Buen Sabor/i }).first()).toBeVisible({
    timeout: 15_000,
  });

  const search = page.getByLabel(/buscar platillos/i);
  await search.fill("Pizza");
  await expect(page.getByText("Pizza Especial").first()).toBeVisible();
  await search.fill("");

  const addBtn = page.getByRole("button", { name: /agregar/i }).first();
  await expect(addBtn).toBeVisible({ timeout: 10_000 });
  await addBtn.click();

  await page.getByRole("button", { name: /carrito de compras/i }).click();
  await expect(page.getByText(/total estimado/i).first()).toBeVisible({
    timeout: 8_000,
  });

  await page.getByRole("button", { name: /proceder al pedido/i }).click();

  await page.getByLabel(/nombre/i).fill("Cliente Demo");
  await page.getByRole("button", { name: /ver demo de pedido/i }).click();

  const wa = page.locator(`a[href*="wa.me/${WHATSAPP_NUMBER}"]`).filter({
    hasText: /continuar en whatsapp/i,
  });
  await expect(wa).toBeVisible({ timeout: 10_000 });
  await expect(wa).toHaveAttribute("target", "_blank");
  const href = (await wa.getAttribute("href")) ?? "";
  const text = decodeURIComponent(href.split("text=")[1] ?? "");
  expect(text).toBe(DEMO_WHATSAPP_MESSAGE);
  expect(text).not.toContain("Pizza Especial");

  const noHScroll = await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth + 1,
  );
  expect(noHScroll).toBe(true);

  await page.screenshot({
    path: path.join(screenshotsDir, `smoke-${testInfo.project.name}.png`),
    fullPage: true,
  });

  const critical = consoleErrors.filter(
    (e) => !/favicon|Download the React DevTools/i.test(e),
  );
  expect(critical, critical.join("\n")).toEqual([]);
});
