import "server-only";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { parse } from "yaml";
import { z } from "zod";

const directory = join(process.cwd(), "content", "writeups");
const monthFormatter = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" });
const httpsUrl = z.url({ protocol: /^https$/ });
const projectImage = z.templateLiteral(["/", z.string()]).refine(
  (path) => /^\/(?:[\w-]+\/)*[\w.-]+\.(webp|png|jpe?g)$/i.test(path),
  "Use a local image path such as /alwayspcn/cover.webp",
);

const frontMatter = z.strictObject({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  // Jekyll reserves "date" for a complete date. These articles only specify a month.
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Expected YYYY-MM"),
  project: z.string().trim().min(1).optional(),
  source: httpsUrl.optional(),
  site: httpsUrl.optional(),
  siteLabel: z.string().trim().min(1).default("Open app"),
  cover: projectImage.optional(),
  icon: projectImage.optional(),
  tools: z.array(z.string().min(1)).default([]),
  published: z.boolean().default(true),
  featured: z.boolean().default(false),
  demo: z.enum(["drawbridge", "gameplay", "arenas", "routes", "streams", "labels", "search", "orders", "particles", "chip8", "pattern"]).optional(),
}).refine((post) => !post.featured || (post.project && (post.source || post.site)), {
  message: "Featured projects need a project name and a public source or site URL.",
});

function readPost(file: string) {
  const slug = file.slice(0, -3);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Use lowercase words separated by hyphens for ${file}`);
  }
  const raw = readFileSync(join(directory, file), "utf8").replaceAll("\r\n", "\n");
  const parts = /^---\n([\s\S]+?)\n---\n([\s\S]*)$/.exec(raw);
  if (!parts) throw new Error(`Missing YAML front matter in ${file}`);
  const result = frontMatter.safeParse(parse(parts[1]));
  if (!result.success) throw new Error(`${file}\n${z.prettifyError(result.error)}`);
  const meta = result.data;
  return {
    info: {
      ...meta,
      slug,
      path: `/writeups/${slug}/` as const,
      monthLabel: monthFormatter.format(new Date(`${meta.month}-01T00:00:00Z`)),
    },
    body: parts[2].trim(),
  };
}

export type Writeup = ReturnType<typeof readPost>["info"];

// Only published files get routes, index entries or a chance to appear on the homepage.
export const getWriteups = cache(() =>
  readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .filter(({ info }) => info.published)
    .sort((a, b) => b.info.month.localeCompare(a.info.month) || a.info.slug.localeCompare(b.info.slug)),
);
