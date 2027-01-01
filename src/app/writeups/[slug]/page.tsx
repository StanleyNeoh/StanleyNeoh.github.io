import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUp, ArrowUpRight, ChevronDown } from "lucide-react";
import { ProjectDemo } from "@/components/demos";
import { DftLab } from "@/components/writeups/dft/lab";
import { StepNavigation } from "@/components/writeups/dft/step-navigation";
import { fieldKitPath, gamePath } from "@/lib/kinetic-overcharge";
import { profile } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/site-url";
import { getWriteups } from "@/lib/writeups/catalog";
import { renderMarkdown } from "@/lib/writeups/markdown";
import "katex/dist/katex.min.css";
import "@/components/writeups/article.css";

export function generateStaticParams() {
  return getWriteups().map(({ info }) => ({ slug: info.slug }));
}

async function getPost(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  return getWriteups().find(({ info }) => info.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: PageProps<"/writeups/[slug]">): Promise<Metadata> {
  const { info } = await getPost(params);
  const title = info.project && info.project !== info.title ? `${info.project} — ${info.title}` : info.title;
  return { ...pageMetadata(info.path, title, info.description, true), keywords: info.tools };
}

export default async function Article({ params }: PageProps<"/writeups/[slug]">) {
  const { info, body } = await getPost(params);
  const { headings, content } = renderMarkdown(body);

  const article = (
    <article id="article" className="article-page">
      <header className="article-heading">
        <div className="article-byline flex items-center">
          <Link href="/writeups/" className="text-link"><ArrowLeft size={16} /> Write-ups</Link>
          <span>{info.project ?? profile.name}</span>
          <time dateTime={info.month}>{info.monthLabel}</time>
        </div>
        <h1>{info.title}</h1>
        <p>{info.description}</p>
      </header>
      {info.demo === "search" ? (
        <StepNavigation headings={headings} />
      ) : (
        <nav className="article-nav flex flex-wrap items-start" aria-label="In this write-up">
          {headings.length > 0 && (
            <details>
              <summary className="text-link">Contents <ChevronDown size={15} /></summary>
              {info.demo && <a href="#demo">Explore the project</a>}
              {headings.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            </details>
          )}
          {info.path === gamePath && <Link className="text-link" href={fieldKitPath}>Field kit</Link>}
          {info.site && <a className="text-link" href={info.site}>{info.siteLabel} <ArrowUpRight size={15} /></a>}
          {info.source && <a className="text-link" href={info.source}>GitHub <ArrowUpRight size={15} /></a>}
        </nav>
      )}
      {info.demo && (
        <div id="demo" className="article-demo">
          <ProjectDemo demo={info.demo} />
        </div>
      )}
      <div className="article-copy">{content}</div>
      <div className="article-end flex items-center justify-between">
        <Link className="text-link" href="/writeups/"><ArrowLeft size={16} /> All write-ups</Link>
        {info.demo === "search" && info.source && <a className="text-link" href={info.source}>GitHub <ArrowUpRight size={15} /></a>}
        <a className="text-link" href="#article">Back to top <ArrowUp size={16} /></a>
      </div>
    </article>
  );
  return info.demo === "search" ? <DftLab>{article}</DftLab> : article;
}
