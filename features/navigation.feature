# language: tr
#
# NOT: "Ürünler", "Sektörel Çözümler" ve "Kurumsal" üst menü öğelerinin
# masaüstünde bir açılır alt menüsü OLMASI GEREKİYOR gibi görünüyor (DOM'da
# zengin alt menü içeriği - Mikro Run, Mikro Jump, sektörler, Hakkımızda vb. -
# mevcut) ama bu içerik gerçek/render edilen menüde sıfır boyutlu, kullanıcıya
# hiçbir zaman gösterilmeyen ayrı bir DOM kopyasında duruyor. Hem hover hem
# click ile canlı sitede doğrulandı: bu üç menü öğesi masaüstünde şu an
# gerçekten AÇILMIYOR (muhtemelen bir prod bug/regresyon). Bu yüzden burada
# o davranışı test etmiyoruz; aynı hedef sayfalara gerçekten çalışan footer
# linkleri üzerinden ulaşılabildiğini doğruluyoruz.
@navigasyon
Özellik: Site navigasyonu
  Ziyaretçi olarak, üst menü ve footer üzerinden doğru sayfalara
  ulaşabilmeliyim.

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

  Senaryo şablonu: Kurumsal sayfalarına footer'dan ulaşılabilir
    Eğer kullanıcı footer'daki "<link>" bağlantısına tıklar
    O zaman adres "<yol>" ile biter

    Örnekler:
      | link                  | yol                     |
      | Hakkımızda            | /kurumsal/              |
      | Referanslar           | /referanslar/           |
      | Sıkça Sorulan Sorular | /sikca-sorulan-sorular/ |
      | İletişim              | /iletisim/              |
