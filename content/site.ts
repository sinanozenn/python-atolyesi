// Ana site (sinan.si) içerikleri: kurslar ve iletişim bilgileri.
// Bir kursu yayına almak için durum: "yayinda" yapıp adres (href) ekleyin.

export type Kurs = { ad: string; ozet: string; renk: string; durum: "yayinda" | "yakinda"; href?: string };

export const kurslar: Kurs[] = [
  {
    ad: "Programlama Temelleri (Python)",
    ozet: "Algoritma, akış şeması ve Python ile programlamaya giriş. 15 ders, alıştırmalar, adım adım kod izleme ve IDE.",
    renk: "#4c97ff",
    durum: "yayinda",
    href: "/python",
  },
  { ad: "Scratch", ozet: "Bloklarla kodlama: oyun ve animasyon yaparak programlama mantığını öğren.", renk: "#ffab19", durum: "yakinda" },
  { ad: "Arduino", ozet: "Elektronik devreler, sensörler ve Arduino ile fiziksel programlama.", renk: "#59c059", durum: "yakinda" },
  { ad: "Robotik Kodlama", ozet: "Robotları programlayarak problem çözme ve tasarım.", renk: "#9966ff", durum: "yakinda" },
];

// TEMSİLİ adresler: gerçek bilgilerle değiştirin. Göstermek istemediğiniz satırı silin.
export const iletisim: { ad: string; deger: string; href: string; renk: string }[] = [
  { ad: "E-posta", deger: "ornek@eposta.com", href: "mailto:ornek@eposta.com", renk: "#4c97ff" },
  { ad: "Instagram", deger: "@kullaniciadi", href: "https://instagram.com/", renk: "#ff6680" },
  { ad: "YouTube", deger: "Kanal adı", href: "https://youtube.com/", renk: "#ffab19" },
  { ad: "GitHub", deger: "github.com/kullaniciadi", href: "https://github.com/", renk: "#59c059" },
];
