# Adım Adım Anlatım

Bu belge projeyi **hiç kod okumadan** anlatmak için yazıldı. Her adımda iki şey var:
**NE yaptık?** ve **NEDEN yaptık?**

---

## 0. Proje ne işe yarıyor?

Düşün ki bir işletmenin birkaç şubesi ve her şubede bir deposu var. Depolarda ürünler duruyor.
Bu program şunları takip eder:

- Hangi depoda hangi üründen **kaç tane** var?
- Depoya mal **girdi** mi, **çıktı** mı?
- Bir depodan diğerine mal **gönderildi** mi? (transfer)
- Eksik ürün için **satın alma** talebi açıldı mı, geldi mi?
- Rafı **saydık** mı, kayıttaki sayıyla uyuyor mu? (sayım)
- Ürün azaldıysa **uyarı** var mı?

Programı kullanan insanların **rolleri** var. Herkes her şeyi yapamaz:

| Rol | Kısaca ne yapar? |
| --- | --- |
| Depo Personeli | Mal girişi/çıkışı yapar, transfer talebi açar, sayım yapar, gelen malı teslim alır |
| Satın Alma Sorumlusu | Satın alma talebi hazırlar, tedarikçileri yönetir |
| Şube Yöneticisi | Transfer ve satın alma taleplerini onaylar/reddeder, sayımı uygular |
| Admin | Her şeyi yapar; kullanıcıları yönetir; silinenleri geri getirir veya tamamen siler |

---

## Terim sözlüğü

| Terim | Çok basit anlamı |
| --- | --- |
| **Backend** | Ekranda görünmeyen, işi yapan ve veriyi saklayan kısım ("mutfak") |
| **Frontend / Client** | Ekranda gördüğümüz kısım ("salon") |
| **API** | Frontend'in backend'e soru sorduğu/iş istediği kapı. Garsonun mutfağa söylediği sipariş gibi |
| **Endpoint (uç)** | API'deki tek bir kapı, örn. "ürünleri listele" |
| **Veritabanı (DB)** | Verilerin kalıcı durduğu defter. Biz PostgreSQL kullandık |
| **Tablo** | Defterdeki bir liste (Ürünler tablosu gibi) |
| **Prisma** | Kodumuzun veritabanıyla konuşmasını kolaylaştıran araç (çevirmen) |
| **Migration** | Veritabanı yapısının sürüm sürüm kaydı. "Şu tabloyu ekle" talimatları |
| **Seed** | Veritabanına başlangıç/örnek veri koyan program |
| **NestJS** | Backend'i düzenli yazmamızı sağlayan çatı |
| **Next.js** | Frontend'i yazdığımız çatı |
| **JWT (token)** | Giriş yapınca verilen dijital kimlik kartı. Her istekte gösterilir |
| **Access token** | Kısa ömürlü kimlik kartı (15 dakika) |
| **Refresh token** | Uzun ömürlü (7 gün) yedek kart; sadece yeni access token almak için kullanılır |
| **Rotation** | Her yenilemede yeni kart verilir, eskisi çöpe gider; çalınan eski kart işe yaramaz |
| **Hash** | Bir yazının geri çevrilemeyen "parmak izi". Şifreleri düz yazı saklamayız, hash'ini saklarız |
| **bcrypt** | Şifreleri hash'lemek için kullandığımız yöntem |
| **Rol / RBAC** | Kullanıcının rolüne göre yetki verme |
| **Guard** | Kapıdaki görevli: "Kartın var mı? Rolün uygun mu?" diye bakar |
| **DTO** | Gelen verinin nasıl görünmesi gerektiğini tarif eden şablon (örn. "ad boş olamaz") |
| **Validation** | Gelen verinin şablona uyup uymadığını kontrol etmek |
| **Controller → Service → Repository** | Üç katman: Controller isteği karşılar, Service kuralları uygular, Repository veritabanıyla konuşur |
| **Package by Feature** | Kodu özelliğe göre klasörlemek (ürünle ilgili her şey `products/` içinde) |
| **Soft delete** | "Silinmiş gibi göster" ama veriyi gerçekten silme. `deletedAt` alanına tarih yazılır |
| **Restore** | Soft delete ile silineni geri getirmek |
| **Hard delete** | Veriyi veritabanından tamamen silmek. Geri dönüş yok |
| **Transaction** | "Ya hep ya hiç" kuralı. Bir iş birden çok adımdan oluşuyorsa, biri bozulursa hepsi geri alınır |
| **Rate limit (throttle)** | Bir kişinin kısa sürede çok fazla istek atmasını engellemek |
| **CORS** | Tarayıcının "bu siteden şu API'ye istek atılabilir mi?" kuralı |
| **Swagger** | API'nin otomatik oluşan, tarayıcıda denenebilen kullanım kılavuzu |
| **httpOnly cookie** | JavaScript'in okuyamadığı özel çerez. Token'ı buraya koyarız, böylece kötü kod çalamaz |
| **React Query** | Frontend'de veriyi sunucudan getirip önbellekte tutan kütüphane |
| **Docker** | Programı "paketleyip" her bilgisayarda aynı şekilde çalıştıran araç |
| **ERD** | Tablolar ve aralarındaki ilişkilerin resmi |

---

## Hocanın 7 başlığı ile eşleme

| # | Başlık | Bu projede karşılığı | Nerede? |
| --- | --- | --- | --- |
| 1 | **Discovery** (keşif) | Sorunun anlaşılması: çok şubeli işletmede stok karışıyor. Kullanıcılar ve rolleri belirlendi. **Yeni:** ekran taslakları (wireframe) ve kullanıcı akışı | Bölüm 1, `docs/WIREFRAME.md`, `docs/wireframes/` |
| 2 | **PRD** (ürün gereksinimleri) | Hangi özellik, kim için, hangi kurallarla: rol matrisi ve iş kuralları | Bölüm 2, `README.md` |
| 3 | **DB / Mimari** | Tablolar, ilişkiler (ERD), katmanlı mimari, Prisma, migration | Bölüm 3, `docs/erd.dbml` |
| 4 | **Backend** | NestJS API: auth, roller, tüm modüller, transaction, testler, Swagger. **Yeni:** isteğe bağlı Sentry hata izleme (varsayılan kapalı) | Bölüm 4, Bölüm 8 |
| 5 | **Client** | Next.js arayüzü: giriş, menü, sayfalar, Admin paneli. **Yeni:** Playwright ile tarayıcı (E2E) testleri | Bölüm 5, Bölüm 8 |
| 6 | **Integration** (entegrasyon) | Frontend ile backend'in güvenle konuşması: cookie oturumu, proxy, token yenileme | Bölüm 6 |
| 7 | **Deploy** (yayına alma) | Docker, docker-compose, ortam değişkenleri. **Yeni:** GitHub Actions CI, Nginx ters vekil + SSL örneği, `docker-compose.prod.yml`; **`docs/DEPLOY_REHBERI.md`:** VPS/Render'a Docker ile kurulum, yönetilen PostgreSQL + `pg_dump` yedek, Vercel CI/CD, üretim `.env` listesi, duman testi (hepsi **yazıldı, canlıda uygulanmadı**) | Bölüm 7, Bölüm 8, `docs/DEPLOY_REHBERI.md` |

### Hocanın yol haritasında yapılmayanlar (dürüstçe)

| Konu | Durum | Neden (basitçe) |
| --- | --- | --- |
| S3 / nesne depolama | **Yapılmadı** | S3, dosya/resim saklamak içindir. Depo projesinde kullanıcıdan dosya yüklemesi yok (ürünlerde resim alanı yok). İhtiyaç olmayan şeyi eklemek projeyi gereksiz karmaşık yapardı. |
| HeroUI | **Yapılmadı** | Hazır bir arayüz kütüphanesi. Biz Tailwind CSS ile kendi küçük bileşenlerimizi yazdık, ek kütüphane gerekmedi. |
| Yönetilen veritabanı (Neon, Supabase...) | **Yapılmadı** (fiilen kurulmadı) | Dış hizmet, hesap ve gerekirse ücret ister; burada bağlanılamaz. Program sadece `DATABASE_URL` adresi ister, yönetilen bir PostgreSQL adresi verilirse çalışır. Kurulum ve yedek adımları `docs/DEPLOY_REHBERI.md` içinde yazıldı. |
| Vercel CI/CD | **Yapılmadı** (hesap açılmadı) | Vercel hesabı gerekir. Adımlar `docs/DEPLOY_REHBERI.md` Bölüm C'de yazıldı; denenebilen kısım olarak GitHub Actions CI ve Docker + Nginx yayın örneği hazırlandı. |
| Gerçek yayın (canlı sunucu, alan adı, SSL) | **Yapılmadı** | Kiralık sunucu ve alan adı gerekir; burada yok. Rehber yazıldı, Nginx ayarı sadece `nginx -t` ve yerel vekille denendi. |
| Mobil uygulama (Expo / EAS Build) | **Yapılmadı** | Okul şartnamesine göre Proje 1 **web** projesidir; mobil uygulama Proje 2'dedir. Web arayüzü telefonda da rahat kullanılsın diye mobil uyumlu yapıldı. |

Ayrıca yazılıp **denenemeyenler:** Docker imajları ve `docker-compose.prod.yml` (bu ortamda Docker yok), GitHub Actions akışı (GitHub'da çalıştırılamadı), gerçek Sentry hesabı, `docs/DEPLOY_REHBERI.md` içindeki adımların hiçbiri (gerçek sunucu/hesap yok).

---

## 1. Discovery — Sorunu anlamak

**NE yaptık?** Önce "bu program kimin için, hangi derdi çözecek?" sorusuna cevap aradık.
Sonuç: Şubeler arası stok kaybolmasın, kim ne zaman ne yaptı bilinsin, eksik stok erken fark edilsin.
Dört kullanıcı tipi (rol) çıkardık (yukarıdaki tablo).

**NEDEN?** Ne yapacağını bilmeden kod yazılmaz. Roller en baştan netleşmezse "kim neyi görebilir?"
sorusu sonradan her yeri karıştırır.

---

## 2. PRD — Ne yapılacak, kuralları ne?

**NE yaptık?** Özellikleri ve kuralları yazılı hale getirdik:

1. Ürün, kategori, depo, tedarikçi kayıtları tutulur.
2. Stok **depo başına** tutulur. Ürünün "toplam stoğu" tüm depoların toplamıdır.
3. Stok **sadece hareketle** değişir (giriş, çıkış, transfer). Rakamı elle değiştirmek yok. (Neden? Kim değiştirdi, ne zaman, neden — hepsi kayıtlı kalsın.)
4. Transfer **onaylıdır**: Depo personeli ister, yönetici onaylar, o zaman stok taşınır.
5. Satın alma: talep → onay → teslim alma. Teslim alınınca stok kendiliğinden artar.
6. Sayım: Gerçekte sayılan ile kayıttaki fark hesaplanır (**fark = gerçek − beklenen**). Yönetici "uygula" derse stok düzelir.
7. Silme **önce soft delete**'tir. Sadece Admin geri getirebilir veya tamamen silebilir.
8. Her rolün yapabildikleri ayrıdır (README'deki rol matrisi).

**NEDEN?** Bu kurallar "doğru" davranışı tarif eder; testlerimiz bu kuralların çalıştığını kontrol eder.

---

## 3. DB / Mimari — Veriyi ve kodu düzenlemek

### 3.1 Veritabanı tabloları (kısaca)

- **User** — kullanıcılar (şifre hash'li, rol, `refreshTokenHash`)
- **Category, Product** — kategoriler ve ürünler
- **Warehouse** — depolar
- **Supplier** — tedarikçiler
- **WarehouseStock** — "şu depoda şu üründen kaç tane var"
- **StockMovement** — giriş/çıkış/transfer defteri (silinmez)
- **TransferRequest** — transfer talepleri ve durumları
- **PurchaseRequest + PurchaseRequestItem** — satın alma talebi ve kalemleri
- **InventoryCount + InventoryCountItem** — sayım ve sayılan ürünler

Resmi: `docs/erd.dbml` dosyasını <https://dbdiagram.io/d> sitesine yapıştırınca çizim çıkar.

**NEDEN böyle?**
- Stok ayrı tabloda (WarehouseStock) çünkü aynı ürün birden çok depoda olabilir.
- Hareket defteri silinmez çünkü "geçmişi kaybetmemek" denetim için şart.
- Sık aranan alanlara **index** koyduk (örn. durum, ürün, depo, tarih). Index, kitabın arkasındaki "dizin" gibidir: aramayı hızlandırır.
- Her tabloda `deletedAt` var (soft delete) — hareket defteri hariç.

### 3.2 Migration

**NE yaptık?** Tabloları elle değil, **migration** dosyalarıyla kurduk (`backend/prisma/migrations`).
**NEDEN?** Böylece veritabanı yapısı da sürüm sürüm kayıtlı olur; başka bilgisayarda aynı komutla aynı tablolar oluşur.

### 3.3 Katmanlı mimari

Her özellikte aynı üç katman var:

1. **Controller** — isteği alır, "bu kişinin rolü uygun mu?" diye Guard'a sorar.
2. **Service** — iş kurallarını uygular ("stok yetersiz mi?", "talep zaten onaylanmış mı?").
3. **Repository** — veritabanıyla konuşan tek yer.

**NEDEN?** Herkesin işi belli olur. Veritabanını değiştirsek sadece Repository değişir. Test yazması kolaylaşır.

---

## 4. Backend — Mutfak

### 4.1 Kurulum (`backend/`)

1. `.env` dosyası: veritabanı adresi ve gizli anahtarlar. **Repoya konmaz** (şifre sızmasın). Örneği `.env.example`.
2. `npm ci` — kütüphaneleri kurar.
3. `npm run prisma:generate` — Prisma'nın kodumuz için "çevirmen" dosyalarını üretir.
4. `npm run prisma:deploy` — tabloları oluşturur.
5. `npm run seed` — 4 rolden birer kullanıcı ve örnek veri ekler.
6. `npm run start:dev` — sunucuyu başlatır. Port: `PORT` değişkeni, yoksa 3000.

### 4.2 Giriş ve güvenlik

- **Giriş (login):** e-posta + şifre doğruysa iki token verilir: access (15 dk) ve refresh (7 gün).
  *Neden iki tane?* Access çalınsa bile 15 dakikada ölür. Refresh nadiren gönderilir.
- **Refresh + rotation:** Süre dolunca refresh ile yenisi alınır; eskisi geçersiz olur. Eski bir token tekrar gelirse oturum tamamen kapatılır.
- **Çıkış (logout):** refresh token veritabanından silinir; artık yenileme yapılamaz.
- **Şifre:** bcrypt ile hash'lenir. Veritabanı çalınsa bile düz şifre yok.
- **Roller:** Her uçta `@Roles(...)` ile "kim girebilir" yazar. Yetkisiz kişi `403`, kimliksiz kişi `401` alır.
- **Kayıt (register):** Herkese açık kayıt her zaman en düşük yetkili rol olan "Depo Personeli" yaratır. *Neden?* Yoksa herkes kendini Admin yapabilirdi. Yetkili hesapları sadece Admin açar.
- **Rate limit:** Dakikada çok fazla istek atan engellenir (giriş denemelerinde daha sıkı). *Neden?* Şifre deneme saldırılarına karşı.
- **Doğrulama:** Yanlış/eksik veri `400` ile reddedilir; şablonda olmayan alanlar atılır. *Neden?* Biri `role: "Admin"` gibi zararlı alan göndermesin.
- **Hata biçimi:** Her hata aynı şekildedir: `{ "error": "mesaj", "code": "KOD" }`. *Neden?* Frontend her hatayı aynı şekilde gösterebilir.
- **CORS:** Sadece bizim web adresimiz API'ye tarayıcıdan istek atabilir.

### 4.3 Modüller

Her biri kendi klasöründe (Package by Feature):

- **products, categories, warehouses, suppliers** — kayıt ekle/listele/güncelle/sil (soft)/geri al/tamamen sil.
- **warehouse-stocks** — depo başına stok; **düşük stok** listesi.
- **stock-movements** — giriş, çıkış, doğrudan transfer.
- **transfer-requests** — transfer talebi ve onay akışı.
- **purchase-requests** — satın alma talebi, onay, teslim alma.
- **inventory-counts** — sayım ve uygulama.
- **users** (Admin) — kullanıcı oluştur, rol değiştir, sil.
- **admin** — `GET /admin/stats` istatistikleri.

### 4.4 Transaction — "ya hep ya hiç"

Örnek: Transfer onaylanınca şunlar olur: (1) talep "onaylandı" olur, (2) kaynak depodan düşer, (3) hedef depoya eklenir, (4) hareket defterine yazılır.
Bunlar **tek transaction**'dadır. Mesela kaynakta yeterli mal yoksa 2. adım hata verir ve **1. adım da geri alınır**; yani talep "onaylandı" görünüp stok taşınmamış gibi bir tutarsızlık olmaz.
Aynı mantık satın alma teslimi ve sayım uygulamada da var.

### 4.5 Soft delete / restore / hard delete

- `DELETE /products/5` → kayıt silinmez, `deletedAt`'e tarih yazılır. Listelerde görünmez.
- `GET /products/deleted` → (Admin) silinenleri gösterir.
- `PATCH /products/5/restore` → (Admin) geri getirir.
- `DELETE /products/5/hard` → (Admin) veritabanından tamamen siler.

*Neden?* Yanlışlıkla silme olur. Soft delete bir "çöp kutusu"dur; hard delete çöp kutusunu boşaltmaktır, bunu sadece Admin yapabilir.
Güvenlik kuralları da var: içinde stok olan depo silinemez, son Admin silinemez, kendini silemezsin.

### 4.6 Swagger

Backend çalışırken `http://localhost:3000/api` adresi tüm uçları listeler. Sağ üstteki **Authorize** düğmesine access token yapıştırınca uçları tarayıcıdan deneyebilirsin.
*Neden?* Dokümantasyon kodla birlikte kendiliğinden güncel kalır.

### 4.7 Testler

- **Birim testleri (`npm test`):** Stok hareketi, transfer, satın alma, sayım, auth ve rol kontrolü; veritabanı olmadan, sahte (mock) parçalarla.
- **e2e duman testi (`npm run test:e2e`):** Gerçek uygulama + gerçek veritabanı; ana akış çalışıyor mu?
- **smoke.sh:** Çalışan sunucuya curl ile 70 kontrol: roller, onay akışları, soft/hard delete.
- **Playwright E2E (`web/`, `npm run test:e2e`):** Gerçek tarayıcı açar, insan gibi tıklar (bkz. Bölüm 8).

*Neden?* Bir şeyi değiştirince başka bir şeyin bozulmadığını anında görmek için.

---

## 5. Client — Salon (`web/`)

- **Giriş sayfası:** e-posta + şifre. Altta örnek hesaplar (tıklayınca kutular dolar).
- **Rol bazlı menü:** Kullanıcı sadece yetkisi olan sayfaları görür. (Ama asıl güvenlik backend'dedir; menüyü gizlemek sadece kolaylıktır.)
- **Panel:** Özet kartlar (ürün, depo, düşük stok, bekleyen işler), son hareketler.
- **Sayfalar:** Ürünler, Kategoriler, Depolar, Tedarikçiler, Stok Durumu (+düşük stok), Stok Hareketleri, Transferler, Satın Alma, Sayımlar.
- **Admin paneli:** Kullanıcılar (oluştur, rol değiştir, sil), Silinenler (geri al / kalıcı sil), İstatistikler.
- **Mobil uyum:** Telefonda menü ☰ düğmesine dönüşür, tablolar yana kaydırılır.
- **React Query:** Sunucudan gelen listeleri önbellekte tutar, bir işlem yapınca ilgili listeyi kendisi yeniler.

---

## 6. Integration — Frontend ile backend'i güvenle bağlamak

**Sorun:** Token'ı tarayıcının hafızasında tutarsak kötü bir script çalabilir.
**Çözüm:** Token'ı **httpOnly cookie**'de tutuyoruz; JavaScript okuyamaz.

Akış:

1. Kullanıcı giriş formunu doldurur → `web`'in kendi sunucusundaki `/api/auth/login` çalışır.
2. O, backend'in `/auth/login` ucuna gider, token'ları alır ve **cookie'ye yazar**. Tarayıcıya sadece kullanıcı bilgisi döner.
3. Sonraki tüm istekler `/api/proxy/...` üzerinden gider. Web sunucusu cookie'deki token'ı alır, backend'e `Authorization` başlığıyla iletir.
4. Access token süresi dolduysa web sunucusu **refresh token ile otomatik yeniler**; kullanıcı fark etmez. Aynı anda gelen birden çok istek tek bir yenileme yapar (yoksa rotation yüzünden oturum kapanırdı).
5. Çıkış yapınca cookie'ler silinir ve backend'de refresh token geçersiz kılınır.

*Neden proxy?* Tarayıcı backend adresini ve token'ı hiç görmez; CORS derdi azalır.

---

## 7. Deploy — Yayına alma

- **`backend/Dockerfile`** ve **`web/Dockerfile`:** Programları "paket" (imaj) haline getirir.
- **`docker-compose.yml`:** Üçünü (veritabanı + backend + web) tek komutla ayağa kaldırır: `docker compose up --build`.
- Backend açılırken tabloları kendisi kurar (`prisma migrate deploy`).
- Gizli bilgiler `.env` / ortam değişkenlerinden gelir; repoda yok.

**Dürüst durum:** Bu dosyalar yazıldı ama **Docker'ı olmayan bir ortamda**; yani imajlar derlenip çalıştırılamadı.
Kendi bilgisayarında `docker compose up --build` ile denemen gerekir.

---

## 8. Sonradan eklenenler (yol haritası tamamlama)

### 8.1 Playwright ile E2E testi

**NE?** "E2E" uçtan uca demek. Playwright gerçek bir Chrome açar, sayfaya yazar, düğmelere basar; biz de "şu yazı görünmeli" diye kontrol ederiz.
**Hangi senaryolar?** (1) Admin girişi → panel. (2) Depo Personeli menüde Admin Paneli'ni görmez. (3) Depo transfer talebi açar, Şube Yöneticisi onaylar.
(4) Bir kaydı sil (soft) → Silinenler → geri al → tekrar sil → kalıcı sil. (5) Yetkisiz rol: "sadece Admin" uyarısı ve API'de 403; girişsiz kişi `/login`'e atılır.
**NEDEN?** Birim testleri parçaları tek tek dener; E2E ise "ekran + backend + veritabanı birlikte çalışıyor mu?" sorusunu cevaplar.
**Nasıl çalıştırılır?** Kök README'deki "E2E testleri" bölümü. `npx playwright install` gerekmez; bilgisayardaki Chrome kullanılır.

### 8.2 CI (GitHub Actions)

**NE?** `.github/workflows/ci.yml`. Kodu GitHub'a gönderince GitHub otomatik olarak derler, lint ve testleri çalıştırır (PostgreSQL ile).
**NEDEN?** "Bende çalışıyordu" sorununu bitirir; bozuk kod fark edilmeden ana dala girmez.
Playwright testleri yavaş olduğu için ayrı ve opsiyonel bir iş olarak yazıldı.
**Dürüst durum:** Dosya yazıldı ve YAML'ı doğrulandı; ama GitHub'da çalıştırılamadı.

### 8.3 Nginx ve üretim örneği

**NE?** Nginx, internetten gelen isteği karşılayıp doğru programa ileten bir "kapı görevlisi"dir (ters vekil).
`deploy/nginx/default.conf` ve `docker-compose.prod.yml`: dışarıya sadece nginx açılır; veritabanı, backend ve web içeride gizli kalır.
SSL (https) için Let's Encrypt örneği yorum satırı olarak durur. Nginx arkasında `TRUST_PROXY=1` verilir; yoksa backend herkesi tek kişi sanar ve hız sınırı herkesi engelleyebilir.
**Dürüst durum:** `nginx -t` ve yerel bir nginx ile vekil denemesi yapıldı; Docker olmadığı için compose dosyası çalıştırılamadı.

### 8.4 Wireframe

**NE?** Ekranların sade taslak çizimleri: giriş, panel, ürün listesi, transfer talebi, transfer onayı, silinenler. Kullanıcı akışı diyagramı da var.
**Nerede?** `docs/WIREFRAME.md` ve `docs/wireframes/*.svg`.

### 8.5 Sentry (hata izleme)

**NE?** Uygulamada beklenmedik bir hata olunca bunu bir panelde toplayan hizmet.
**Nasıl?** `SENTRY_DSN` ortam değişkeni verilirse açılır; verilmezse tamamen kapalıdır (hiçbir şey yüklenmez, hiçbir veri gitmez).
Backend'de sadece 5xx (sunucu) hataları gönderilir. Açma adımları kök README'de.
**Dürüst durum:** Gerçek bir Sentry hesabıyla denenmedi; kapalı ve sahte DSN'li açılış denendi.

### 8.6 Deploy rehberi

**NE?** `docs/DEPLOY_REHBERI.md`: çok basit anlatımla (her adımda NE ve NEDEN) backend'i VPS/Render'a Docker ile kurma, Nginx + Let's Encrypt SSL, yönetilen PostgreSQL seçenekleri ve `DATABASE_URL` değiştirme, düzenli yedek (`pg_dump` + cron), web'i Vercel'e GitHub ile otomatik yayınlama, üretim `.env` kontrol listesi ve yayın sonrası duman testi listesi.
**NEDEN?** Yol haritasının 7. başlığı yayına almayı da kapsıyor; hesap açamadığımız için fiilen yayınlanamayan kısımları, ileride kendi hesabınla adım adım uygulayabilmen için yazdık.
**Dürüst durum:** Hiçbir gerçek hesap/anahtar yoktur (yer tutucular); adımlar canlıda **denenmedi**.

---

# Video akışı — yol haritasının 7 başlığı sırasıyla (~12-15 dakika)

Hocanın sırası: **1 Discovery → 2 PRD → 3 Veritabanı/Mimari → 4 Backend → 5 Client → 6 Entegrasyon → 7 Deploy.**
Videoda **bu sırayla** ilerle. Her başlıkta önce **GÖSTER** kısmını yap, sonra **SÖYLE** kısmını oku.

**Hazırlık (kayıttan önce):**
- Backend çalışıyor: `http://localhost:3000/api` açılıyor.
- Web çalışıyor: `http://localhost:3100` açılıyor. `npm run seed` yapılmış.
- VS Code'da proje klasörü açık. Tarayıcıda boş sekme hazır.
- Kayıt: kamera sağ altta, en başta öğrenci numaranı göster.

---

### 1) Discovery (1-2 dk) — Sorun ne?
**GÖSTER**
- `docs/ADIM_ADIM_ANLATIM.md` dosyasını aç, "0. Proje ne işe yarıyor?" kısmını kaydır.
- Web uygulamasında dört rolün menüsünü sırayla göster (Admin, Depo, Şube, Satın Alma). Bunun için çıkış yap, başka hesapla gir.

**SÖYLE**
- "Şirketlerde stok Excel'de tutuluyor, transfer sözlü isteniyor, sayım hata yapıyor."
- "Dört kullanıcı tipi var: Depo Personeli, Satın Alma, Şube Yöneticisi, Admin. Herkesin işi farklı."
- "Rakip olarak hazır stok programları var ama küçük işletme için pahalı ve karmaşık. Bu proje basit ve role göre sade."
- "Fizibilite: ücretsiz araçlarla (NestJS, PostgreSQL, Next.js) yapılabiliyor."

### 2) PRD (2 dk) — MVP, roller, ekran taslakları
**GÖSTER**
- `README.md` içindeki **rol tablosunu** göster.
- `docs/wireframes` klasörünü aç. 6 SVG dosyasını tarayıcıda sırayla aç: `01-giris` → `02-dashboard` → `03-urun-listesi` → `04-transfer-talebi` → `05-transfer-onay` → `06-admin-silinenler`.
- İstersen Figma dosyasını da aç: https://www.figma.com/design/1I5FpjT66dADj5BeeuyACu
- `docs/WIREFRAME.md` dosyasını kısaca kaydır.

**SÖYLE**
- "MVP yani ilk sürüm: ürün, depo, stok hareketi, transfer, satın alma ve sayım."
- "Rol tablosu: kim neyi yapabilir. Silinen veriyi kalıcı silmek sadece Admin."
- "Önce ekranları kâğıt taslak gibi çizdim, sonra kodladım. Bunlar wireframe. Figma'ya da aktardım."
- "Teknoloji: backend NestJS, veritabanı PostgreSQL, ekran Next.js."

### 3) Veritabanı ve Mimari (2-3 dk) — ERD, katmanlar
**GÖSTER**
- `docs/erd.dbml` içeriğini kopyala, dbdiagram.io'ya yapıştır, çizimi göster.
- VS Code'da `backend/src` klasörlerini aç-kapat (içine girip kod okuma): products, warehouses, transfers...
- Bir özellik klasöründe `controller`, `service`, `repository`, `dto` dosya **adlarını** göster.
- `web/src/features/products` klasörünü aç: components, hooks, services, types.

**SÖYLE**
- "Bir kategori çok ürün içerir; bir ürün birçok depoda stokta olabilir. Çizgiler bu ilişkiler."
- "Kodu özelliğe göre klasörledim: ürünler kendi klasöründe, transferler kendi klasöründe."
- "Her klasörde dört parça var: Controller kapı, Service kurallar, Repository veritabanı, DTO gelen verinin şekli."
- "Ekran tarafı da özelliğe göre klasörlü: `features` klasöründe her modülün kendi components, hooks, services, types klasörü var."
- "Bu projede dosya yükleme yok, o yüzden S3 kullanmadım."

### 4) Backend (3 dk) — Swagger, JWT, roller, testler
**GÖSTER**
- Tarayıcıda `http://localhost:3000/api` aç. `POST /auth/login` ile `admin@depo.com / Admin123!` gir → dönen `access_token`'ı kopyala → sağ üst **Authorize**'a yapıştır.
- `GET /products` dene → liste gelir. Token'sız dene → `401`.
- `depo@depo.com / Depo123!` ile giriş yap, `GET /products/deleted` dene → `403`.
- Hata cevabını göster: `{ error, code }`.
- Terminalde: `cd backend`, `npm test` (yeşil sonucu bekle, 33 test).

**SÖYLE**
- "Giriş yapınca JWT adı verilen dijital bilet alıyorum. Bilet yoksa 401."
- "Bilet var ama rol yetmiyorsa 403."
- "Bütün hatalar aynı biçimde: error ve code."
- "Stok sadece hareketle değişiyor, işlem ya tamamen olur ya hiç olmaz."
- "Silme iki türlü: soft işaretler, hard kalıcı siler ve sadece Admin."
- "Kodda ham SQL yok; bütün veritabanı işleri ORM (Prisma) ile yapılıyor."
- "33 test çalıştı ve geçti."

### 5) Client (3-4 dk) — Arayüz, Admin paneli, rol bazlı ekran
**GÖSTER**
- `http://localhost:3100` → Admin ile giriş. Menüyü göster.
- **Panel:** özet kartlar (ürün, depo, düşük stok, bekleyen iş).
- **Admin Paneli → İstatistikler** ve **Kullanıcılar** (yeni kullanıcı oluştur, rolünü değiştir).
- **Ürünler** listesinde sağ üstteki **Tablo / Kart** düğmesine bas: görünüm değişir. Dar ekranda kendiliğinden kart olur.
- Tarayıcı penceresini daralt, taşma olmadığını göster.
- Çıkış yap, `depo@depo.com / Depo123!` ile gir: menüde **Admin Paneli yok**, Tedarikçiler yok.
- **Stok Hareketleri → + Giriş**: stok artar. Fazla çıkışta "Yetersiz stok" hatası.
- **Transferler → + Transfer talebi** aç (Bekliyor). Depo Personeli'nde "Onayla" düğmesi **yok**.
- Çıkış yap, `sube@depo.com / Sube123!` ile gir: talebi **Onayla** → **Stok Durumu**'nda stokun taştığını göster.
- (İstersen) `satinalma@depo.com / Satin123!`: **Satın Alma → + Yeni talep**; onay düğmesi yok.
- **Soft / Hard delete:** Admin ile **Kategoriler**'de bir kaydı **Sil** → listeden kaybolur. **Admin Paneli → Silinenler** → **Geri al**. Tekrar sil → **Kalıcı sil** → "geri alınamaz" uyarısı → kayıt gider. Şube Yöneticisi "Silinenler"i göremez.

**SÖYLE**
- "Menüde herkes sadece kendi yetkisinin olduğu sayfayı görür."
- "Geniş ekranda tablo, dar ekranda kart görünüyor. İstersem Tablo / Kart düğmesiyle kendim değiştiriyorum."
- "Pencereyi küçültünce düzen bozulmuyor."
- "Veri çekmek için React Query kullandım; liste önbellekte tutulduğu için hızlı."
- "Soft delete: veri silinmedi, işaretlendi. Hard delete: kalıcı silme, sadece Admin."

### 6) Entegrasyon (2 dk) — Hız sınırı, CORS, uçtan uca test
**GÖSTER**
- Swagger'da `POST /auth/login`'i yanlış şifreyle arka arkaya çalıştır → `429`.
- Terminalde: `cd web`, `npm run test:e2e` (tarayıcı kendi kendine açılıp tıklar, 12 test).
- Terminalde: `cd backend`, `npm run test:e2e` (arka uç uçtan uca testi).

**SÖYLE**
- "Hız sınırı: kısa sürede çok deneme yapılırsa sistem 429 der. Şifre denemeye karşı koruma."
- "CORS: sadece benim web adresimin API'yi çağırmasına izin veriyor."
- "Token tarayıcıda değil httpOnly cookie'de; web sunucusu araya girip (proxy) backend'e iletiyor."
- "Bu test robotu giriş yapıp tıklıyor ve sonuçları kontrol ediyor."

### 7) Deploy (1-2 dk) — Docker, Nginx, CI, rehber
**GÖSTER** (sadece dosya adı ve içeriğe göz at, kod okuma)
- GitHub'da aç: `docker-compose.prod.yml`, `deploy/nginx/default.conf`, `.github/workflows/ci.yml`, `docs/DEPLOY_REHBERI.md`.
- GitHub'da **Actions** sekmesini göster.
- `backend/src/shared/sentry.ts` dosya adını göster.

**SÖYLE**
- "Yayın için dosyalar hazır: Docker, Nginx ve otomatik test (CI)."
- "Gerçek sunucuya yayın yapmadım. Docker imajını da bilgisayarımda build etmedim, çünkü Docker Desktop kurulamadı."
- "Sentry hata takip aracı; ayar anahtarı yoksa kapalı duruyor."
- "DEPLOY_REHBERI.md adım adım yayınlamayı anlatıyor."

---

### Kapanış cümlesi
"Rol kontrolü hem ekranda hem asıl olarak backend'de var; stok sadece hareketle değişiyor ve işlemler transaction içinde yapıldığı için tutarsızlık oluşmuyor. Yayına alma dosyaları hazır ama canlıya çıkmadım."
