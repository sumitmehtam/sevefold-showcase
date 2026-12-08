import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// GitHub Pages needs a static export (out/). Hostinger runs the app with
// `next start`, which cannot serve an export, so export only when asked.
const staticExport = process.env.STATIC_EXPORT === "true" || basePath !== "";

const nextConfig: NextConfig = {
  devIndicators: false,
  ...(staticExport ? { output: "export" as const, trailingSlash: true } : {}),
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: true,
  },
};

export default nextConfig;
