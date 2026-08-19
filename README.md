# porto.com.tr E2E Test Otomasyonu

[porto.com.tr](https://porto.com.tr) için Playwright tabanlı, Gherkin (BDD) ile yazılmış
uçtan uca test otomasyon projesi.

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

> **Not:** Bu proje bu ortamda **Node.js kurulu olmadığı için `npm install` ile
> doğrulanamadı** (derleme/lint/test çalıştırılamadı). Aşağıdaki adımları Node.js 20+
> kurulu bir makinede çalıştırın ve ilk kurulumda `npm run typecheck` ile `npm run lint`
> komutlarını mutlaka bir kez çalıştırıp olası tip/derleme hatalarını giderin.

```bash
npm install
cp .env.example .env
```

`postinstall` betiği Chromium'u otomatik indirir. Firefox/WebKit ile de çalıştırmak
isterseniz: `npx playwright install firefox webkit`.

## Çalıştırma

```bash
npm test                 # bddgen + tum testler (chromium)
npm run test:headed      # tarayici acik, gorerek calistir
npm run test:ui          # Playwright UI mode (adim adim debug)
npm run test:smoke       # sadece @smoke etiketli senaryolar
npm run test:nav         # sadece @navigasyon
npm run test:forms       # sadece @form
npm run test:blog        # sadece @blog
npm run report           # son HTML raporunu ac
```

`npm test` her calistirmada once `bddgen` calisir (`pretest` hook'u) ve
`.feature` dosyalarini `.features-gen/` altina derler; bu klasor git'e
commitlenmez.

## Proje yapısı

```
features/                Gherkin senaryolari (# language: tr)
  navigation.feature      Ust menu / mega menu navigasyonu
  demo-talep-form.feature Demo Talep formu (KVKK checkbox var, reCAPTCHA yok)
  iletisim-form.feature   Iletisim formu (KVKK checkbox yok, reCAPTCHA var)
  blog.feature            Blog listeleme + yazi detayina gecis
src/
  pages/                  Sayfa Nesnesi Deseni (POM)
    BasePage.ts
    HeaderComponent.ts     Ust menu / mega menu / CTA butonlari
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

### Header'da çoklu (duplike) menü DOM'u

Elementor bu sitede masaüstü/tablet/mobil breakpoint'leri için aynı menüyü
DOM'da birden fazla kez basıyor. `HeaderComponent` bu yüzden `:visible`
filtresi + `.first()` kullanıyor; kalan riskler dosyanın başındaki yorumda
belgelenmiştir. Testler flaky gözlenirse gerçek prod markup'ı incelenip
daha spesifik bir selector'a geçilmesi önerilir.

### Kapsam

Bu ilk sürüm; **navigasyon/mega menüler**, **lead formları** (Demo Talep +
İletişim) ve **blog listeleme/detay** akışlarını kapsar (proje başında birlikte
netleştirdiğimiz öncelikler). Responsive/cross-browser doğrulama, footer
bülten formu ve blog arama/filtreleme gibi alanlar bilinçli olarak kapsam dışı
bırakıldı; `playwright.config.ts` içindeki `firefox`/`webkit` projeleri hazır
durumda. `npm test` varsayılan olarak sadece `chromium` üzerinde çalışır
(`postinstall` sadece chromium'u indirdiği için). Cross-browser doğrulamak
isterseniz önce `npx playwright install firefox webkit`, sonra
`npm run test:cross-browser` çalıştırın.

## CI

`.github/workflows/playwright.yml`, `main`'e her push/PR'da ve iş günleri
06:00 UTC'de (TR 09:00) chromium üzerinde smoke+tüm senaryoları çalıştırır,
HTML raporunu artifact olarak yükler.
