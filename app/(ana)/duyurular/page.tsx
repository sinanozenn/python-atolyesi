import { duyurular } from "@/content/duyurular";
import Markdown from "@/components/Markdown";

export const metadata = { title: "Duyurular" };

export default function DuyurularSayfasi() {
  return (
    <section className="a-kap a-bolum a-dar">
      <h1>Duyurular</h1>
      {duyurular.map((d) => (
        <article key={d.id} id={d.id} className="a-kutu a-duyuru">
          <small>{d.tarih}</small>
          <h2>{d.baslik}</h2>
          <div className="a-metin">
            <Markdown>{d.metin}</Markdown>
          </div>
        </article>
      ))}
    </section>
  );
}
