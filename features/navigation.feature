# language: tr
@navigasyon
Özellik: Site navigasyonu
  Ziyaretçi olarak, üst menü ve mega menüler üzerinden
  doğru sayfalara ulaşabilmeliyim.

  Arka Plan:
    Diyelim ki kullanıcı Porto Yazılım ana sayfasındadır

  Senaryo: Üst menüdeki doğrudan linkler doğru sayfalara gider
    Eğer kullanıcı üst menüde "Modüller" linkine tıklar
    O zaman adres "/mikro-erp-modulleri/" ile biter

  @smoke
  Senaryo: Header'daki "Demo Talep Et" butonu Demo Talep sayfasına gider
    Eğer kullanıcı header'daki "Demo Talep Et" butonuna tıklar
    O zaman adres "/demo-talep/" ile biter
    Ve "Demo Talep Formu" başlığı görünür

  Senaryo: "Teklif Al" butonu da Demo Talep sayfasına gider
    Eğer kullanıcı header'daki "Teklif Al" butonuna tıklar
    O zaman adres "/demo-talep/" ile biter

  Senaryo: Ürünler mega menüsü tüm ürün gruplarını listeler
    Eğer kullanıcı üst menüde "Ürünler" menüsünü açar
    O zaman "Mikro Yazılım Ürünleri" başlıklı grup görünür
    Ve "Çözümler" başlıklı grup görünür
    Ve "Diğer Çözümler" başlıklı grup görünür

  Senaryo: Sektörel Çözümler mega menüsü sektörleri listeler
    Eğer kullanıcı üst menüde "Sektörel Çözümler" menüsünü açar
    O zaman "İnşaat ve Mühendislik" linki görünür
    Ve "Lojistik ve Depolama" linki görünür

  Senaryo şablonu: Kurumsal alt menüsündeki bağlantılar doğru sayfaya götürür
    Eğer kullanıcı üst menüde "Kurumsal" menüsünü açar
    Ve kullanıcı alt menüdeki "<link>" bağlantısına tıklar
    O zaman adres "<yol>" ile biter

    Örnekler:
      | link         | yol                     |
      | Hakkımızda   | /kurumsal/              |
      | Referanslar  | /referanslar/           |
      | SSS          | /sikca-sorulan-sorular/ |
      | İletişim     | /iletisim/              |
