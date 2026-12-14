// GitHub Pages alt dizininde yayınlanıyor (https://istedinoldu.github.io/mnmlts/)
// next.config.ts ile aynı olmalı: basePath ve assetPrefix.
const isProd = process.env.NODE_ENV === "production";

export const BASE_PATH = isProd ? "/mnmlts" : "";

// Görsel yollarına basePath ekler. production'da /mnmlts/alt/... üretir.
export function imagePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
