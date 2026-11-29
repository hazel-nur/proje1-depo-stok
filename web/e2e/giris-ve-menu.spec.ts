// Senaryo 1 ve 2: giriş + role göre menü
import { test, expect } from "@playwright/test";
import { girisYap } from "./yardimci";

test("Admin girişi: panel açılır ve menüde Admin Paneli görünür", async ({ page }) => {
  await girisYap(page, "admin");
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByText("Rol: Admin")).toBeVisible();

  const menu = page.getByRole("navigation", { name: "Ana menü" });
  await expect(menu.getByText("Admin Paneli")).toBeVisible();
  await expect(menu.getByRole("link", { name: "Silinenler" })).toBeVisible();
  await expect(menu.getByRole("link", { name: "Kullanıcılar" })).toBeVisible();
});

test("Yanlış şifre ile giriş yapılamaz, hata mesajı görünür", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("E-posta").fill("admin@depo.com");
  await page.getByLabel("Şifre").fill("yanlis-sifre");
  await page.getByRole("button", { name: "Giriş yap" }).click();
  await expect(page.getByRole("alert").or(page.locator("text=/hatalı|geçersiz|yanlış/i")).first()).toBeVisible();
  await expect(page).toHaveURL(/\/login/);
});

test("Depo Personeli menüde Admin Paneli'ni görmez", async ({ page }) => {
  await girisYap(page, "depo");
  await expect(page.getByText("Rol: Depo Personeli")).toBeVisible();

  const menu = page.getByRole("navigation", { name: "Ana menü" });
  await expect(menu.getByRole("link", { name: "Ürünler" })).toBeVisible();
  await expect(menu.getByText("Admin Paneli")).toHaveCount(0);
  await expect(menu.getByRole("link", { name: "Silinenler" })).toHaveCount(0);
  await expect(menu.getByRole("link", { name: "Kullanıcılar" })).toHaveCount(0);
});
