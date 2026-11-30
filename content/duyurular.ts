// Duyurular: en yenisi en üstte olacak şekilde listenin başına ekleyin.
// metin alanında Markdown kullanılabilir (**kalın**, [bağlantı](/python) gibi).

export type Duyuru = { id: string; tarih: string; baslik: string; ozet: string; metin: string };

export const duyurular: Duyuru[] = [
  {
    id: "python-yayinda",
    tarih: "30 Kasım 2026",
    baslik: "Programlama Temelleri (Python) dersleri yayında!",
    ozet: "Algoritmadan döngülere kadar 15 ders, yüzlerce çalıştırılabilir örnek ve adım adım kod izleme artık sitede. Kurulum gerekmez; tarayıcından hemen başlayabilirsin.",
    metin: `Programlamaya hiç başlamamış olanlar için hazırlanan **Programlama Temelleri (Python)** dersleri yayında.

**Neler var?**
- Önce kod yazmadan **algoritma**, **akış şeması** ve **veri türleri** hazırlık dersleri
- Ardından Python ile değişkenler, operatörler, listeler, karar yapıları ve döngüler
- Her derste kolaydan zora sıralanmış, değiştirip çalıştırabileceğin örnekler
- **Adım adım çalıştır** düğmesiyle kodun satır satır nasıl çalıştığını izleme
- Kendi çözümünü otomatik kontrol eden alıştırmalar
- Kendi programlarını yazabileceğin **IDE** ve akış şemalarını çizip çalıştırabileceğin **Akış Şeması Aracı**

Hiçbir program kurmana gerek yok; her şey tarayıcında çalışır. Bilgisayardan, tabletten ya da telefondan girebilirsin.

[Derslere başla →](/python)`,
  },
];
