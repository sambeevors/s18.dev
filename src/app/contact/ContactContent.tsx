"use client";

import { motion, useReducedMotion } from "motion/react";
import { Github, Linkedin } from "lucide-react";

const links = [
  {
    name: "github",
    url: "https://github.com/sambeevors",
    icon: Github,
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/sam-beevors-673a5b126/",
    icon: Linkedin,
  },
];

export default function ContactContent() {
  const prefersReducedMotion = useReducedMotion();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
      };

  const cardMotionProps = (index: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.3, delay: index * 0.1 },
        };

  return (
    <div className="relative">
      <div className="relative mx-auto flex min-h-screen-no-nav w-full flex-col p-6">
        <motion.div {...motionProps} className="flex flex-col space-y-8">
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
          <div>
            <h2 className="mb-4 text-sm text-muted-foreground">
              $ ls ~/links
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {links.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...cardMotionProps(index)}
                  className="group flex items-center gap-3 border border-foreground px-5 py-3 transition-colors hover:border-code-yellow"
                >
                  <link.icon className="size-5 text-muted-foreground transition-colors group-hover:text-code-yellow" />
                  <span className="font-mono">{link.name}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Terminal hint */}
          <p className="text-sm text-muted-foreground">
            Tip: Type{" "}
            <span className="text-code-yellow">&apos;contact&apos;</span> in the
            terminal for quick access
          </p>
        </motion.div>
      </div>
    </div>
  );
}
