import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About",
  description: "Head of Platform at Music Vine & Uppbeat with 10+ years experience building products serving 10M+ users.",
  openGraph: {
    title: "About | s18.dev",
    description: "Head of Platform at Music Vine & Uppbeat with 10+ years experience building products serving 10M+ users.",
    url: "https://s18.dev/about",
    siteName: "s18.dev",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About | s18.dev",
    description: "Head of Platform at Music Vine & Uppbeat with 10+ years experience building products serving 10M+ users.",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
