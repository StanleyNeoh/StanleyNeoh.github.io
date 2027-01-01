import "server-only";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import Slugger from "github-slugger";
import { toJsxRuntime } from "hast-util-to-jsx-runtime";
import { toString } from "hast-util-to-string";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import { ProjectDemo } from "@/components/demos";
import { ButterflyExplorer } from "@/components/writeups/dft/butterfly-explorer";
import { CombinedScore, Convolution, Padding, Pairing } from "@/components/writeups/dft/coefficients";
import { Forward, Inverse, Multiply } from "@/components/writeups/dft/transform-steps";
import { Spectrum } from "@/components/writeups/dft/spectrum";
import { AimDiagram } from "@/components/writeups/figures/aim";
import { Gallery } from "@/components/writeups/kinetic/gallery";
import { nightShift, pilotDesigns } from "@/components/writeups/kinetic/frames";
import { Detour } from "@/components/writeups/figures/detour";
import { MoveFlow, PrintFlow } from "@/components/writeups/figures/flow";
import { ForestDiagram } from "@/components/writeups/figures/forest";
import { OrderRace } from "@/components/writeups/figures/order-race";
import { PackedStrings } from "@/components/writeups/figures/packed";
import { PhoneRoutes } from "@/components/writeups/figures/phone-routes";
import { RomTrace } from "@/components/writeups/figures/rom";
import { TransferTimings } from "@/components/writeups/figures/transfers";
import "@/components/writeups/figures/figures.css";
import { publicPath } from "@/lib/public-path";

// Articles are local Markdown, never executable JSX. Only these named embeds are allowed.
const embeds = {
  aim: AimDiagram,
  nightShift: () => <Gallery label="Night Shift time trial" collections={[nightShift]} />,
  pilotDesigns: () => <Gallery label="Pilot design iterations" collections={[pilotDesigns]} />,
  detour: Detour,
  phoneRoutes: PhoneRoutes,
  forest: ForestDiagram,
  printing: PrintFlow,
  winningMove: MoveFlow,
  rom: RomTrace,
  labels: () => <ProjectDemo demo="labels" />,
  orderRace: OrderRace,
  packed: PackedStrings,
  transfers: TransferTimings,
  scoring: Pairing,
  convolution: Convolution,
  spectrum: Spectrum,
  padding: Padding,
  forward: Forward,
  multiply: Multiply,
  inverse: Inverse,
  butterfly: ButterflyExplorer,
  score: CombinedScore,
};
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath)
  .use(remarkRehype)
  .use(rehypeKatex, { trust: false });

function localUrl(url?: string) {
  return url && /^\/(?!\/)/.test(url) ? publicPath(url as `/${string}`) : url;
}

export function renderMarkdown(markdown: string) {
  const tree = processor.runSync(processor.parse(markdown));
  const slugger = new Slugger();
  const headings: { id: string; title: string }[] = [];
  const content = tree.children.map((node, i) => {
    if (node.type === "element" && node.tagName === "h2") {
      const title = toString(node);
      const id = slugger.slug(title);
      node.properties.id = id;
      headings.push({ id, title });
    }

    if (node.type === "element" && node.tagName === "pre") {
      const code = node.children[0];
      if (code?.type === "element" && Array.isArray(code.properties.className)
        && code.properties.className.includes("language-demo")) {
        const name = toString(code).trim();
        if (!Object.hasOwn(embeds, name)) throw new Error(`Unknown write-up demo: ${name}`);
        const Embed = embeds[name as keyof typeof embeds];
        return <Embed key={i} />;
      }
    }

    // A standalone Markdown image with a title gets a visible caption.
    if (node.type === "element" && node.tagName === "p" && node.children.length === 1) {
      const image = node.children[0];
      if (image.type === "element" && image.tagName === "img" && typeof image.properties.title === "string") {
        const { title, src, alt } = image.properties;
        const url = localUrl(String(src));
        return (
          <figure className="story-figure photo" key={i}>
            <a href={url}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" src={url} alt={String(alt ?? "")} />
            </a>
            <figcaption>{title}</figcaption>
          </figure>
        );
      }
    }

    const element = toJsxRuntime(node, {
      Fragment, jsx, jsxs,
      components: {
        a: ({ href, ...props }) => <a href={localUrl(href)} {...props} />,
        // Markdown images may come from public/ or an external URL.
        // eslint-disable-next-line @next/next/no-img-element
        img: ({ src, alt }) => <img loading="lazy" src={typeof src === "string" ? localUrl(src) : src} alt={alt ?? ""} />,
        table: (props) => <div className="article-table"><table {...props} /></div>,
      },
    });
    return <Fragment key={i}>{element}</Fragment>;
  });
  return { content, headings };
}
