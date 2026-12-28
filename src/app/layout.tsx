import type { Metadata } from "next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import "./print.css";
import { profile } from "@/lib/portfolio";
import { publicPath } from "@/lib/public-path";

const title = "Stanley Neoh — Quant Developer & Researcher";
const description =
  "Stanley Neoh’s portfolio of quantitative research and C++ engineering. Joining Citadel Securities’ D1 Asia team in 2027. Previously at WorldQuant.";
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const siteUrl = process.env.SITE_URL || (domain && `https://${domain}`);
const canonical = siteUrl ? new URL(publicPath("/"), siteUrl).href : undefined;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl || `http://localhost:${process.env.PORT || "3000"}`),
  alternates: canonical ? { canonical } : undefined,
  title,
  description,
  authors: [{ name: profile.fullName }],
  openGraph: {
    title,
    description,
    url: canonical,
    type: "profile",
    firstName: "Stanley",
    lastName: "Neoh",
  },
  twitter: { card: "summary_large_image", title, description },
};

const readTheme = `try{if(localStorage.getItem('theme')==='dark')document.documentElement.dataset.theme='dark'}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: readTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
