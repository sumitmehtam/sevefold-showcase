import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// GitHub Pages needs a static export (out/). Hostinger runs the app with
// `next start`, which cannot serve an export, so export only when asked.
const staticExport = process.env.STATIC_EXPORT === "true" || basePath !== "";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(staticExport ? { output: "export" as const, trailingSlash: true } : {}),
  // Server-only route handlers are named *.server.ts so a static export
  // (which cannot serve POST endpoints) simply leaves them out.
  pageExtensions: staticExport ? ["tsx", "ts", "jsx", "js"] : ["tsx", "ts", "jsx", "js", "server.ts"],
  env: {
    NEXT_PUBLIC_CONTACT_API: staticExport ? "" : "/api/contact",
  },
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // On the Hostinger server, let next/image resize images per device. A
    // static export has no server to do that, so it serves the originals.
    unoptimized: staticExport,
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  ...(staticExport
    ? {}
    : {
        async headers() {
          return [
            {
              // Point AI agents at the Markdown summary of the site.
              source: "/",
              headers: [
                { key: "Link", value: '</llms.txt>; rel="alternate"; type="text/markdown"; title="llms.txt"' },
                { key: "Vary", value: "Accept" },
              ],
            },
            {
              source: "/images/:path*",
              headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
            },
          ];
        },
      }),
};

export default nextConfig;
