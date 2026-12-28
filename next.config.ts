import type { NextConfig } from "next";

const pagesUrl = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined;
const basePath = pagesUrl?.pathname.replace(/\/$/, "") ?? "";

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  ...(pagesUrl && {
    output: "export",
    trailingSlash: true,
    basePath,
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_BASE_PATH: basePath, SITE_URL: pagesUrl.origin },
  }),
};

export default nextConfig;
