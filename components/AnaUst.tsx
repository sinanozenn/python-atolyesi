export default function AnaUst() {
  return (
    <header className="a-ust">
      <div className="a-kap a-ust-ic">
        <a href="/" className="a-logo">
          <span className="a-logo-simge" aria-hidden="true">
            <svg viewBox="0 0 28 28" width="28" height="28">
              <path d="M3 6a3 3 0 0 1 3-3h4.5l1.5 2h4l1.5-2H22a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3H17.5L16 17h-4l-1.5-2H6a3 3 0 0 1-3-3z" fill="#ffab19" />
              <path d="M3 18a3 3 0 0 1 3-3h4.5l1.5 2h4l1.5-2H22a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z" fill="#4c97ff" />
            </svg>
          </span>
          Kodlama Dersleri
        </a>
        <nav className="a-menu">
          <a href="/#dersler">Dersler</a>
          <a href="/duyurular">Duyurular</a>
          <a href="/#iletisim">İletişim</a>
        </nav>
      </div>
    </header>
  );
}
