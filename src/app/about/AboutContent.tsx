"use client";

import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";

const stats = [
  { label: "years experience", value: "10+" },
  { label: "end users served", value: "10M+" },
  { label: "acquisition", value: "1" },
];

const stack = {
  frontend: ["React", "Next.js", "React Native", "TypeScript"],
  styling: ["Tailwind", "SCSS", "PostCSS", "CSS"],
  backend: ["Node.js", "PostgreSQL", "Clickhouse", "SQL"],
  previously: ["PHP", "Laravel"],
};

const commits = [
  { hash: "2026", message: "Head of Platform - Music Vine & Uppbeat" },
  { hash: "2024", message: "Lead Frontend Developer - Music Vine & Uppbeat" },
  { hash: "2023", message: "Lead Software Engineer - MintStars" },
  { hash: "2022", message: "Senior Software Engineer - Fanhouse" },
  { hash: "2021", message: "Senior Software Developer - Parallax" },
  { hash: "2015", message: "Front-End Developer - Parallax" },
];

const featuredWork = [
  {
    name: "Static Dress",
    url: "https://staticdress.com",
    description: "Band website with cryptic puzzles and interactive teasers, est 2019",
  },
  {
    name: "Is This What I Look Like?",
    url: "https://isthiswhatilooklike.yourstruly.band",
    description: "Retro game EP promo with BTS and tour tickets",
  },
  {
    name: "Sonny Side Collectibles",
    url: "https://sonnysidecollectibles.com",
    description: "Personal trading cards and collectibles shop",
  },
];

export default function AboutContent() {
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
        <motion.div {...motionProps} className="flex flex-col space-y-12">
          {/* Header */}
          <div>
            <h1 className="text-title lowercase">
              <span className="text-muted-foreground">&lt;</span>
              About
              <span className="text-muted-foreground">&gt;</span>
            </h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              <span className="text-foreground">const</span> sam ={" "}
              <span className="text-code-yellow">
                &quot;Head of Platform&quot;
              </span>
              ;
            </p>
          </div>

          {/* Stats Grid */}
          <div>
            <h2 className="mb-4 text-sm text-muted-foreground">
              $ cat ~/stats.json
            </h2>
            <div className="grid max-w-2xl grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  {...cardMotionProps(index)}
                  className="border border-foreground p-4"
                >
                  <div className="text-2xl text-code-yellow sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground sm:text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h2 className="mb-4 text-sm text-muted-foreground">
              $ stack --current
            </h2>
            <div className="space-y-3 group">
              {Object.entries(stack).map(([category, items]) => (
                <div key={category} className={cn(
                  "flex flex-wrap gap-2",
                  {
                    "opacity-50 group-hover:opacity-100": category === 'previously'
                  }
                )}>
                  <span className="w-26 shrink-0 text-muted-foreground">
                    {category}:
                  </span>
                  {items.map((item, i) => (
                    <span key={item}>
                      <span className="text-code-yellow">{item}</span>
                      {i < items.length - 1 && (
                        <span className="text-muted-foreground">,</span>
                      )}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div className="max-w-2xl">
            <h2 className="mb-4 text-sm text-muted-foreground">
              $ cat ~/bio.txt
            </h2>
            <div className="space-y-4">
              <p>
                I build platforms that connect creators with music. At{" "}
                <a href="https://uppbeat.io" target="_blank" rel="noopener noreferrer" className="text-code-yellow hover:underline">Uppbeat and Music Vine</a>, I&apos;m shaping the tools that help millions of
                content creators and professionals find the perfect soundtrack
                for their work.
              </p>
              <p>
                I&apos;ve been through a startup acquisition, worked directly
                with artists to grow their online presence, and now lead teams
                making music and art accessible to everyone.
              </p>
              <p className="text-muted-foreground">
                When I&apos;m not coding, you&apos;ll find me hunting down rare
                trading cards or deep in an RTS campaign.
              </p>
            </div>
          </div>

          {/* Featured Work */}
          <div>
            <h2 className="mb-4 text-sm text-muted-foreground">
              $ ls ~/featured
            </h2>
            <div className="grid max-w-3xl gap-4 sm:grid-cols-3">
              {featuredWork.map((project) => (
                <a
                  key={project.name}
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border border-foreground p-4 transition-colors hover:border-code-yellow"
                >
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-code-yellow text-pretty">
                      {project.name}
                    </span>
                    <ExternalLink className="size-4 text-muted-foreground transition-colors group-hover:text-code-yellow" />
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              More projects on{" "}
              <a
                href="https://github.com/sambeevors"
                target="_blank"
                rel="noopener noreferrer"
                className="text-code-yellow hover:underline"
              >
                GitHub
              </a>
            </p>
          </div>

          {/* Career Timeline */}
          <div className="group">
            <h2 className="mb-4 text-sm text-muted-foreground">
              $ git log --oneline career
            </h2>
            <div className="space-y-2 font-mono">
              {commits.map((commit, index) => (
                <div
                  key={commit.hash}
                  className="flex gap-3 transition-opacity duration-300 opacity-(--opacity) group-hover:opacity-100"
                  style={{ '--opacity': 1 - (index * 0.8) / (commits.length - 1) } as React.CSSProperties}
                >
                  <span className="text-code-yellow">{commit.hash}</span>
                  <span>{commit.message}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
