"use client";

import { motion } from "framer-motion";
import { CldImage } from "next-cloudinary";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";

export default function Home() {
  return (
    <div className="relative h-full">
      <div className="relative mx-auto flex h-full w-full flex-col p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex min-h-0 flex-1 flex-col"
        >
          <CldImage
            alt="s18 logo"
            src="img/s18-logo-large"
            width={1920}
            height={1080}
            className="themed-logo mb-6 min-h-0 w-full md:max-w-[400px] flex-1 object-contain object-left xl:hidden"
            priority
          />

          <div className="flex shrink-0 flex-col space-y-4 pb-6">
          <p className="text-muted-foreground">
            <span className="text-foreground">$</span> whoami
          </p>

            <p className="text-muted-foreground mb-0 italic">Sam Beevors:</p>
            
            <h1 className="text-title lowercase">
            <TypeAnimation
              className="type text-2xl lowercase text-code-yellow sm:text-3xl lg:text-4xl"
              sequence={[
                "Developer",
                1000,
                "Strategist",
                1000,
                "UX Specialist",
                1000,
                "Platform Lead",
                1000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h1>

          {/* Bio */}
          <p className="text-muted-foreground text-pretty">
            <span className="text-foreground">&gt;</span> Building platforms that connect creators with music
          </p>

          {/* Stats */}
          <div className="flex flex-wrap gap-x-3 text-sm">
            <span className="text-code-yellow">10+ years</span>
            <span className="text-muted-foreground">|</span>
            <span className="text-code-yellow">10M+ users</span>
          </div>

          {/* Status */}
          <p className="text-muted-foreground mb-0">
            <span className="text-foreground">$</span> status
          </p>
          <p className="text-muted-foreground">
            <span className="text-foreground">&gt;</span> Head of platform @{" "}
            <a href="https://uppbeat.io" target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-muted-foreground underline-offset-4 hover:decoration-foreground text-pretty">Music Vine & Uppbeat</a>
          </p>

          <nav className="flex flex-col space-y-2 pt-4 font-mono">
            <Link
              href="/about"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="text-code-yellow">$</span> ~/about
            </Link>
            <Link
              href="/contact"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="text-code-yellow">$</span> ~/contact
            </Link>
          </nav>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
