/**
 * Custom next/image loader.
 * - Unsplash photos are resized and converted to AVIF/WebP by Unsplash's own image CDN (imgix),
 *   so no image processing happens on our server. An optional `ar=W:H` hint fixes the crop ratio.
 * - Wikimedia Commons originals are served as-is (Commons blocks most server-side fetchers).
 * - Local files in /public (small pre-optimised WebP placeholders) are served directly;
 *   the width query keeps next/image happy and is ignored by the static file server.
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }): string {
  const q = quality ?? 75;
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(q));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    const ar = url.searchParams.get("ar");
    if (ar) {
      const [w, h] = ar.split(":").map(Number);
      if (w && h) url.searchParams.set("h", String(Math.round((width * h) / w)));
      url.searchParams.delete("ar");
    }
    return url.toString();
  }
  if (src.startsWith("http")) return src;
  return `${src}?w=${width}`;
}
