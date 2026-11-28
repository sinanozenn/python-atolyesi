import type { Ders } from "../tipler";

const ders: Ders = {
  slug: "veri-ve-turleri",
  sira: 3,
  baslik: "Veri ve Veri Türleri",
  ozet: "Veri nedir, neden türlere ayrılır? Sayı, metin, mantıksal değer ve liste; her verinin doğru türünü seçmek.",
  simge: '"a" 1',
  sure: "2 × 40 dk",
  kitap: "Hazırlık dersi: Veri türleri",
  hedefler: [
    "Veri kavramını günlük hayattan örneklerle açıklayabilmek",
    "Tam sayı, ondalıklı sayı, metin, mantıksal değer ve liste türlerini ayırt edebilmek",
    "Bir verinin hangi türde saklanması gerektiğine karar verebilmek",
    "Bir verinin türüne göre hangi işlemlerin yapılabileceğini söyleyebilmek",
    "Klavyeden gelen verinin neden önce dönüştürülmesi gerektiğini açıklayabilmek",
  ],
  bloklar: [
    {
      tur: "metin",
      icerik: `
## Veri nedir?

Bir algoritma çalışırken bazı bilgileri **alır**, onlarla **işlem yapar** ve sonuç **üretir**. Bu bilgilerin her birine **veri** denir.

Günlük hayatta sürekli veriyle karşılaşırız:

| Durum | Veri |
|---|---|
| Okul kartında | Adın: **Elif**, numaran: **128**, sınıfın: **9-A** |
| Hava durumunda | Sıcaklık: **23.5** derece, yağmur var mı? **Hayır** |
| Markette | Ürün: **Süt**, fiyatı: **32.50** TL, adet: **2** |
| Telefonda | Pil: **%67**, Wi-Fi açık mı? **Evet** |

Veri tek başına bir şey ifade etmeyebilir; **23.5** sadece bir sayıdır. Onu “bugünkü sıcaklık” olarak yorumladığımızda **bilgi** olur. Programlar verileri işleyerek bize bilgi sunar.
`,
    },
    {
      tur: "metin",
      icerik: `
## Veriler neden türlere ayrılır?

Bilgisayar bir veriyle **ne yapabileceğini**, o verinin **türüne** bakarak bilir.

- İki **sayıyı** toplayabiliriz: 15 + 5 = **20**
- İki **metni** birleştirebiliriz: "Ali" + "Can" = **"AliCan"**
- Peki "15" + "5" nedir? Tırnak içinde yazıldıkları için bunlar **metin**dir ve sonuç **"155"** olur!

Yani aynı görünen veriler, türleri farklıysa **farklı davranır**. Bir program yazarken her verinin türüne karar vermek, doğru sonuç almanın ilk adımıdır.

## Temel veri türleri

| Tür | Python'daki adı | Ne saklar? | Örnekler |
|---|---|---|---|
| **Tam sayı** | \`int\` | Küçük-büyük, artı-eksi tam sayılar | 15, -3, 0, 2026 |
| **Ondalıklı sayı** | \`float\` | Kesirli sayılar (nokta ile yazılır) | 3.14, 23.5, -0.75 |
| **Metin** | \`str\` | Harf, kelime, cümle; tırnak içinde yazılır | "Elif", "9-A", "Merhaba!" |
| **Mantıksal** | \`bool\` | Yalnızca iki değer: doğru ya da yanlış | True (Evet), False (Hayır) |
| **Liste** | \`list\` | Birden fazla veriyi sırayla saklar | [70, 85, 90], ["elma", "armut"] |

> **Dikkat:** Bilgisayarda ondalıklı sayılar **virgülle değil noktayla** yazılır: 3,14 değil **3.14**.
`,
    },
    {
      tur: "soru",
      soru: "🟢 Bir öğrencinin **sınıftaki sıra numarası** (ör. 17) hangi türde saklanmalıdır?",
      secenekler: ["Tam sayı (int)", "Ondalıklı sayı (float)", "Metin (str)", "Mantıksal (bool)"],
      dogru: 0,
      aciklama: "Sıra numarası kesirli olamaz (17.5. sıra yoktur). **Tam sayı** en uygun türdür.",
    },
    {
      tur: "soru",
      soru: "🟢 Bir ürünün **fiyatı** (ör. 32.50 TL) hangi türde saklanmalıdır?",
      secenekler: ["Tam sayı (int)", "Ondalıklı sayı (float)", "Mantıksal (bool)", "Liste (list)"],
      dogru: 1,
      aciklama: "Fiyatlarda kuruş olduğu için kesirli kısım gerekir: **ondalıklı sayı**.",
    },
    {
      tur: "soru",
      soru: "🟢 “Öğrenci servisi kullanıyor mu?” sorusunun cevabı hangi türde saklanmalıdır?",
      secenekler: ["Metin (str)", "Tam sayı (int)", "Mantıksal (bool)", "Ondalıklı sayı (float)"],
      dogru: 2,
      aciklama: "Cevap yalnızca **Evet** ya da **Hayır** olabilir. İki seçenekli veriler için **mantıksal** tür kullanılır (True / False).",
    },
    {
      tur: "metin",
      icerik: `
## Sayıya benzeyen metinler

Bazı veriler rakamlardan oluşur ama **sayı değildir**. Telefon numarasını düşün: 0532 123 45 67

- Telefon numaralarını **toplamayız**, **çarpmayız**.
- Başındaki **0** önemlidir; sayı olarak saklarsak 0 kaybolur (0532 → 532).
- Arasında boşluk ya da tire olabilir.

Bu yüzden telefon numarası **metin** olarak saklanır. Aynı kural şunlar için de geçerlidir:

| Veri | Tür | Neden? |
|---|---|---|
| Telefon numarası | Metin | Hesap yapılmaz, baştaki 0 kaybolmamalı |
| Posta kodu (06100) | Metin | Baştaki 0 önemli |
| T.C. kimlik numarası | Metin | Hesap yapılmaz |
| Okul numarası (128) | Tam sayı **ya da** metin | Sıralamak ya da karşılaştırmak gerekiyorsa sayı |
| Yaş (15) | Tam sayı | Hesap yapılır (gelecek yıl kaç yaşında?) |

> **Kural:** Bir veriyle **hesap yapılacaksa** sayı, yapılmayacaksa çoğu zaman metin olarak saklanır.
`,
    },
    {
      tur: "soru",
      soru: "🟡 Bir okulun **posta kodu** 06100 ise hangi türde saklanmalıdır?",
      secenekler: ["Tam sayı, çünkü sadece rakam var", "Metin, çünkü hesap yapılmaz ve baştaki 0 önemli", "Ondalıklı sayı", "Mantıksal"],
      dogru: 1,
      aciklama: "Posta koduyla toplama, çıkarma yapılmaz. Sayı olarak saklarsak **06100 → 6100** olur ve baştaki 0 kaybolur. Bu yüzden **metin**dir.",
    },
    {
      tur: "metin",
      icerik: `
## Değişken: veriyi koyduğumuz kutu

Algoritma dersinde gördüğümüz **değişkeni**, üzerinde **etiket** olan bir kutu gibi düşünebilirsin. Kutunun içine bir veri koyarız; kutunun türü, içindeki verinin türüdür.

Bir öğrenci kartını değişkenlerle gösterelim:

| Değişken (etiket) | İçindeki veri | Türü |
|---|---|---|
| ad | "Elif Yılmaz" | Metin |
| yas | 15 | Tam sayı |
| boy | 1.62 | Ondalıklı sayı |
| ortalama | 87.4 | Ondalıklı sayı |
| servis_kullaniyor | True (Evet) | Mantıksal |
| notlar | [85, 92, 78, 95] | Liste |

Bir değişkenin içeriği program çalışırken **değişebilir** (adı bu yüzden değişken). Örneğin bir yıl sonra **yas** 16 olur.
`,
    },
    {
      tur: "metin",
      icerik: `
## Tür, yapılabilecek işlemleri belirler

| İşlem | Sayılarla | Metinlerle | Mantıksal değerlerle |
|---|---|---|---|
| **+** | Toplar: 4 + 3 = 7 | Birleştirir: "Ay" + "şe" = "Ayşe" | — |
| **×** | Çarpar: 4 × 3 = 12 | Tekrarlar: "ha" × 3 = "hahaha" | — |
| **Karşılaştırma** | 15 > 12 → Doğru | "elma" = "elma" → Doğru | — |
| **Ve / Veya / Değil** | — | — | Evet **ve** Hayır → Hayır |
| **Uzunluk** | — | "Elif" → 4 harf | — |

Bir metni bir sayıyla **toplamaya** çalışmak ("15" + 1) hatadır: bilgisayar birleştirme mi toplama mı yapacağını bilemez.
`,
    },
    {
      tur: "soru",
      soru: "🟡 \"7\" + \"3\" işleminin sonucu nedir?",
      secenekler: ["10", "\"73\"", "\"10\"", "Hata"],
      dogru: 1,
      aciklama: "Tırnak içindeki 7 ve 3 **metindir**. Metinlerde + işareti **birleştirir**: sonuç **\"73\"**.",
    },
    {
      tur: "soru",
      soru: "🟡 \"ab\" × 3 işleminin sonucu nedir?",
      secenekler: ["\"ab3\"", "\"ababab\"", "\"aaabbb\"", "Hata"],
      dogru: 1,
      aciklama: "Bir metni bir tam sayıyla çarpmak, metni o kadar kez **yan yana** yazar: **\"ababab\"**.",
    },
    {
      tur: "metin",
      icerik: `
## Klavyeden gelen her şey metindir

Kullanıcı klavyeden **15** yazdığında bilgisayar bunu önce **"15"** (metin) olarak alır; çünkü klavyeden harf de, rakam da, sembol de girilebilir.

Bu yüzden kullanıcıdan alınan bir sayıyla hesap yapmadan önce onu **sayıya dönüştürmek** gerekir:

1. Kullanıcıdan yaşını al → **"15"** (metin)
2. Metni tam sayıya dönüştür → **15** (tam sayı)
3. Bir yıl sonraki yaşı hesapla → 15 + 1 = **16**

Dönüştürmeyi unutursak 2. adımı atlamış oluruz ve "15" + 1 işlemi hata verir. Python derslerinde bunu \`int()\` ve \`float()\` ile yapacaksın.

Akış şemalarında **giriş kutusu** (paralelkenar) bu işi bizim için yapar: girilen değer sayıya benziyorsa sayı, benzemiyorsa metin olarak alınır.
`,
    },
    {
      tur: "ornek",
      baslik: "Örnek: Python'a sor, bu veri hangi türde?",
      aciklama: "Python'da type() bir verinin türünü söyler. Henüz kod yazmayı bilmesen de çalıştırıp sonuçlara bak; değerleri değiştirip tekrar dene.",
      kod: `print(type(15))
print(type(23.5))
print(type("Elif"))
print(type("15"))
print(type(True))
print(type([85, 92, 78]))`,
    },
    {
      tur: "ornek",
      baslik: "Örnek: Aynı görünen, farklı davranan veriler",
      aciklama: "Üst satırda sayılar toplanıyor, alt satırda metinler birleştiriliyor. Adım adım çalıştırarak her satırın sonucunu izle.",
      kod: `print(15 + 5)
print("15" + "5")
print("ha" * 3)
print(15 > 12)`,
    },
    {
      tur: "metin",
      icerik: `
## Kolaydan zora: türü bul
`,
    },
    {
      tur: "soru",
      soru: "🟢 Bir kitaptaki **sayfa sayısı** (ör. 240) hangi türdür?",
      secenekler: ["Tam sayı", "Ondalıklı sayı", "Metin", "Mantıksal"],
      dogru: 0,
      aciklama: "Sayfa sayısı kesirli olamaz ve hesap yapılabilir (kaç sayfa kaldı?): **tam sayı**.",
    },
    {
      tur: "soru",
      soru: "🟢 Bir şehrin **adı** (ör. \"Ankara\") hangi türdür?",
      secenekler: ["Tam sayı", "Metin", "Mantıksal", "Liste"],
      dogru: 1,
      aciklama: "Harflerden oluşan veriler **metindir**.",
    },
    {
      tur: "soru",
      soru: "🟡 Bir haftadaki **günlük sıcaklıklar** (7 değer) en uygun nasıl saklanır?",
      secenekler: ["7 ayrı metin", "Tek bir ondalıklı sayı", "Ondalıklı sayılardan oluşan bir liste", "Mantıksal değer"],
      dogru: 2,
      aciklama: "Aynı türden birden fazla veri sırayla saklanacaksa **liste** kullanılır: [18.5, 21.0, 19.5, …]. Böylece ortalama, en yüksek gibi hesaplar kolayca yapılır.",
    },
    {
      tur: "soru",
      soru: "🟡 “**Kapı kilitli mi?**” sorusunun cevabını saklamak için en uygun tür hangisidir?",
      secenekler: ["Metin: \"kilitli\"", "Tam sayı: 1", "Mantıksal: True / False", "Liste"],
      dogru: 2,
      aciklama: "Metin ya da 1/0 ile de saklanabilir ama iki ihtimalli durumlar için en doğru ve en anlaşılır tür **mantıksal** türdür.",
    },
    {
      tur: "soru",
      soru: "🔴 Bir sınav sisteminde **öğrencinin cevap anahtarı** (\"A\", \"C\", \"B\", \"D\", …) nasıl saklanmalıdır?",
      secenekler: ["Tek bir tam sayı", "Metinlerden oluşan bir liste", "Ondalıklı sayılardan oluşan bir liste", "Mantıksal değer"],
      dogru: 1,
      aciklama: "Her cevap bir harf (metin), cevaplar da sırayla tutulmalı. Bu yüzden **metinlerden oluşan bir liste**: [\"A\", \"C\", \"B\", \"D\"]. Böylece 3. sorunun cevabına sırasıyla ulaşılabilir.",
    },
    {
      tur: "soru",
      soru: "🔴 Kullanıcı klavyeden **2.5** yazdı. Bu değerle çarpma yapmadan önce ne yapılmalıdır?",
      secenekler: ["Hiçbir şey, zaten sayı", "Metinden tam sayıya dönüştürülmeli", "Metinden ondalıklı sayıya dönüştürülmeli", "Mantıksal değere dönüştürülmeli"],
      dogru: 2,
      aciklama: "Klavyeden gelen veri önce **metin**dir (\"2.5\"). Kesirli olduğu için **ondalıklı sayıya** dönüştürülmelidir. Tam sayıya dönüştürmeye çalışmak hata verir.",
    },
    {
      tur: "ipucu",
      renk: "bilgi",
      baslik: "Kendin dene",
      icerik: `Aşağıdaki durumlar için gereken **verileri** ve **türlerini** bir tabloya yaz (değişken adı, örnek değer, tür):

1. 🟢 Bir **kütüphane kartı**: üyenin adı, üye numarası, ödünç aldığı kitap sayısı, cezası var mı?
2. 🟡 Bir **market fişi**: ürün adları, her ürünün fiyatı, adetleri, toplam tutar, kartla mı ödendi?
3. 🔴 Bir **otobüs bileti uygulaması**: kalkış şehri, varış şehri, tarih, koltuk numarası, öğrenci indirimi var mı, bilet fiyatı. Hangi verileri metin, hangilerini sayı olarak saklarsın? Nedenini açıkla.`,
    },
    {
      tur: "ipucu",
      renk: "basari",
      baslik: "Kontrol noktası",
      icerik: `- **Veri**, bir algoritmanın aldığı, işlediği ve ürettiği her bilgidir.
- Temel türler: **tam sayı** (int), **ondalıklı sayı** (float), **metin** (str), **mantıksal** (bool) ve **liste** (list).
- Tür, yapılabilecek işlemleri belirler: sayılar **toplanır**, metinler **birleştirilir**.
- Hesap yapılmayacak rakamlar (telefon numarası, posta kodu) **metin** olarak saklanır.
- Klavyeden gelen her veri önce **metindir**; hesap yapmadan önce sayıya dönüştürülür.`,
    },
  ],
};

export default ders;
