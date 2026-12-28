import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const title = process.argv.slice(2).join(" ").trim();
const slug = title.normalize("NFKD").toLowerCase()
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

if (!slug) {
  console.error('Provide a title with letters or digits, e.g. npm run writeup -- "A faster backtest"');
  process.exit(1);
}

const path = join("content", "writeups", `${slug}.md`);
const draft = `---
title: ${JSON.stringify(title)}
month: ${new Date().toISOString().slice(0, 7)}
description: Replace this with a short introduction.
published: false
featured: false
---

## The question

Start writing here.
`;

try {
  await writeFile(path, draft, { flag: "wx" });
  console.log(`Created ${path}. Set published to true when it’s ready.`);
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  console.error(`${path} already exists. Choose a different title.`);
  process.exitCode = 1;
}
