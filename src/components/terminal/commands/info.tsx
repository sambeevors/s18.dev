import type { Command } from "./index";

export const infoCommands: Record<string, Command> = {
  help: {
    name: "help",
    description: "List all available commands",
    execute: () => (
      <div className="space-y-2">
        <div className="text-code-yellow">Available commands:</div>
        <div className="grid gap-1">
          <div>
            <span className="text-code-yellow">help</span>
            <span className="text-muted-foreground">
              {" "}
              - List all commands
            </span>
          </div>
          <div>
            <span className="text-code-yellow">about</span>
            <span className="text-muted-foreground">
              {" "}
              - Learn about me
            </span>
          </div>
          <div>
            <span className="text-code-yellow">skills</span>
            <span className="text-muted-foreground">
              {" "}
              - View tech stack
            </span>
          </div>
          <div>
            <span className="text-code-yellow">contact</span>
            <span className="text-muted-foreground">
              {" "}
              - Get in touch
            </span>
          </div>
          <div>
            <span className="text-code-yellow">ls</span>
            <span className="text-muted-foreground">
              {" "}
              - List available pages
            </span>
          </div>
          <div>
            <span className="text-code-yellow">cd &lt;page&gt;</span>
            <span className="text-muted-foreground">
              {" "}
              - Navigate to page
            </span>
          </div>
          <div>
            <span className="text-code-yellow">pwd</span>
            <span className="text-muted-foreground">
              {" "}
              - Show current page
            </span>
          </div>
          <div>
            <span className="text-code-yellow">clear</span>
            <span className="text-muted-foreground">
              {" "}
              - Clear terminal
            </span>
          </div>
          <div>
            <span className="text-code-yellow">neofetch</span>
            <span className="text-muted-foreground">
              {" "}
              - System info
            </span>
          </div>
          <div>
            <span className="text-code-yellow">cowsay &lt;msg&gt;</span>
            <span className="text-muted-foreground">
              {" "}
              - ASCII cow
            </span>
          </div>
          <div>
            <span className="text-code-yellow">matrix</span>
            <span className="text-muted-foreground">
              {" "}
              - Matrix effect
            </span>
          </div>
          <div>
            <span className="text-code-yellow">theme &lt;name&gt;</span>
            <span className="text-muted-foreground">
              {" "}
              - Change theme (default, crt, amber, pink)
            </span>
          </div>
          <div>
            <span className="text-code-yellow">exit</span>
            <span className="text-muted-foreground">
              {" "}
              - Close terminal
            </span>
          </div>
          <div>
            <span className="text-code-yellow">history</span>
            <span className="text-muted-foreground">
              {" "}
              - Show command history
            </span>
          </div>
          <div>
            <span className="text-code-yellow">wordle</span>
            <span className="text-muted-foreground">
              {" "}
              - Play Wordle game
            </span>
          </div>
        </div>
      </div>
    ),
  },

  about: {
    name: "about",
    description: "Learn about me",
    execute: () => (
      <div className="space-y-2">
        <div className="text-code-yellow">$ cat ~/about.txt</div>
        <div className="space-y-2">
          <p>
            Hey! I&apos;m Sam, <span className="text-code-yellow">Head of Platform</span> at{" "}
            <a href="https://uppbeat.io" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Music Vine & Uppbeat</a> with 10+ years in the industry.
          </p>
          <p>
            I build teams, architect systems, and ship products serving 10M+ users.
            My background spans design, development, and everything in between.
          </p>
          <p className="text-muted-foreground">
            Type &apos;skills&apos; to see my tech stack, or &apos;contact&apos; to get in touch.
          </p>
        </div>
      </div>
    ),
  },

  skills: {
    name: "skills",
    description: "View tech stack",
    execute: () => (
      <div className="space-y-2">
        <div className="text-code-yellow">$ stack --current</div>
        <div className="grid gap-2">
          <div>
            <span className="text-muted-foreground">frontend:</span>{" "}
            <span className="text-code-yellow">React</span>,{" "}
            <span className="text-code-yellow">Next.js</span>,{" "}
            <span className="text-code-yellow">React Native</span>,{" "}
            <span className="text-code-yellow">TypeScript</span>
          </div>
          <div>
            <span className="text-muted-foreground">styling:</span>{" "}
            <span className="text-code-yellow">Tailwind</span>,{" "}
            <span className="text-code-yellow">SCSS</span>,{" "}
            <span className="text-code-yellow">PostCSS</span>,{" "}
            <span className="text-code-yellow">CSS</span>
          </div>
          <div>
            <span className="text-muted-foreground">backend:</span>{" "}
            <span className="text-code-yellow">Node.js</span>,{" "}
            <span className="text-code-yellow">PostgreSQL</span>,{" "}
            <span className="text-code-yellow">Clickhouse</span>,{" "}
            <span className="text-code-yellow">SQL</span>
          </div>
          <div>
            <span className="text-muted-foreground">previously:</span>{" "}
            <span className="text-code-yellow">PHP</span>,{" "}
            <span className="text-code-yellow">Laravel</span>
          </div>
        </div>
      </div>
    ),
  },

  contact: {
    name: "contact",
    description: "Get in touch",
    execute: () => (
      <div className="space-y-2">
        <div className="text-code-yellow">$ cat ~/contact.txt</div>
        <div className="space-y-1">
          <a
            href="https://github.com/sambeevors"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-code-yellow"
          >
            <span className="text-muted-foreground">github:</span>{" "}
            github.com/sambeevors
          </a>
          <a
            href="https://www.linkedin.com/in/sam-beevors-673a5b126/"
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:text-code-yellow"
          >
            <span className="text-muted-foreground">linkedin:</span>{" "}
            linkedin.com/in/sam-beevors
          </a>
        </div>
      </div>
    ),
  },
};
