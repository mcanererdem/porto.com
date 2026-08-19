# porto.com.tr E2E Test Otomasyonu

[porto.com.tr](https://porto.com.tr) için Playwright tabanlı, Gherkin (BDD) ile yazılmış
uçtan uca test otomasyon projesi.

**Durum:** 17/17 senaryo `chromium`'da gerçek siteye karşı doğrulandı (`npm test`),
`typecheck`/`lint` temiz. Node.js 20+ ve `npm install` sonrası kurulum tamamen
çalışır durumda.

## Teknoloji seçimleri ve neden

- **Playwright + TypeScript**: Otomatik bekleme, güçlü izolasyon, trace/video/screenshot
  desteği ve paralel çalıştırma için.
- **playwright-bdd** (Cucumber-js veya Gauge yerine): `.feature` dosyalarından native
  Playwright test dosyaları üretir. Böylece Cucumber'ın Playwright runner'ından bağımsız
  çalışmasının getirdiği kayıpları (paralellik, retry, trace viewer, HTML/Allure raporlama)
  yaşamadan Gherkin'in okunabilirliğini koruyoruz. Gauge ise ayrı bir markdown-tabanlı spec
  formatı getirdiği ve JS/Playwright ekosistemi çok daha küçük olduğu için tercih edilmedi.
- **Sayfa Nesnesi Deseni (POM)**: `src/pages/` altında, her sayfa/bileşen kendi
  locator'larını ve davranışlarını kapsar; adım tanımları (`src/steps/`) sadece
  Gherkin metnini POM çağrılarına bağlar.

## Kurulum

```bash
npm install
cp .env.example .env
```

`postinstall` betiği Chromium'u otomatik indirir. Firefox/WebKit ile de çalıştırmak
isterseniz: `npx playwright install firefox webkit`.

## Çalıştırma

```bash
npm test                    # bddgen + tum testler (chromium)
npm run test:headed         # tarayici acik, gorerek calistir
npm run test:ui             # Playwright UI mode (adim adim debug)
npm run test:smoke          # sadece @smoke etiketli senaryolar
npm run test:nav            # sadece @navigasyon
npm run test:forms          # sadece @form
npm run test:blog           # sadece @blog
npm run test:cross-browser  # chromium + firefox + webkit (once "playwright install firefox webkit")
npm run report              # son HTML raporunu ac
npm run typecheck           # tsc --noEmit
npm run lint                # eslint
```

`npm test` her calistirmada once `bddgen` calisir (`pretest` hook'u) ve
`.feature` dosyalarini `.features-gen/` altina derler; bu klasor git'e
commitlenmez.

## Proje yapısı

```
features/                Gherkin senaryolari (# language: tr)
  navigation.feature      Ust menu direkt linkler / CTA / footer navigasyonu
  demo-talep-form.feature Demo Talep formu (KVKK checkbox var, reCAPTCHA yok)
  iletisim-form.feature   Iletisim formu (KVKK checkbox yok, reCAPTCHA var)
  blog.feature            Blog listeleme + yazi detayina gecis
src/
  pages/                  Sayfa Nesnesi Deseni (POM)
    BasePage.ts
    HeaderComponent.ts     Ust menudeki direkt linkler + CTA butonlari
    FooterComponent.ts     Footer linkleri
    LeadFormPage.ts        Demo Talep + Iletisim formlarinin ortak davranisi
    DemoTalepPage.ts / IletisimPage.ts / HomePage.ts / BlogPage.ts
  steps/                  Gherkin adim tanimlari (playwright-bdd createBdd)
  fixtures/               Playwright fixture'lari (POM enjeksiyonu + paylasilan state)
  data/                   Test verisi ureticileri
  support/                Yardimcilar (ag/istek mock'lama)
.github/workflows/        GitHub Actions CI (push/PR + gunluk zamanlanmis kosum)
```

## Önemli tasarım kararları

### Formlar gerçekten gönderilmiyor

`Demo Talep` ve `İletişim` formlarının "başarılı gönderim" senaryoları, isteği
`page.route()` ile yakalayıp sahte bir başarı yanıtı döndürüyor
(`src/support/network-mocks.ts`). Bunun iki nedeni var:

1. **İletişim formunda gerçek bir reCAPTCHA var.** Güvenlik kurallarımız gereği
   bot-koruması/CAPTCHA'yı aşmaya çalışmıyoruz; bu yüzden gerçek bir sunucu-onaylı
   gönderim zaten otomasyonla güvenilir şekilde yapılamaz.
2. **Her CI koşumunda Porto Yazılım'ın gerçek CRM/lead sistemine sahte kayıt
   düşürmemek** — bu, satış ekibine gerçek olmayan talepler gitmesine yol açar.

Bu yaklaşım, formun doğru endpoint'e (`admin-ajax.php`) doğru alan verileriyle
istek attığını doğrular; sunucunun gerçek başarı sonrası DOM davranışını
(mesaj/redirect) doğrulamaz. Ekip isterse bunu bir kerelik kontrollü/staging
koşumuyla gözlemleyip genişletebilir (bkz. `network-mocks.ts` içindeki not).

**Doğrulanmış bir fark:** Demo Talep formu, zorunlu/geçersiz alanlarla submit
edildiğinde tarayıcının native HTML5 doğrulaması AJAX isteğinin çıkmasını
tamamen engelliyor. İletişim formu ise aynı durumda **isteği yine de gönderiyor**
(muhtemelen sunucu tarafı doğrulamaya güveniyor). Bu yüzden "form gönderilmez"
adımı ağ isteğine değil, alanın hâlâ `:invalid` işaretli olmasına bakıyor —
bu, her iki formda da tutarlı, gerçekten doğrulanmış tek sinyal
(bkz. `lead-form.steps.ts` içindeki not).

### Bulunan bir site sorunu: masaüstü mega menüler açılmıyor

Canlı sitede hem `hover` hem `click` ile doğrulandı: **"Ürünler", "Sektörel
Çözümler" ve "Kurumsal" üst menü öğelerinin masaüstünde bir açılır alt menüsü
YOK** (2026-08-19 itibarıyla). DOM'da bu öğeler için zengin alt menü içeriği
(Mikro Run, Mikro Jump, sektörler, Hakkımızda/Referanslar/SSS vb.) gerçekten
mevcut, ama bu içerik render edilen/gerçek menüde değil, kullanıcıya hiçbir
zaman gösterilmeyen sıfır boyutlu ayrı bir DOM kopyasında duruyor — muhtemelen
bir prod regresyonu. Bu yüzden `navigation.feature` bu dropdown'ları test
etmiyor (bkz. dosyanın başındaki not); "Kurumsal" ailesindeki sayfalara
gerçekten çalışan **footer linkleri** üzerinden ulaşılabildiği doğrulanıyor.
Bunu Porto Yazılım'ın geliştirme ekibine bildirmenizi öneririz — düzeltilirse
header tabanlı kapsam kolayca geri eklenebilir.

### Header/footer'da çoklu (duplike) DOM

Elementor bu sitede masaüstü/tablet/mobil breakpoint'leri için aynı
menüyü/linkleri DOM'da birden fazla kez basıyor. `HeaderComponent` ve
`FooterComponent` bu yüzden `:visible` filtresi + `.first()` kullanıyor;
kalan riskler ilgili dosyaların başındaki yorumlarda belgelenmiştir.

### Kapsam

Bu ilk sürüm; **çalışan navigasyon linkleri** (üst menü direkt linkler, CTA
butonları, footer linkleri), **lead formları** (Demo Talep + İletişim) ve
**blog listeleme/detay** akışlarını kapsar. Header mega menüleri yukarıdaki
site sorunu nedeniyle kapsam dışı; responsive/cross-browser doğrulama, footer
bülten formu ve blog arama/filtreleme de bilinçli olarak kapsam dışı
bırakıldı. `playwright.config.ts` içindeki `firefox`/`webkit` projeleri hazır
durumda. `npm test` varsayılan olarak sadece `chromium` üzerinde çalışır
(`postinstall` sadece chromium'u indirdiği için); cross-browser doğrulamak
isterseniz önce `npx playwright install firefox webkit`, sonra
`npm run test:cross-browser` çalıştırın.

## CI

`.github/workflows/playwright.yml`, `main`'e her push/PR'da ve iş günleri
06:00 UTC'de (TR 09:00) chromium üzerinde smoke+tüm senaryoları çalıştırır,
HTML raporunu artifact olarak yükler.
