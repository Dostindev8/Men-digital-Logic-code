import { expect, test } from "@playwright/test";

test("página /qr genera QR y permite descargas", async ({ page }) => {
  await page.goto("/qr?mesa=5");
  await expect(page.getByRole("heading", { name: /Buen Sabor/i })).toBeVisible();
  await expect(page.getByText("Mesa 5")).toBeVisible();
  const qr = page.getByRole("img", { name: /código qr/i });
  await expect(qr).toBeVisible({ timeout: 10_000 });
  await expect(page.getByRole("button", { name: /descargar png/i })).toBeEnabled();
  await expect(page.getByRole("button", { name: /descargar svg/i })).toBeEnabled();
});
