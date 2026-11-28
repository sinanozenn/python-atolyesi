"use client";
// Açık / koyu tema. Seçim localStorage'da tutulur; seçim yoksa işletim sisteminin ayarı kullanılır.
// İlk boyamadan önce temayı uygulayan küçük betik app/layout.tsx içindedir (TEMA_BETIGI).
import { useSyncExternalStore } from "react";

export type Tema = "acik" | "koyu";
const ANAHTAR = "atolye-tema";

export const TEMA_BETIGI = `(function(){try{var t=localStorage.getItem("${ANAHTAR}");if(t!=="acik"&&t!=="koyu"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"koyu":"acik"}document.documentElement.dataset.tema=t}catch(e){}})();`;

const dinleyiciler = new Set<() => void>();

function simdiki(): Tema {
  return document.documentElement.dataset.tema === "koyu" ? "koyu" : "acik";
}

export function temaAyarla(t: Tema) {
  document.documentElement.dataset.tema = t;
  try {
    localStorage.setItem(ANAHTAR, t);
  } catch {
    // depolama kapalıysa sadece bu sayfa için geçerli olur
  }
  dinleyiciler.forEach((f) => f());
}

export function useTema(): Tema {
  return useSyncExternalStore(
    (f) => {
      dinleyiciler.add(f);
      return () => dinleyiciler.delete(f);
    },
    simdiki,
    () => "acik"
  );
}
