// Senaryo 6: Tablo / Kart görünümü (geniş ekranda tablo, dar ekranda kart, elle değiştirme)
import { test, expect } from "@playwright/test";
import { girisYap } from "./yardimci";

test("Geniş ekranda tablo açılır, Kart düğmesi kart görünümüne geçirir", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await girisYap(page, "admin");
  await page.goto("/products");
  await expect(page.locator("table")).toBeVisible();
  await page.getByRole("button", { name: "Kart", exact: true }).click();
  await expect(page.getByTestId("kart-gorunumu")).toBeVisible();
  await expect(page.locator("table")).toHaveCount(0);
  await page.getByRole("button", { name: "Tablo", exact: true }).click();
  await expect(page.locator("table")).toBeVisible();
});

test("Dar ekranda kart görünümü kendiliğinden açılır", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await girisYap(page, "admin");
  await page.goto("/products");
  await expect(page.getByTestId("kart-gorunumu")).toBeVisible();
  await expect(page.locator("table")).toHaveCount(0);
});
