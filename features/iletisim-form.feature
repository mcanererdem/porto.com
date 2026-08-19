# language: tr
@form @iletisim
Özellik: İletişim formu
  Ziyaretçi olarak, İletişim sayfasındaki formu doldurarak
  Porto Yazılım'a mesaj gönderebilmeliyim.

  Arka Plan:
    Diyelim ki kullanıcı İletişim sayfasındadır

  Senaryo: Zorunlu alanlar boşken form gönderilemez
    Eğer kullanıcı formu hiçbir alanı doldurmadan gönderir
    O zaman form gönderilmez
    Ve zorunlu bir alan geçersiz olarak işaretlenir

  Senaryo: Geçersiz e-posta formatı ile form gönderilemez
    Diyelim ki kullanıcı formu geçerli test verileriyle doldurur
    Ve e-posta alanına "gecersiz-eposta" değerini girer
    Eğer kullanıcı formu gönderir
    O zaman form gönderilmez
    Ve e-posta alanı geçersiz olarak işaretlenir

  Senaryo: reCAPTCHA koruması sayfada yüklenir
    O zaman sayfada reCAPTCHA betiği yüklenmiş olur

  @smoke
  Senaryo: Geçerli bilgilerle doldurulan form doğru verilerle gönderilir
    Diyelim ki kullanıcı formu geçerli test verileriyle doldurur
    Eğer kullanıcı formu gönderir
    O zaman form, doldurulan ad ve e-posta bilgileriyle sunucuya gönderilir
