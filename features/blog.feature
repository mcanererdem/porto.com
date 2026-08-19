# language: tr
@blog
Özellik: Blog içerikleri
  Ziyaretçi olarak blog sayfasında yazılar arasında gezinebilmeli
  ve bir yazının detayını açabilmeliyim.

  Senaryo: Blog listeleme sayfası yazıları gösterir
    Diyelim ki kullanıcı Blog sayfasındadır
    O zaman en az bir blog yazısı bağlantısı listelenir

  @smoke
  Senaryo: Bir blog yazısına tıklandığında detay sayfası açılır
    Diyelim ki kullanıcı Blog sayfasındadır
    Eğer kullanıcı listedeki ilk blog yazısına tıklar
    O zaman blog yazısının detay sayfası açılır
    Ve sayfada bir ana başlık (h1) görünür
