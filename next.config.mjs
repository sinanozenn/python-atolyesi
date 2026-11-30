/** @type {import('next').NextConfig} */
const statik = process.env.STATIK === "1";

const nextConfig = {
  // Site bir alt klasörde yayınlanacaksa (ör. siteniz.com/python) burayı "/python" yapın
  // ve aynı değeri NEXT_PUBLIC_BASE_PATH ortam değişkenine de verin.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  // STATIK=1 npm run build → "out" klasörüne sunucusuz, düz HTML çıktısı üretir
  ...(statik
    ? { output: "export", trailingSlash: true }
    : {
        // Python dersleri /python altına taşındı: eski bağlantılar yeni adreslere yönlenir
        async redirects() {
          return [
            { source: "/dersler", destination: "/python/dersler", permanent: true },
            { source: "/dersler/:slug*", destination: "/python/dersler/:slug*", permanent: true },
            { source: "/ide", destination: "/python/ide", permanent: true },
            { source: "/akis", destination: "/python/akis", permanent: true },
            { source: "/oyun-alani", destination: "/python/ide", permanent: true },
          ];
        },
        async headers() {
          return [
            {
              // IDE'de canlı input() için gerekli (SharedArrayBuffer)
              source: "/:path*",
              headers: [
                { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
                { key: "Cross-Origin-Embedder-Policy", value: "require-corp" },
              ],
            },
            {
              // Python motoru dosyaları büyük ve sürümü sabit: tarayıcı önbelleğinde uzun süre tutulsun
              source: "/motor/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=604800" }],
            },
          ];
        },
      }),
};

export default nextConfig;
