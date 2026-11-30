// Ana sayfa: komut satırı (cmd) görünümünde sade bir giriş.
export default function AnaSayfa() {
  return (
    <main className="ekran" aria-label="Kodlama Dersleri">
      <p className="satir">
        <span className="istem">C:\&gt;</span> baslik
      </p>
      <h1>KODLAMA DERSLERİ</h1>
      <p className="satir bosluk">
        <span className="istem">C:\&gt;</span> dir dersler
      </p>
      <ul className="liste">
        <li>
          <span className="tarih">&lt;DIR&gt;</span>
          <a href="/python">Programlama Temelleri (Python)</a>
        </li>
      </ul>
      <p className="satir bosluk">
        <span className="istem">C:\&gt;</span> <span className="imlec" aria-hidden="true" />
      </p>
    </main>
  );
}
