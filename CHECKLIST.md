# Yayın Öncesi Kontrol Listesi

## 1 — Faaliyet kapsamı (rapor adım 1)
- [ ] Sunulan hizmetler kesinleştirildi; sunulmayanlar siteden çıkarıldı
- [ ] Kurtarma & Acil Müdahale sayfası **yalnızca gerçek yetkinlik varsa** duruyor
- [ ] Broker mi, operatör mü, taşıyan mı — her sayfada rol açıkça belirtiliyor
- [ ] Sahip olunmayan filo veya olmayan rakam ima edilmiyor

## 2 — Şirket bilgileri
- [ ] `src/content/site.ts` içindeki tüm `TODO` alanları dolduruldu
- [ ] 7/24 numara gerçekten 7/24 yanıtlanıyor
- [ ] WhatsApp numarası doğrulandı
- [ ] Adres ve posta kodu doğrulandı
- [ ] Kullanılmayan sosyal medya alanları boş bırakıldı (boşsa gösterilmiyor)

## 3 — İçerik
- [ ] Türkçe metinler şirket tarafından okundu ve onaylandı
- [ ] İngilizce metinler denizcilik terminolojisi açısından kontrol edildi
- [ ] TR ve EN sayfalar aynı bilgi mimarisine sahip
- [ ] Hiçbir sayfada iki dil karışmıyor
- [ ] `grep -rn "TODO:" src/` çıktısı temiz

## 4 — Görseller
> Şu an Wikimedia Commons kaynaklı **geçici** görseller kullanılıyor.
> Tam liste: `/tr/gorsel-kaynaklari`

- [ ] Gerçek operasyon fotoğrafları çekildi/toplandı
- [ ] `public/images/` altındaki dosyalar şirket arşiviyle değiştirildi
- [ ] `src/content/images.ts` içinde `width`/`height`/`alt` güncellendi
- [ ] Değiştirilen görsellerin `credit` alanı silindi (atıf satırı kalkar)
- [ ] Kalan CC BY / CC BY-SA görseller için atıf sayfası doğrulandı
- [ ] Tüm görseller şirketin kendi arşiviyse `/gorsel-kaynaklari` sayfası ve
      footer bağlantısı kaldırıldı (`routes.ts` + `Footer.tsx`)

## 5 — Formlar
- [ ] `REQUEST_INBOX_EMAIL` doğru kutuya işaret ediyor
- [ ] `RESEND_API_KEY` tanımlandı ve gönderim test edildi
- [ ] Gönderen alan adı (`RESEND_FROM_EMAIL`) için SPF/DKIM kaydı yapıldı
- [ ] Test talebi gönderildi ve e-posta ulaştı
- [ ] Dosya eki testi yapıldı

## 6 — Teknik SEO
- [ ] `NEXT_PUBLIC_SITE_URL` canlı alan adı olarak ayarlandı
- [ ] `sitemap.xml` Google Search Console'a gönderildi
- [ ] `robots.txt` doğrulandı
- [ ] JSON-LD, Rich Results Test ile kontrol edildi
- [ ] hreflang etiketleri karşılıklı doğrulandı

## 7 — Kalite kontrol (rapor adım 7)
- [ ] Mobil kullanım (360 / 390 / 768 px)
- [ ] Form akışları ve doğrulama mesajları her iki dilde
- [ ] Lighthouse: performans, erişilebilirlik, SEO
- [ ] Klavye ile tam gezinme
- [ ] Tüm bağlantılar çalışıyor (404 yok)

## 8 — Yayın sonrası (rapor adım 8)
- [ ] Analytics kuruldu
- [ ] Operasyon vakaları eklenmeye başlandı (`/operasyonlar`)
- [ ] Bilgi Merkezi ilk yazıları yayınlandı
- [ ] Bölgesel landing page'ler — **yalnızca gerçek operasyon kapsamı varsa**
