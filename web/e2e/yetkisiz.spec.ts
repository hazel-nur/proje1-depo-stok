// Senaryo 5: yetkisiz rol (403) ve girişsiz kullanıcı (yönlendirme)
import { test, expect } from "@playwright/test";
import { apiGet, girisYap } from "./yardimci";

test("Girişsiz kullanıcı korumalı sayfada /login'e yönlendirilir", async ({ page }) => {
  await page.goto("/admin/deleted");
  await expect(page).toHaveURL(/\/login/);
});

test("Depo Personeli /admin/deleted sayfasını açınca 'sadece Admin' uyarısı görür", async ({ page }) => {
  await girisYap(page, "depo");
  await page.goto("/admin/deleted");
  await expect(page.getByText("Bu sayfa sadece Admin içindir.")).toBeVisible();
  // Silinenler tablosu / geri al düğmesi hiç görünmemeli
  await expect(page.getByRole("button", { name: "Geri al" })).toHaveCount(0);
});

test("Depo Personeli admin API uçlarına istek atarsa backend 403 döner", async ({ page }) => {
  await girisYap(page, "depo");
  const kullanicilar = await apiGet(page, "/users");
  expect(kullanicilar.status).toBe(403);
  expect(kullanicilar.body.code).toBe("FORBIDDEN");

  const istatistik = await apiGet(page, "/admin/stats");
  expect(istatistik.status).toBe(403);

  const silinenler = await apiGet(page, "/products/deleted");
  expect(silinenler.status).toBe(403);
});

test("Satın Alma Sorumlusu transfer taleplerini API'den göremez (403)", async ({ page }) => {
  await girisYap(page, "satinalma");
  const r = await apiGet(page, "/transfer-requests");
  expect(r.status).toBe(403);
});
