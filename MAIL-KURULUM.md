# Microsoft 365 — Kurulum Rehberi
## umasmaritime.com

> **Karar (18.08.2026):** Microsoft 365 **İş Temel**, 4 kullanıcı, **aylık ödeme**.
> Kişi başı $7,00/ay (Teams dahil) veya $5,40/ay (Teams'siz).
> Masaüstü Office gerektiği netleşen kişi sonradan **İş Standart**'a ($14,00) yükseltilir —
> "İş Temel + Uygulamalar" kombinasyonu ($17) gereksizdir, sade Standart daha ucuzdur.
>
> Copilot'lu paketler ($20,30–$23,50) alınmayacak. Copilot istenirse sonradan eklenir.
>
> **Satın alma:** https://www.microsoft.com/tr-tr/microsoft-365/business/microsoft-365-business-basic

Sıra önemlidir. Alan adı doğrulanmadan kutu açılmaz, DNS oturmadan mail akmaz.

---

## 0 — Başlamadan önce

| Gerekli | Not |
|---|---|
| `umasmaritime.com` alan adına sahiplik | Kayıt firmasının DNS paneline giriş yetkisi şart |
| Bir kredi kartı | M365 aboneliği için |
| Mevcut mail varsa listesi | Taşınacaksa (bkz. Adım 9) |

**Lisans ihtiyacı: 4 adet İş Temel.** Paylaşımlı kutular (`info@`, `chartering@`,
`operations@`, `accounting@`) **lisans gerektirmez** — Exchange Online'ın standart özelliğidir,
her biri 50 GB'a kadar ücretsizdir. Miktar alanına **4** yazılacak, 8 değil.

---

## 1 — Aboneliği al

1. `microsoft.com/tr-tr/microsoft-365/business/microsoft-365-business-basic` → **Hemen satın alın**
2. Kullanıcı sayısı: **4** · Ödeme: **aylık taahhüt** (koltuk azaltma esnekliği için)
3. "Zaten sahip olduğum bir alan adını kullanmak istiyorum" → `umasmaritime.com`
4. İlk hesabı `ferhat.catar@umasmaritime.com` olarak oluştur (bu hesap Genel Yönetici olur)

> Microsoft iş ortağından (reseller) almak genellikle daha ucuzdur ve kurulum desteği
> dahil gelir. Doğrudan almadan önce bir teklif alın.

---

## 2 — Alan adını doğrula

Kurulum sihirbazı bir **TXT** kaydı verir:

```
Tip: TXT   Ad: @   Değer: MS=msXXXXXXXX   TTL: 3600
```

Bu kaydı alan adınızın DNS panelinde oluşturun, sihirbazda **Doğrula**'ya basın.
Yayılma genelde 5–15 dakika sürer.

---

## 3 — DNS kayıtlarını gir

`<tenant>` = kurulumda aldığınız `umasmaritime.onmicrosoft.com` adının ilk kısmı.

### Zorunlu

| Tip | Ad / Host | Değer | Öncelik |
|---|---|---|---|
| MX | `@` | `umasmaritime-com.mail.protection.outlook.com` | 0 |
| CNAME | `autodiscover` | `autodiscover.outlook.com` | — |
| TXT | `@` | `v=spf1 include:spf.protection.outlook.com -all` | — |

> **Eski MX kayıtlarını silin.** İki MX kaydı aynı anda durursa mail rastgele bölünür.

### DKIM — imzalama

| Tip | Ad / Host | Değer |
|---|---|---|
| CNAME | `selector1._domainkey` | `selector1-umasmaritime-com._domainkey.<tenant>.onmicrosoft.com` |
| CNAME | `selector2._domainkey` | `selector2-umasmaritime-com._domainkey.<tenant>.onmicrosoft.com` |

Kayıtları girdikten sonra: **security.microsoft.com** → Policies → Email authentication
→ DKIM → `umasmaritime.com` → **Enable**.

### DMARC — sahtecilik koruması

| Tip | Ad / Host | Değer |
|---|---|---|
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:dmarc@umasmaritime.com; fo=1` |

**Önemli:** `p=none` ile başlayın. 2–3 hafta raporları izleyin, meşru gönderen
kalmadığından emin olun, sonra `p=quarantine`, ardından `p=reject` yapın.
Doğrudan `reject`'e geçmek kendi maillerinizi kestirir.

### Teams / Skype kullanacaksanız

| Tip | Ad / Host | Değer | Öncelik |
|---|---|---|---|
| CNAME | `sip` | `sipdir.online.lync.com` | — |
| CNAME | `lyncdiscover` | `webdir.online.lync.com` | — |
| SRV | `_sip._tls` | `sipdir.online.lync.com:443` | 100 / 1 |
| SRV | `_sipfederationtls._tcp` | `sipfed.online.lync.com:5061` | 100 / 1 |

---

## 4 — Kullanıcıları aç

**admin.microsoft.com** → Kullanıcılar → Etkin kullanıcılar → Kullanıcı ekle

| Ad Soyad | Kullanıcı adı | Lisans |
|---|---|---|
| Ferhat Catar | `ferhat.catar@umasmaritime.com` | Business Standard |
| Ufuk Ozgen | `ufuk.ozgen@umasmaritime.com` | Business Standard |
| Zeki Daglioglu | `zeki.daglioglu@umasmaritime.com` | Business Standard |
| Sinan Altuntas | `sinan.altuntas@umasmaritime.com` | Business Standard |

> Türkçe karakter kullanmama kararınız doğru. Uluslararası karşı taraflar `ç`, `ğ`, `ş`
> içeren adresleri yazamaz veya mail sunucuları reddeder.

**Görünen ad** alanına Türkçe karakter yazabilirsiniz — `Zeki Dağlıoğlu` görünür,
adres `zeki.daglioglu@` kalır. İkisi ayrıdır.

---

## 5 — Paylaşımlı kutuları aç

**admin.microsoft.com** → Ekip ve gruplar → Paylaşılan posta kutuları → Ekle

| Kutu | Üyeler | Amaç |
|---|---|---|
| `info@umasmaritime.com` | 4 kişi | Genel — siteden gelen genel talepler |
| `chartering@umasmaritime.com` | Chartering ile ilgilenenler | Yük/tonaj talepleri, teklif zincirleri |
| `operations@umasmaritime.com` | Operasyonla ilgilenenler | Yükleme/tahliye, acente, evrak, acil talepler |
| `accounting@umasmaritime.com` | Muhasebe + yönetim | Fatura, navlun, demuraj |

Her kutu için: **Üyeleri düzenle** → kişileri ekle → **"Farklı gönder" (Send As) iznini aç**.

Bu izin açıldığında cevap `chartering@umasmaritime.com` adından çıkar, kişinin
kendi adresinden değil. Karşı taraf tek bir muhatap görür; içeride kimin cevapladığı
gönderilmiş öğelerde kayıtlıdır.

> Kutular Outlook'ta 24 saat içinde kendiliğinden görünür. Beklemek istemezseniz:
> Outlook → Dosya → Hesap Ayarları → Diğer posta kutusunu aç.

---

## 6 — Güvenlik (kurulum günü yapılmalı)

### 6.1 MFA — çok faktörlü doğrulama
**entra.microsoft.com** → Properties → **Security defaults: Enabled**

Ücretsizdir ve 4 hesabın tamamını kapsar. İstisna açmayın.

### 6.2 Yönlendirme kuralı alarmı
**security.microsoft.com** → Policies → Alert policy →
**"Suspicious email forwarding activity"** politikasını açın, bildirim adresi olarak
Genel Yönetici hesabını verin.

> Ödeme yönlendirme dolandırıcılığının klasik ilk adımı, ele geçirilen kutuya sessizce
> bir yönlendirme kuralı eklemektir. Bu alarm onu yakalar.

### 6.3 Dış gönderen uyarısı
**Exchange admin** → Mail flow → Rules → Yeni kural:
Gönderen kuruluş dışındaysa → konuya `[DIŞ]` ekle veya gövdeye uyarı bandı ekle.

### 6.4 Arşiv ve saklama
TTK m.82 ticari yazışmaların **10 yıl** saklanmasını zorunlu kılar.

**purview.microsoft.com** → Data lifecycle management → Retention policies →
Exchange kutuları için 10 yıllık saklama politikası.

> **Doğrulayın:** Arşiv posta kutusu (In-Place Archive) Business Standard kapsamında
> olmayabilir. Kapsam dışıysa *Exchange Online Archiving* eklentisi kullanıcı başı
> birkaç dolardır — 10 yıllık saklama için gereklidir.

---

## 7 — SharePoint: sefer bazlı evrak kütüphanesi

Yoğun evrak akışının asıl çözümü budur. **10 MB üstü hiçbir dosya ek olarak gitmez**,
SharePoint linki olarak gider.

**Site içeriği → Belge kitaplığı → `Fixtures`**

```
/Fixtures/2026/
    2026-001 Iskenderun-Ravenna Steel Coils/
        01-Recap/          Teklif zinciri, recap
        02-CP/             Charter party, rider maddeleri
        03-Loading/        Yükleme planı, manifesto, draft survey
        04-SOF/            Statement of Facts, NOR, zaman kayıtları
        05-Laytime/        Laytime hesabı, demuraj yazışması
        06-Invoices/       Navlun faturası, dekont
```

**Neden kişisel OneDrive değil:** dosya kişinin değil, işin malıdır. Biri ayrıldığında
veya izne çıktığında dosya yerinde kalır. Devir, klasör paylaşmak kadar basit olur.

Outlook'ta büyük dosya eklerken **"OneDrive olarak paylaş"** seçeneğini kullanın —
alıcı linki açar, kutu şişmez, karşı sunucu reddetmez.

---

## 8 — Web sitesi formlarını bağla

Sitedeki *Charter Talebi* ve *Deniz Destek Talebi* formlarının gönderdiği e-postalar
için ayrı bir gönderen yapılandırması gerekir.

**Neden ayrı alt alan adı:** site formları `mail.umasmaritime.com` üzerinden gönderirse,
kök alan adının SPF ve DMARC yapısı bozulmaz. Bir sorun çıkarsa kurumsal mail etkilenmez.

1. `resend.com` üzerinde ücretsiz hesap aç
2. Domain ekle: **`mail.umasmaritime.com`**
3. Resend'in verdiği DKIM CNAME + SPF TXT kayıtlarını DNS'e gir
4. Vercel ortam değişkenleri:

```
NEXT_PUBLIC_SITE_URL = https://www.umasmaritime.com
REQUEST_INBOX_EMAIL  = operations@umasmaritime.com
RESEND_API_KEY       = re_xxxxxxxxxxxx
RESEND_FROM_EMAIL    = website@mail.umasmaritime.com
```

Talepler `operations@` paylaşımlı kutusuna düşer, dört kişi de görür.
Formda girilen e-posta `Reply-To` olarak ayarlanır — kutudan doğrudan cevap
verildiğinde talep sahibine gider.

---

## 9 — Mevcut mail varsa taşıma

Halihazırda başka bir sağlayıcıda mail kullanılıyorsa **MX kaydını değiştirmeden önce**:

1. M365'te kullanıcıları aç
2. Outlook'ta eski hesabı da ekle
3. Eski kutudan yeni kutuya klasörleri sürükle-bırak ile kopyala (birkaç GB'a kadar sorunsuz)
4. Kopyalama bittikten sonra MX kaydını değiştir

> MX'i önce değiştirirseniz eski kutuya mail düşmeyi keser ve taşıma yarım kalır.
> Büyük hacim varsa IMAP geçişi (admin.microsoft.com → Kurulum → Veri geçişi) kullanın.

---

## 10 — Yazılı kural (ekibe imzalatın)

> **Banka / IBAN bilgisi değişikliği hiçbir koşulda e-posta zincirinden teyit edilmez.**
> Karşı tarafın daha önceden bilinen numarası aranır ve sözlü olarak doğrulanır.
> Mail içindeki numara aranmaz. İstisnası yoktur.

Denizcilikte ödeme yönlendirme dolandırıcılığı kayıplarının büyük kısmı tam olarak
bu maddenin yazılı olmamasından çıkar. Teknik önlem değil, disiplin meselesidir.

---

## Kontrol listesi

- [ ] Alan adı doğrulandı
- [ ] Eski MX kayıtları silindi, yeni MX girildi
- [ ] SPF, DKIM (2 CNAME + portalda etkinleştirme), DMARC `p=none` girildi
- [ ] 4 kullanıcı açıldı ve lisanslandı
- [ ] 4 paylaşımlı kutu açıldı, üyeler ve "Farklı gönder" izni verildi
- [ ] Security defaults (MFA) açıldı
- [ ] Yönlendirme kuralı alarmı kuruldu
- [ ] Dış gönderen uyarısı kuruldu
- [ ] Saklama politikası kuruldu (arşiv kapsamı doğrulandı)
- [ ] SharePoint `Fixtures` kütüphanesi ve klasör şablonu hazır
- [ ] Test maili gönderildi/alındı — `mxtoolbox.com` ile SPF/DKIM/DMARC doğrulandı
- [ ] 2–3 hafta sonra DMARC `p=quarantine` → `p=reject`
- [ ] IBAN doğrulama kuralı ekibe imzalatıldı
