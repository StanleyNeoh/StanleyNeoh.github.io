# Stanley Neoh’s portfolio

This portfolio showcases my work in quantitative research and C++ engineering. I used the Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Three.js. The page is prerendered, with three interactive mathematical figures and five project demos that run in the browser.

## How I built it from my phone

I built this portfolio from my phone by connecting to **T3 Code** running on my virtual private server (VPS). I guided **GPT-6.3 Astra** through chat while it edited the project files, ran the Next.js development server and tested the site on the VPS.

I started by sharing my résumé, a headshot and a short design brief. I picked the stack and asked for something “quanty and techy” that would still look professional. As the site took shape, I asked Astra for screenshots of each section so I could review both desktop and mobile layouts on my phone.

One mobile check caught a bug in the [order book demo](src/components/projects/order-book.tsx). If you tapped a price and then placed a simulated trade, the quote could hide the result. A [Playwright test](tests/portfolio.spec.ts#L144-L163) now taps a price, hits **Buy 100** and checks that the average fill price appears.

## Local development

Use Node.js 24 and npm. From the project directory, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No database, account or API key is required.

## Checks

```sh
npm run lint
npm run typecheck
npx playwright install chromium --only-shell
npm test
```

The Playwright suite builds the site and runs it on port 3100. It covers the résumé, navigation, figures, theme, project interactions, narrow screens, reduced motion, the software renderer and the static page. Stop any existing production server on port 3100 to test a fresh build.

## Publishing

### GitHub Pages

The portfolio URL is [stanleyneoh.github.io](https://stanleyneoh.github.io/). In [Settings → Pages](https://github.com/StanleyNeoh/StanleyNeoh.github.io/settings/pages), set **Build and deployment → Source** to **GitHub Actions**.

Each push to `master` runs the [Pages workflow](.github/workflows/pages.yml). It reads the site URL from GitHub, builds the static site, runs the browser tests against that export and publishes `out/` if the checks pass. You can also run it manually from [Actions](https://github.com/StanleyNeoh/StanleyNeoh.github.io/actions/workflows/pages.yml).

To reproduce the Pages build and tests locally after installing Chromium, run

```sh
PAGES_URL=https://stanleyneoh.github.io npm test
```

Use the same `PAGES_URL` with `npm run build` to generate just the static files. The URL sets the path for assets, the résumé, the canonical link and social previews. If you connect a custom domain, the next workflow run picks it up from GitHub.

### Next.js server

Leave `PAGES_URL` unset for a server deployment. Set `SITE_URL` to the full public origin, including `https://`, before building. On Vercel, the project production URL is used automatically when available.

```sh
npm run build
npm start
```

### Résumé and print

The [linked résumé](public/Stanley_Neoh_Resume.pdf) is the original PDF. It contains a phone number and predates the incoming Citadel Securities role. Replace it with a public copy if needed.

The browser’s **Print** or **Save as PDF** command produces a separate portfolio with the 2027 role, every experience entry and all five projects. The [print styles](src/app/print.css) support A4 and US Letter.

## Editing the site

- [Profile, links, employment and project descriptions](src/lib/portfolio.ts) contain the main portfolio data. The [introduction](src/components/hero.tsx), [education](src/components/education.tsx) and [metadata](src/app/layout.tsx) also contain personal details.
- The page uses a [384-pixel WebP portrait](src/app/stanley-neoh.webp) so it loads quickly on GitHub Pages. The [original photograph](src/app/stanley-neoh.png) and [social sharing image](src/app/opengraph-image.png) are separate files. Update all three when changing the photograph.
- [Mathematical figures](src/components/figure/) are generated from point coordinates. The renderer uses a worker when possible, pauses outside the viewport and falls back to a 2D canvas without WebGL. The two `trefoil*.webp` files in `public` show the first frame while it loads.
- [Project demonstrations](src/components/projects/) use small local examples to illustrate each project. The order book uses simulated orders. Each project links to its full implementation on GitHub.

The small organization marks in [public/marks](public/marks/) come from the websites of [Citadel Securities](https://www.citadelsecurities.com/), [WorldQuant](https://www.worldquant.com/), [TikTok](https://www.tiktok.com/), [SemiAnalysis](https://semianalysis.com/), [GIC](https://www.gic.com.sg/), [Koru Partners](https://www.korupartners.com/), [NUS Computing](https://www.comp.nus.edu.sg/) and the [University of Waterloo](https://uwaterloo.ca/).
