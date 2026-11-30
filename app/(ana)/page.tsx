// Ana sayfa: terminal görünümünde sade bir giriş.
export default function AnaSayfa() {
  return (
    <main className="ekran">
      <h1>KODLAMA DERSLERİ</h1>
      <ul className="liste">
        <li>
          <a href="/python">Programlama Temelleri (Python)</a>
        </li>
      </ul>
      <span className="imlec" aria-hidden="true" />
    </main>
  );
}
