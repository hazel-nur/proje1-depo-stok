# Wireframe (ekran taslakları)

**Wireframe nedir?** Programın ekranlarının "karton maket" gibi çizilmiş sade hali. Renk, süs yok; sadece
"hangi şey nerede duruyor, hangi düğme ne işe yarıyor" gösterilir. Kod yazmadan önce (ya da sonra, anlatmak için)
çizilir.

Bu klasördeki çizimler (`docs/wireframes/*.svg`) gerçek arayüzün (Next.js web) ana ekranlarının sadeleştirilmiş halidir.
SVG dosyalarını tarayıcıda açarak veya GitHub'da tıklayarak görebilirsiniz. Turuncu daireli numaralar aşağıdaki
açıklamalara karşılık gelir.

> Not: Bunlar elle (kodla) çizilmiş taslaklardır; Figma gibi bir tasarım aracında hazırlanmadı. Gerçek ekranlar
> bunlara çok benzer ama piksel piksel aynı değildir.

---

## 1) Giriş — `01-giris.svg`

![Giriş](wireframes/01-giris.svg)

**Ne işe yarar?** Kullanıcı kimliğini kanıtlar. Giriş yapmayan kimse başka sayfayı göremez (otomatik buraya yönlenir).

1. **E-posta** kutusu.
2. **Şifre** kutusu ve **Giriş yap** düğmesi. Yanlışsa kırmızı uyarı çıkar.
3. **Örnek hesaplar:** seed verisindeki 4 rolün düğmeleri; tıklayınca kutular dolar (sadece geliştirme/demo için).

## 2) Panel (dashboard) — `02-dashboard.svg`

![Panel](wireframes/02-dashboard.svg)

**Ne işe yarar?** Giriş sonrası ilk ekran; "bugün neye bakmalıyım?" sorusunun cevabı.

1. **Özet kartlar:** ürün sayısı, depo sayısı, düşük stoklu ürün, bekleyen işler.
2. **Son stok hareketleri:** giriş, çıkış, transfer kayıtları (denetim defteri).
3. **Düşük stok uyarıları:** toplam stoğu minimumun altına düşen ürünler.

Solda **rol bazlı menü** vardır: kullanıcı sadece yetkisi olan sayfaları görür. "Admin Paneli" başlığı yalnızca Admin'de çıkar.

## 3) Ürün listesi — `03-urun-listesi.svg`

![Ürün listesi](wireframes/03-urun-listesi.svg)

**Ne işe yarar?** Ürün kataloğunu gösterir; yetkisi olan ekler, düzenler, siler.

1. **+ Yeni Ürün** (sadece Satın Alma, Şube Yöneticisi ve Admin görür).
2. **Tablo:** ad, SKU, kategori, fiyat ve toplam stok. Stok burada elle değiştirilmez; sadece stok hareketiyle değişir.
3. **Düzenle / Sil:** Sil, kaydı gerçekten yok etmez (**soft delete**). Silinen kayıt Admin'in "Silinenler" sayfasına gider.

Depo Personeli listeyi sadece okur; düğmeler görünmez. (Diğer liste sayfaları — kategori, depo, tedarikçi — aynı düzende.)

## 4) Transfer talebi — `04-transfer-talebi.svg`

![Transfer talebi](wireframes/04-transfer-talebi.svg)

**Ne işe yarar?** Depo Personeli, bir ürünün bir depodan diğerine gitmesini **ister**. Kendisi stoğu oynatamaz; yönetici onaylamalıdır.

1. **+ Transfer talebi** düğmesi formu açar.
2. **Form:** ürün, kaynak depo, hedef depo (kaynaktan farklı olmalı), miktar, açıklama.
3. **Talebi aç:** talep **Bekliyor** durumuyla listeye düşer.

## 5) Transfer onayı — `05-transfer-onay.svg`

![Transfer onayı](wireframes/05-transfer-onay.svg)

**Ne işe yarar?** Şube Yöneticisi (veya Admin) bekleyen talepleri karara bağlar.

1. **Durum filtresi** (Bekliyor / Onaylandı / Reddedildi / İptal).
2. **Onayla:** stok **tek işlemde** taşınır (kaynak düşer, hedef artar, hareket kaydı yazılır). Yetersiz stokta işlem geri alınır.
   **Reddet:** isteğe bağlı red nedeni yazılır.

## 6) Admin paneli: Silinenler — `06-admin-silinenler.svg`

![Silinenler](wireframes/06-admin-silinenler.svg)

**Ne işe yarar?** Sadece Admin görür. Soft delete ile silinmiş kayıtları geri getirir veya tamamen yok eder.

1. **Sekmeler:** kayıt türü (kullanıcı, ürün, kategori, depo, tedarikçi, transfer, satın alma, sayım).
2. **Tablo:** silinen kayıtlar ve silinme zamanı. **Geri al** = kayıt normal listeye döner. **Kalıcı sil** = veritabanından tamamen silinir.
3. **Onay penceresi:** kalıcı silmeden önce "geri alınamaz" uyarısıyla tekrar sorar.

---

## Kullanıcı akışı

Aşağıdaki diyagram, bir kullanıcının uygulamada izleyebileceği ana yolları gösterir
(GitHub'da otomatik çizilir; çizilmiyorsa [mermaid.live](https://mermaid.live) sitesine yapıştırabilirsiniz).

```mermaid
flowchart TD
    A[Giriş ekranı] -->|e-posta + şifre doğru| B[Panel]
    A -->|yanlış şifre| A
    B --> C{Rolün ne?}

    C -->|Depo Personeli| D[Ürünler / Stok / Hareketler]
    D --> E[Transfer talebi aç]
    E --> F((Talep: BEKLİYOR))

    C -->|Şube Yöneticisi| G[Transferler sayfası]
    F --> G
    G -->|Onayla| H[Stok taşınır, talep ONAYLANDI]
    G -->|Reddet| I[Talep REDDEDİLDİ]

    C -->|Satın Alma| J[Satın alma talebi oluştur]
    J --> K[Şube Yöneticisi onaylar] --> L[Depo Personeli teslim alır, stok artar]

    C -->|Admin| M[Admin Paneli]
    M --> N[Kullanıcılar: oluştur, rol değiştir]
    M --> O[Silinenler]
    O -->|Geri al| P[Kayıt normal listeye döner]
    O -->|Kalıcı sil| Q[Kayıt tamamen yok olur]

    D -.->|Sil butonu: sadece Şube Y. / Admin| R[Soft delete]
    R --> O
```

### Akışı kelimelerle okumak

1. Herkes **Giriş** ekranından başlar.
2. Giriş sonrası **Panel** açılır; menü role göre şekillenir.
3. **Transfer:** Depo Personeli ister → Şube Yöneticisi onaylar/reddeder.
4. **Silme:** Şube Yöneticisi/Admin "Sil" der (soft delete) → kayıt **Silinenler**'e düşer → Admin geri alır **ya da** kalıcı siler.
5. Yetkisi olmayan bir sayfaya giden kullanıcı "Bu sayfa sadece Admin içindir." uyarısını görür; API tarafında da `403` alır.
