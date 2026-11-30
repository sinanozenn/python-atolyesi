"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { temaAyarla, useTema } from "@/lib/tema";

const baglantilar = [
  { href: "/python/dersler", ad: "Dersler" },
  { href: "/python/akis", ad: "Akış Şeması Aracı" },
  { href: "/python/ide", ad: "IDE" },
];

export default function UstMenu() {
  const yol = usePathname();
  const tema = useTema();
  const koyu = tema === "koyu";
  return (
    <header className="ust-menu">
      <div className="kap ust-menu-ic">
        <Link href="/python" className="logo">
          Programlama Temelleri <span className="logo-ek">(Python)</span>
        </Link>
        <nav>
          <a href="/" className="ana-site">Ana sayfa</a>
          {baglantilar.map((b) => (
            <Link key={b.href} href={b.href} className={yol.startsWith(b.href) ? "aktif" : ""} aria-current={yol.startsWith(b.href) ? "page" : undefined}>
              {b.ad}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="tema-dugmesi"
          onClick={() => temaAyarla(koyu ? "acik" : "koyu")}
          aria-label={koyu ? "Açık temaya geç" : "Koyu temaya geç"}
          title={koyu ? "Açık tema" : "Koyu tema"}
        >
          {koyu ? (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4.2" />
              <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
