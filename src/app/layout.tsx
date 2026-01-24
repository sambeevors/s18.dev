import type { Metadata, Viewport } from "next";
import { PT_Mono } from "next/font/google";
import type { ReactNode } from "react";
import Nav from "../components/global/Nav";
import { Providers } from "../components/Providers";
import "./globals.css";

const ptMono = PT_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "s18.dev | Sam Beevors",
    template: "%s | s18.dev",
  },
  description: "Head of Platform at Music Vine & Uppbeat. Building products serving 10M+ users since 2015.",
  keywords: ["Sam Beevors", "Head of Platform", "Software Engineer", "React", "Next.js", "TypeScript"],
  authors: [{ name: "Sam Beevors", url: "https://s18.dev" }],
  creator: "Sam Beevors",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://s18.dev",
    siteName: "s18.dev",
    title: "s18.dev | Sam Beevors",
    description: "Head of Platform at Music Vine & Uppbeat. Building products serving 10M+ users since 2015.",
  },
  twitter: {
    card: "summary_large_image",
    title: "s18.dev | Sam Beevors",
    description: "Head of Platform at Music Vine & Uppbeat. Building products serving 10M+ users since 2015.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    apple: "/apple-touch-icon.png",
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#000000",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sam Beevors",
  url: "https://s18.dev",
  jobTitle: "Head of Platform",
  worksFor: {
    "@type": "Organization",
    name: "Music Vine & Uppbeat",
  },
  sameAs: [
    "https://github.com/sambeevors",
    "https://www.linkedin.com/in/sam-beevors-673a5b126/",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={ptMono.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative flex h-dvh flex-col overflow-hidden bg-background font-mono text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:outline focus:outline-2 focus:outline-primary"
        >
          Skip to main content
        </a>
        <Nav />
        <Providers>
          <main id="main-content" className="flex flex-1 flex-col">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
