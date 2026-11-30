import "@fontsource/nunito/400.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "./ana.css";
import AnaUst from "@/components/AnaUst";

export default function AnaYerlesim({ children }: { children: React.ReactNode }) {
  return (
    <div className="ana">
      <AnaUst />
      <main>{children}</main>
      <footer className="a-alt">
        <div className="a-kap">Bilgisayar ve Öğretim Teknolojileri · Kodlama Dersleri</div>
      </footer>
    </div>
  );
}
