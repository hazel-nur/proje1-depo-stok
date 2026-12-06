// Senaryo 4: soft delete -> Silinenler -> geri al -> tekrar sil -> kalıcı sil.
import { test, expect, type Page } from "@playwright/test";
import { girisYap } from "./yardimci";

test("Kategori: sil (soft) -> Silinenler -> geri al -> tekrar sil -> kalıcı sil", async ({ page }) => {
  const ad = `E2E Kategori ${Date.now()}`;
  await girisYap(page, "admin");
  const menu = page.getByRole("navigation", { name: "Ana menü" });

  // --- 1) Yeni kategori oluştur ---
  await menu.getByRole("link", { name: "Kategoriler" }).click();
  await page.getByRole("button", { name: "+ Yeni Kategori" }).click();
  await page.getByRole("dialog").getByLabel("Kategori adı *").fill(ad);
  await page.getByRole("dialog").getByRole("button", { name: "Kaydet" }).click();
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toBeVisible();

  // --- 2) Soft delete ---
  await sil(page, ad);
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toHaveCount(0);

  // --- 3) Silinenler sayfasında görünür, geri al ---
  await silinenlerdeAc(page);
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toBeVisible();
  await page.getByRole("row", { name: new RegExp(ad) }).getByRole("button", { name: "Geri al" }).click();
  await expect(page.getByText("Kayıt geri alındı.")).toBeVisible();
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toHaveCount(0);

  // --- 4) Kategoriler listesinde yeniden var ---
  await menu.getByRole("link", { name: "Kategoriler" }).click();
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toBeVisible();

  // --- 5) Tekrar sil, bu sefer kalıcı sil (hard delete) ---
  await sil(page, ad);
  await silinenlerdeAc(page);
  await page.getByRole("row", { name: new RegExp(ad) }).getByRole("button", { name: "Kalıcı sil" }).click();
  await page.getByRole("dialog", { name: /Kalıcı silme/ }).getByRole("button", { name: "Kalıcı olarak sil" }).click();
  await expect(page.getByText("Kayıt kalıcı olarak silindi.")).toBeVisible();
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toHaveCount(0);

  // Kategoriler listesinde de yok
  await menu.getByRole("link", { name: "Kategoriler" }).click();
  await expect(page.getByRole("heading", { name: "Kategoriler" })).toBeVisible();
  await expect(page.getByRole("row", { name: new RegExp(ad) })).toHaveCount(0);
});

async function sil(page: Page, ad: string) {
  await page.getByRole("row", { name: new RegExp(ad) }).getByRole("button", { name: "Sil" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Evet, sil" }).click();
  await expect(page.getByText(/silindi \(soft delete\)/)).toBeVisible();
}

async function silinenlerdeAc(page: Page) {
  await page.getByRole("navigation", { name: "Ana menü" }).getByRole("link", { name: "Silinenler" }).click();
  await page.getByRole("button", { name: "Kategoriler" }).click();
}
