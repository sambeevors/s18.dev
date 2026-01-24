import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Sam Beevors. Connect on GitHub and LinkedIn.",
  openGraph: {
    title: "Contact | s18.dev",
    description: "Get in touch with Sam Beevors. Connect on GitHub and LinkedIn.",
    url: "https://s18.dev/contact",
    siteName: "s18.dev",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Contact | s18.dev",
    description: "Get in touch with Sam Beevors. Connect on GitHub and LinkedIn.",
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
