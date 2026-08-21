# UMAS Maritime — Web Sitesi

**Yat hizmetleri** üzerine kurulu kurumsal site: yat transferi (delivery),
yat personeli temini ve bakım-onarım. Ege, Akdeniz ve Marmara kıyıları.

### Kapsam dışı — bilinçli olarak

Aşağıdaki hizmetler sitede **hiçbir biçimde iddia edilmez**:

| Hizmet | Sebep |
|---|---|
| Refakat (escort) | Türk karasularında pilotaj teşkilatları ve Kıyı Emniyeti yetkisinde; kabotaj gereği Türk bayraklı römorkör zorunlu |
| Acil müdahale / kurtarma | Aynı yetki alanı |
| Römorkörcülük (towage) | İlerleyen aşamada değerlendirilecek |
| Tersane işleri | Gövde onarımı, boya ve kaplama, büyük tadilat — yönlendirme yapılır |
| Kışlama / sezon açılışı | Kapsam dışına alındı |
| Acil / arıza müdahalesi | Kapsam dışına alındı |
| Denizcilik eğitimi | Sertifika kursu verilmiyor |

Bu sınırlar `src/lib/routes.ts` ve `src/content/pages/company.ts` içinde yazılıdır.
Yeni hizmet eklemeden önce yetki ve mevzuat kontrolü yapılmalıdır.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · TypeScript

---

## Çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000 → /tr yönlendirmesi
npm run build      # üretim derlemesi (37 statik sayfa)
npm start          # üretim sunucusu
npm run typecheck  # tip kontrolü
```

---

## Yayına almadan önce yapılacaklar

| # | İş | Dosya |
|---|-----|-------|
| 1 | Şirket adı, marka, adres, telefonlar, e-postalar | `src/content/site.ts` |
| 2 | 7/24 operasyon numarası ve WhatsApp | `src/content/site.ts` → `contact` |
| 3 | Gerçek operasyon fotoğrafları | `<Photo brief="…">` kullanılan yerler |
| 4 | Fiilen çalışılmayan liman/bölgelerin çıkarılması | `src/content/taxonomy.ts` → `operatingAreas` |
| 5 | Sunulmayan hizmet varsa menüden ve içerikten çıkarma | `src/lib/routes.ts` + `src/content/pages/` |
| 5b | Kurtarma (salvage) yapılmadığı `/acil-mudahale` SSS'inde yazılı — doğrulayın | `src/content/pages/emergency.ts` |
| 6 | Canlı alan adı | `.env` → `NEXT_PUBLIC_SITE_URL` |
| 7 | Form e-posta teslimi | `.env` → `RESEND_API_KEY`, `REQUEST_INBOX_EMAIL` |
| 8 | Kurumsal metinlerin şirket tarafından onayı | `src/content/pages/*.ts` |

> Kod içinde `TODO:` ile işaretli her satır bu listeye aittir.
> `grep -rn "TODO:" src/` ile tümü listelenebilir.

---

## Mimarî

### İçerik kod'dan ayrık
Tüm metinler `src/content/` altında, TR/EN çiftler halinde tutulur. Bileşenlerde
sabit metin yoktur — bir cümleyi değiştirmek için React dosyasına dokunmak gerekmez.

```
src/content/
├── site.ts          Şirket bilgileri — TEK KAYNAK
├── ui.ts            Tekrar eden arayüz metinleri
├── seo.ts           Sayfa başlıkları, açıklamalar, anahtar kelimeler
├── taxonomy.ts      Hizmetler, yükler, bölgeler, gemi tipleri
├── blocks.ts        Sayfa gövdesi blok tipleri (tip tanımı)
└── pages/           Sayfa bazlı içerik (blok dizisi olarak)
```

### Blok tabanlı sayfa motoru
İç sayfalar React değil, veri olarak yazılır. `src/components/Blocks.tsx` bu veriyi
render eder. Yeni bir sayfa eklemek için yeni bileşen yazmak gerekmez.

Blok tipleri: `prose` · `grid` · `steps` · `datalist` · `callout` · `faq` · `related`

### TR/EN URL yapısı
`src/lib/routes.ts` her sayfa için iki dilde ayrı slug tutar; hreflang eşleşmesi,
sitemap ve dil değiştirici bu tek haritadan üretilir.

```
/tr/yat-transferi     ↔  /en/yacht-delivery
/tr/yat-personeli     ↔  /en/yacht-crew
/tr/yat-bakim-onarim  ↔  /en/yacht-maintenance   (periyodik bakım, revizyon, ekspertiz, parça)
/tr/seferler          ↔  /en/passages
```

Yeni sayfa eklemek: `routes.ts`'e kayıt → `seo.ts`'e başlık/açıklama →
`content/pages/`'e içerik → `content/pages/index.ts`'e kayıt. Rota, sitemap,
menü ve hreflang otomatik oluşur.

---

## Talep formları

Rapor bölüm 10 uyarınca genel iletişim formu yerine iki iş odaklı form:

| Form | URL (TR / EN) | Alanlar |
|------|---------------|---------|
| Teklif Talebi | `/tr/teklif-talebi` · `/en/request-a-quote` | Hizmet türü, zamanlama, tekne tipi/marka/boy/yıl, konum, varış, teknik durum, talep, sigorta, dosya, iletişim |

**Teknik:** React Server Actions (`src/lib/actions.ts`). Sunucu tarafı doğrulama,
honeypot bot koruması, dosya eki (en fazla 3 / 8 MB), TR/EN hata mesajları.

**E-posta teslimi:** `RESEND_API_KEY` tanımlıysa [Resend](https://resend.com)
üzerinden HTML + düz metin e-posta gönderilir, dosyalar ek olarak iliştirilir.
Tanımlı değilse talep sunucu loguna yazılır (geliştirme modu).
Kurumsal SMTP tercih edilirse `deliver()` fonksiyonu değiştirilir.

Alan ekleme/çıkarma: `src/lib/requests.ts` — doğrulama, e-posta gövdesi ve
form arayüzü aynı tanımdan üretilir.

---

## SEO

- Sayfa bazlı `title` / `description` / `keywords` — `src/content/seo.ts`
- Canonical + karşılıklı `hreflang` (tr-TR, en, x-default)
- `sitemap.xml` — 32 URL, dil alternatifleriyle
- `robots.txt`
- JSON-LD: `Organization` (7/24 ContactPoint dahil), `WebSite`, `Service`,
  `BreadcrumbList`, `FAQPage`
- Open Graph + Twitter Card
- Tüm sayfalar statik olarak önceden üretilir (SSG)

---

## Tasarım sistemi

Rapor bölüm 13 paleti — `src/app/globals.css`:

| Renk | Hex | Kullanım |
|------|-----|----------|
| Deep Navy | `#07131F` | Koyu zeminler, teknik yüzey |
| Marine Blue | `#0B2942` | İkincil koyu bölümler |
| Steel Blue | `#18527A` | Bağlantılar, birincil CTA |
| Off White | `#F7F9FA` | Açık zemin |
| Signal | `#E4A11B` | **Yalnızca** 7/24 acil müdahale bağlamı |

Tipografi: Inter (metin) + JetBrains Mono (teknik etiketler, numaralar, IMO/DWT).
Klişe çapa/dümen ikonları ve mavi gradient kullanılmadı.

**Fotoğraf yer tutucuları:** Stok görsel yerine `<Photo brief="…">` bileşeni
kullanıldı. Her yer tutucu, oraya hangi gerçek operasyon fotoğrafının geleceğini
yazar. `grep -rn "<Photo" src/` ile fotoğraf çekim listesi çıkarılabilir.

---

## Marka

Logo dosyaları `public/brand/` altında, `src/components/Logo.tsx` üzerinden kullanılır.

| Dosya | Nerede |
|---|---|
| `mark.png` · `wordmark.png` | Açık zeminler — header |
| `mark-light.png` · `wordmark-light.png` | Koyu zeminler — footer, mobil menü |
| `lockup.png` · `lockup-light.png` | Dikey kilit — sosyal medya, evrak, imza |
| `src/app/icon.png` · `apple-icon.png` | Favicon ve mobil uygulama ikonu |

Açık varyantlar orijinalden üretildi: lacivert → kırık beyaz, çelik mavi → açık mavi.
Beyaz zemin şeffaflaştırıldı, kenar yumuşatması korundu.

> **Kaynak dosya:** Logo şu an PNG. Baskı ve büyük ölçekli kullanım için vektör (SVG/AI)
> versiyonunun tasarımcıdan alınması önerilir. Vektör geldiğinde `Logo.tsx` içinde
> `next/image` yerine doğrudan SVG kullanılabilir.

### İletişim politikası

Sitede **kişi adı ve bölüm adresi yayınlanmaz.** Görünen tek adres `info@umasmaritime.com`
ve 7/24 operasyon hattıdır. Bunun iki sebebi var: adres toplayıcı botlara karşı koruma,
ve ekip değişikliğinde sitenin güncellenme ihtiyacının ortadan kalkması.

Talep formları arka planda `operations@umasmaritime.com` kutusuna düşer —
bu adres sayfaların hiçbirinde görünmez, `site.requestInbox` içinde tutulur.

---

## Görseller

16 görsel `public/images/` altında, kayıtları `src/content/images.ts` içinde.
Kaynak PNG'ler `görseller/` klasöründe duruyor.

**Tümü yapay zeka ile üretildi (21.08.2026)** — telif atfı gerekmediği için
görsel kaynakları sayfası kaldırıldı.

### Adlandırma

| Önek | Ne için | Oran |
|---|---|---|
| `hero-*` | Sayfa başlığı arka planı, üzerine lacivert perde biner | 16:9 |
| `story-*` | Metin yanındaki dikey kare | 4:5 |
| `grid-*` | Üçlü görsel ızgarası | 4:5 |
| `band-*` | Tam genişlikte foto bandı, çok geniş kırpılır | 16:9 |
| `home-hero` | Ana sayfa tam genişlik hero | 16:9 |

### Teknik

`next/image` üzerinden AVIF/WebP dönüşümü, cihaz genişliğine göre boyutlandırma,
lazy loading ve blur önizleme. Ana sayfa hero'su `priority` ile LCP'ye öncelikli.

PNG kaynaklar (~33 MB) JPG'ye çevrilip **3,4 MB**'a indi; tarayıcıya AVIF olarak
gidiyor (1920px hero ≈ 62 KB).

### Değiştirme

1. `public/images/` altındaki dosyayı **aynı adla** değiştirin
2. `src/content/images.ts` içinde `width` / `height` / `alt` değerlerini güncelleyin

Şirketin kendi sefer fotoğrafları geldikçe tek tek değiştirilecek.

---

## Erişilebilirlik & performans

- İçeriğe atlama bağlantısı, `aria-*` nitelikleri, `role="alert"` form hataları
- Klavye ile tam gezinme, görünür odak halkası
- `prefers-reduced-motion` desteği
- Mobilde yatay taşma yok (390px'de doğrulandı)
- Güvenlik başlıkları: `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`

---

## Yayın

Vercel önerilir (Next.js 16 + Server Actions doğrudan desteklenir):

```bash
vercel
# Ortam değişkenleri: NEXT_PUBLIC_SITE_URL, REQUEST_INBOX_EMAIL,
#                     RESEND_API_KEY, RESEND_FROM_EMAIL
```
