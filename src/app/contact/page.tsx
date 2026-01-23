"use client";

import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";

const links = [
  {
    name: "github",
    url: "https://github.com/sambeevors",
    icon: Github,
    command: "open github",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/sam-beevors-673a5b126/",
    icon: Linkedin,
    command: "open linkedin",
  },
];

export default function Contact() {
  return (
    <div className="relative">
      <div className="relative mx-auto flex min-h-screen-no-nav w-full flex-col p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col space-y-8"
        >
          {/* Header */}
          <div>
            <h1 className="text-title lowercase">
              <span className="text-muted-foreground">&lt;</span>
              Contact
              <span className="text-muted-foreground">&gt;</span>
            </h1>
            <p className="mt-4 text-muted-foreground">
              Let&apos;s connect and build something great together.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            {links.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group flex items-center gap-3 border border-foreground px-6 py-4 transition-colors hover:bg-foreground hover:text-background"
              >
                <span className="text-muted-foreground group-hover:text-background/50">
                  $
                </span>
                <span className="font-mono">{link.command}</span>
                <link.icon className="ml-auto size-5" />
              </motion.a>
            ))}
          </div>

          {/* Terminal hint */}
          <p className="mt-8 text-sm text-muted-foreground">
            Tip: Type{" "}
            <span className="text-code-yellow">&apos;contact&apos;</span> in the
            terminal for quick access
          </p>
        </motion.div>
      </div>
    </div>
  );
}
