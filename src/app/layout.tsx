import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "@fontsource-variable/source-serif-4/standard.css";
import "@fontsource-variable/source-serif-4/standard-italic.css";
import "./globals.css";
import "./print.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { profile } from "@/lib/portfolio";
import { canonicalUrl, siteUrl } from "@/lib/site-url";

const title = "Stanley Neoh — Quant Developer & Researcher";
const description =
  "Stanley Neoh, quant developer in Singapore. Project stories, interactive explanations and lessons from building games, desktop apps and C++ systems.";
const canonical = canonicalUrl("/");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || `http://localhost:${process.env.PORT || "3000"}`),
  alternates: canonical ? { canonical } : undefined,
  title,
  description,
  authors: [{ name: profile.fullName }],
  openGraph: {
    title, description, url: canonical, type: "profile", firstName: "Stanley", lastName: "Neoh",
  },
  twitter: { card: "summary_large_image", title, description },
};

const readTheme = `try{
  const theme=localStorage.getItem('theme');
  if(theme==='dark'||(!theme&&matchMedia('(prefers-color-scheme: dark)').matches))
    document.documentElement.dataset.theme='dark';
}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: readTheme }} /></head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" className="shell">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
