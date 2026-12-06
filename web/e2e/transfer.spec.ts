// Senaryo 3: Depo Personeli transfer talebi açar -> Şube Yöneticisi onaylar.
import { test, expect } from "@playwright/test";
import { apiGet, girisYap } from "./yardimci";

test("Transfer talebi: Depo Personeli açar, Şube Yöneticisi onaylar", async ({ browser }) => {
  const aciklama = `e2e-transfer-${Date.now()}`;

  // --- 1) Depo Personeli talebi açar ---
  const depoCtx = await browser.newContext();
  const depo = await depoCtx.newPage();
  await girisYap(depo, "depo");
  await depo.getByRole("navigation", { name: "Ana menü" }).getByRole("link", { name: "Transferler" }).click();
  await depo.getByRole("button", { name: "+ Transfer talebi" }).click();

  const form = depo.getByRole("dialog", { name: "Yeni transfer talebi" });
  await form.getByLabel("Ürün *").selectOption({ label: "Kablosuz Mouse (ELK-002)" });
  await form.getByLabel("Kaynak depo *").selectOption({ label: "Ana Depo" });
  await form.getByLabel("Hedef depo *").selectOption({ label: "Ankara Şube Deposu" });
  await form.getByLabel("Miktar *").fill("1");
  await form.getByLabel("Açıklama").fill(aciklama);
  await form.getByRole("button", { name: "Talebi aç" }).click();
  await expect(depo.getByText("Transfer talebi açıldı")).toBeVisible();

  // Talebin id'sini API'den buluruz (açıklaması bizim benzersiz yazımız)
  const liste = await apiGet(depo, "/transfer-requests?durum=BEKLIYOR");
  const talep = liste.body.find((t: { aciklama?: string }) => t.aciklama === aciklama);
  expect(talep, "yeni talep bekleyenler listesinde olmalı").toBeTruthy();
  await depoCtx.close();

  // --- 2) Şube Yöneticisi onaylar ---
  const subeCtx = await browser.newContext();
  const sube = await subeCtx.newPage();
  await girisYap(sube, "sube");
  await sube.getByRole("navigation", { name: "Ana menü" }).getByRole("link", { name: "Transferler" }).click();

  // En yeni talep listenin başındadır; ilk "Mouse" satırındaki Onayla'ya basarız
  const satir = sube.locator("tr", { hasText: "Kablosuz Mouse" }).filter({ hasText: "Bekliyor" }).first();
  await satir.getByRole("button", { name: "Onayla" }).click();
  await expect(sube.getByText("Talep onaylandı, stok taşındı.")).toBeVisible();

  // Backend'de gerçekten onaylandı mı?
  const sonuc = await apiGet(sube, `/transfer-requests/${talep.id}`);
  expect(sonuc.status).toBe(200);
  expect(sonuc.body.durum).toBe("ONAYLANDI");
  await subeCtx.close();
});

test("Depo Personeli transfer talebini onaylayamaz (Onayla düğmesi yok, API 403)", async ({ page }) => {
  await girisYap(page, "depo");
  await page.getByRole("navigation", { name: "Ana menü" }).getByRole("link", { name: "Transferler" }).click();
  await expect(page.getByRole("heading", { name: "Transfer Talepleri" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Onayla" })).toHaveCount(0);

  const liste = await apiGet(page, "/transfer-requests?durum=BEKLIYOR");
  const bekleyen = liste.body[0];
  const r = await page.request.patch(`/api/proxy/transfer-requests/${bekleyen.id}/approve`);
  expect(r.status()).toBe(403);
});
