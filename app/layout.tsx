import type { Metadata } from "next";
import { TEMA_BETIGI } from "@/lib/tema";

export const metadata: Metadata = {
  title: { default: "Kodlama Dersleri", template: "%s · Kodlama Dersleri" },
  description: "Bilgisayar ve Öğretim Teknolojileri dersleri: Python, Scratch, Arduino ve robotik kodlama.",
};

export default function KokYerlesim({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TEMA_BETIGI }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
