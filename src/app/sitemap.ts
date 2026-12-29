import type { MetadataRoute } from "next";
import { fieldKitPath, gamePath } from "@/lib/kinetic-overcharge";
import { navigation } from "@/lib/portfolio";
import { publicPath } from "@/lib/public-path";
import { siteUrl } from "@/lib/site-url";
import { getWriteups } from "@/lib/writeups/catalog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map(({ href }) => href),
    ...getWriteups().map(({ info }) => info.path),
  ];
  if (paths.includes(gamePath)) paths.push(fieldKitPath);
  return paths.map((path) => ({
    url: new URL(publicPath(path), siteUrl ?? "https://stanleyneoh.github.io").href,
  }));
}
