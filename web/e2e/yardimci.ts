// Testlerin ortak yardımcıları (giriş yapma, API çağırma).
import { expect, type Page } from "@playwright/test";

// Seed verisindeki örnek kullanıcılar (backend: npm run seed)
export const KULLANICI = {
  admin: { email: "admin@depo.com", sifre: "Admin123!" },
  sube: { email: "sube@depo.com", sifre: "Sube123!" },
  satinalma: { email: "satinalma@depo.com", sifre: "Satin123!" },
  depo: { email: "depo@depo.com", sifre: "Depo123!" },
} as const;

export type Rol = keyof typeof KULLANICI;

// Giriş sayfasından formu doldurup giriş yapar, panele gelmesini bekler.
export async function girisYap(page: Page, rol: Rol) {
  await page.goto("/login");
  await page.getByLabel("E-posta").fill(KULLANICI[rol].email);
  await page.getByLabel("Şifre").fill(KULLANICI[rol].sifre);
  await page.getByRole("button", { name: "Giriş yap" }).click();
  await expect(page.getByRole("heading", { name: /Hoş geldiniz/ })).toBeVisible();
}

// Giriş yapmış tarayıcı üzerinden backend'e istek atar (web'in /api/proxy köprüsü ile).
// Böylece ekrandan göremediğimiz sonucu (örn. durum ONAYLANDI mı?) kontrol edebiliriz.
export async function apiGet(page: Page, yol: string) {
  const r = await page.request.get(`/api/proxy${yol}`);
  return { status: r.status(), body: await r.json().catch(() => null) };
}
