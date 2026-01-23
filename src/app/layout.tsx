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
  title: "s18.dev",
  description: "Pushing the boundaries of digital since 2015",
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

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={ptMono.variable} suppressHydrationWarning>
      <body className="relative flex h-dvh flex-col overflow-hidden bg-background font-mono text-foreground antialiased">
        <Nav />
        <Providers>
          <main className="flex flex-1 flex-col">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
