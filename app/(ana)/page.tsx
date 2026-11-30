import { kurslar, iletisim } from "@/content/site";
import { duyurular } from "@/content/duyurular";
import type { CSSProperties } from "react";

const BLOKLAR: [string, string][] = [
  ["derse başlandığında", "#ffab19"],
  ["öğren", "#4c97ff"],
  ["dene", "#59c059"],
  ["üret", "#9966ff"],
  ["tekrarla ↺", "#ff6680"],
];

export default function AnaSayfa() {
  const sonDuyuru = duyurular[0];
  return (
    <>
      <section className="a-kap a-giris">
        <div>
          <h1>Kodlamayı adım adım öğren</h1>
          <p className="a-alt-baslik">
            Bilgisayar ve Öğretim Teknolojileri dersleri: algoritma, Python, Scratch, Arduino ve robotik kodlama.
          </p>
          <a href="#dersler" className="a-dugme">
            Derslere göz at
          </a>
        </div>
        <div className="a-yigin" aria-hidden="true">
          {BLOKLAR.map(([m, r]) => (
            <div key={m} className="a-blok-satir" style={{ background: r }}>
              {m}
            </div>
          ))}
        </div>
      </section>

      <section className="a-kap a-bolum" id="dersler">
        <h2>Dersler</h2>
        <div className="a-kartlar">
          {kurslar.map((k) => {
            const ic = (
              <>
                <h3>{k.ad}</h3>
                <p>{k.ozet}</p>
                <span className="a-kart-durum">{k.durum === "yayinda" ? "Derse git →" : "Yakında"}</span>
              </>
            );
            const stil = { "--r": k.renk } as CSSProperties;
            return k.durum === "yayinda" && k.href ? (
              <a key={k.ad} href={k.href} className="a-kart" style={stil}>
                {ic}
              </a>
            ) : (
              <div key={k.ad} className="a-kart yakinda" style={stil}>
                {ic}
              </div>
            );
          })}
        </div>
      </section>

      <section className="a-kap a-iki">
        <div className="a-kutu" id="duyurular">
          <div className="a-kutu-ust">
            <h2>Duyurular</h2>
            <a href="/duyurular">Tümü →</a>
          </div>
          {sonDuyuru && (
            <article>
              <small>{sonDuyuru.tarih}</small>
              <h3>
                <a href={`/duyurular#${sonDuyuru.id}`}>{sonDuyuru.baslik}</a>
              </h3>
              <p>{sonDuyuru.ozet}</p>
            </article>
          )}
        </div>
        <div className="a-kutu" id="iletisim">
          <h2>İletişim</h2>
          <ul className="a-iletisim">
            {iletisim.map((i) => (
              <li key={i.ad}>
                <span className="a-iletisim-ad" style={{ background: i.renk }}>
                  {i.ad}
                </span>
                <a href={i.href} target={i.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                  {i.deger}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
