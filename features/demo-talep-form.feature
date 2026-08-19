# language: tr
@form @demo-talep
Özellik: Demo Talep formu
  Potansiyel müşteri olarak, Demo Talep formunu doldurarak
  Porto Yazılım'dan demo talep edebilmeliyim.

  Arka Plan:
    Diyelim ki kullanıcı Demo Talep sayfasındadır

  Senaryo: Zorunlu alanlar boşken form gönderilemez
    Eğer kullanıcı formu hiçbir alanı doldurmadan gönderir
    O zaman form gönderilmez
    Ve zorunlu bir alan geçersiz olarak işaretlenir

  Senaryo: KVKK onay kutusu işaretlenmeden form gönderilemez
    Diyelim ki kullanıcı formu geçerli test verileriyle doldurur
    Ama KVKK onay kutusunu işaretlemez
    Eğer kullanıcı formu gönderir
    O zaman form gönderilmez

  Senaryo: Geçersiz e-posta formatı ile form gönderilemez
    Diyelim ki kullanıcı formu geçerli test verileriyle doldurur
    Ve e-posta alanına "gecersiz-eposta" değerini girer
    Ve KVKK onay kutusunu işaretler
    Eğer kullanıcı formu gönderir
    O zaman form gönderilmez
    Ve e-posta alanı geçersiz olarak işaretlenir

  @smoke
  Senaryo: Geçerli bilgilerle doldurulan form doğru verilerle gönderilir
    Diyelim ki kullanıcı formu geçerli test verileriyle doldurur
    Ve KVKK onay kutusunu işaretler
    Eğer kullanıcı formu gönderir
    O zaman form, doldurulan ad ve e-posta bilgileriyle sunucuya gönderilir
