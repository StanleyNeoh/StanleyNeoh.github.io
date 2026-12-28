import type { Metadata } from "next";
import { publicPath } from "./public-path";
import { profile } from "./portfolio";

const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
export const siteUrl = process.env.SITE_URL || (domain && `https://${domain}`);

export function canonicalUrl(path: `/${string}`) {
  return siteUrl ? new URL(publicPath(path), siteUrl).href : undefined;
}

export function pageMetadata(
  path: `/${string}`, name: string, description: string, article = false,
): Metadata {
  const url = canonicalUrl(path);
  const title = `${name} — ${profile.name}`;
  const images = [publicPath("/opengraph-image.png")];
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, images,
      ...(article ? { type: "article", authors: [profile.name] } : { type: "website" }),
    },
    twitter: { title, description, images, card: "summary_large_image" },
  };
}
