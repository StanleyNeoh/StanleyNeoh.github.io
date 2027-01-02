# Stanley Neoh’s notebook

[Home](https://stanleyneoh.github.io/) · [Experience](https://stanleyneoh.github.io/experience/) · [Projects](https://stanleyneoh.github.io/projects/) · [Write-ups](https://stanleyneoh.github.io/writeups/)

My portfolio opens with a short introduction and the three latest write-ups. Each article starts with a project I worked on, the question behind it and what I learnt along the way.

## Built from my phone

I ran **T3 Code on my VPS** and connected to it from my phone. I shared my résumé, a photo and a design brief with **GPT-6.3 Astra**. I reviewed screenshots on my phone and sent feedback in chat and voice notes. The VPS ran the editor, Next.js development server, Chromium tests and production builds.

I recorded the stories behind the projects as voice notes. The write-ups pair them with screenshots from the applications and diagrams you can try, including [nine steps through wildcard matching with the FFT](content/writeups/dft-string.md).

## Start locally

Install [Bun](https://bun.com/docs/installation) 1.4.2, the version pinned in `package.json`.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [localhost:3000](http://localhost:3000). The site uses Next.js, TypeScript and Tailwind CSS. Framer Motion moves the pattern and Three.js projects the Fourier spectrum onto SVG. Fonts, photos, screenshots and the calculations all live in the project.

## Write a new article

```sh
bun run writeup "A faster backtest"
```

This creates `content/writeups/a-faster-backtest.md` as a draft. You can also create a Markdown file directly from your phone in [content/writeups](content/writeups/). Use lowercase filenames with hyphens. The filename becomes the URL.

```md
---
title: A faster backtest
month: 2026-12
description: What changed when I stopped copying prices on each tick.
published: false
featured: false
---

## The question

Write the article here.
```

1. Edit the title, month (`YYYY-MM`) and description. Those are the only required fields. Use `month` for this value because Jekyll expects a complete calendar date in its reserved `date` field.
2. Write ordinary Markdown. Second-level headings (`##`) generate the contents list. Tables, code fences, inline maths (`$x^2$`) and display maths (`$$`) work. Put images in `public/` and reference them with `![Description](/folder/file.webp)`. For a full-size link and visible caption, put `![Description](/folder/file.webp "Caption")` on a line of its own.
3. Set `published: true` and reload [Write-ups](http://localhost:3000/writeups/). To preview locally before publishing, set it to true in your working copy. A file with `published: false` is excluded from the site, including the sitemap. Drafts committed to a public repository are still visible on GitHub.
4. Commit and push to `master` to publish. Leaving out `published` also publishes the article, so keep the explicit flag while drafting.

### Feature a published project

Add these fields inside the same YAML header, replacing the existing `featured` line.

```yaml
project: AlwaysPCN
featured: true
site: https://alwayspcn.ankvale.com/
cover: /alwayspcn/cover.webp
source: https://github.com/StanleyNeoh/alwayspcn
tools: [TypeScript, MapLibre, OpenStreetMap, Bun]
```

Projects need a name and at least one public HTTPS link (`site` or `source`). The site link says **Open app** unless you set `siteLabel`, as in [Kinetic Overcharge](content/writeups/kinetic-overcharge.md). The Projects page uses the article’s description and links back to the full write-up. Set `featured: false` to leave it off Projects. The homepage automatically shows the three newest published articles, even if they have no project or preview. For artwork, use `cover` for a screenshot or `icon` for a square app icon, as in [StreamToPrint](content/writeups/stream-to-print.md). Both paths start at `public/`. The `tools` list supplies optional keywords. Entries sort by month, newest first, then alphabetically by filename within a month.

### Interactive examples

Plain articles need no React code. To attach a demo, register a component in [the demo list](src/components/demos/index.tsx), add its key to the [front matter schema](src/lib/writeups/catalog.ts) and set `demo` in the article’s YAML. See [AlwaysPCN](content/writeups/alwayspcn.md) for a pair of screenshots captured in the running planner with the same endpoints and different weights.

For diagrams inside an article, the [Markdown renderer](src/lib/writeups/markdown.tsx) maps named `demo` code fences to React components. The [Fourier write-up](content/writeups/dft-string.md) uses `demo: search` to share a single [calculation](src/components/writeups/dft/search.ts) across the page. This works with the same static build as the rest of the site.

## Where to edit

| Change | File |
| --- | --- |
| Name, contact details, work history and navigation | [portfolio.ts](src/lib/portfolio.ts) |
| Introduction and recent write-ups | [page.tsx](src/app/page.tsx) and [list.tsx](src/components/writeups/list.tsx) |
| Education | [education.tsx](src/app/experience/education.tsx) |
| Organisation logos, app screenshots and gameplay videos | [Media sources](docs/portfolio-media.md) |
| Kinetic Overcharge field kit | [Page](src/app/writeups/kinetic-overcharge/field-kit/page.tsx) and [image collections](src/app/writeups/kinetic-overcharge/field-kit/collections.ts) |
| Projects and articles | [Markdown files](content/writeups/) |
| Type, colours and light/dark themes | [globals.css](src/app/globals.css) |
| Portrait and link preview | [Portrait](src/app/stanley-neoh.webp) and [social image](src/app/opengraph-image.png) |
| Downloadable résumé | [Public PDF](public/Stanley_Neoh_Resume.pdf) |

The résumé is a public copy with the academic results removed. It contains my phone number and predates the incoming Citadel Securities role.

## Checks and deployment

```sh
bun run lint
bun run typecheck
bun --bun playwright install chromium --only-shell
bun run test
CI=true PAGES_URL=https://stanleyneoh.github.io bun run test
```

Use `bun run test` for the Playwright suite. The shorter `bun test` starts Bun’s built-in test runner. Playwright builds the site and serves it on port 3100. The two test runs exercise a Next.js server and the GitHub Pages export. They cover mobile layouts, keyboard and touch controls, theme persistence, project links, every published article and the FFT against a direct search.

In [Settings → Pages](https://github.com/StanleyNeoh/StanleyNeoh.github.io/settings/pages), choose **GitHub Actions** as the source. Each push to `master` runs the [Pages workflow](.github/workflows/pages.yml), which builds, tests and deploys `out/`. This makes the portfolio’s `index.html` the root document and keeps the README on GitHub.

If **Build with Jekyll** also runs on a push, check the Pages source. Publishing directly from the branch lets GitHub render the repository’s Markdown instead of serving the Next.js export.

To build the static files alone, run `PAGES_URL=https://stanleyneoh.github.io bun run build`. Include the repository path in `PAGES_URL` when hosting under a subdirectory. For a Next.js server, leave `PAGES_URL` unset, set `SITE_URL` to the public origin and run `bun run build` followed by `bun run start`.
