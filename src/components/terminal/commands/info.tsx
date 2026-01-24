import type { Command } from "./index";
import { commands, commandCategories, getCommandsByCategory } from "./index";

const HelpCommand = ({ commandName }: { commandName?: string }) => {
  // Show detailed help for a specific command
  if (commandName) {
    const cmd = commands[commandName];
    if (!cmd) {
      return (
        <span className="text-error">
          No help available for: {commandName}
        </span>
      );
    }

    return (
      <div className="space-y-2">
        <div>
          <span className="text-code-yellow">{cmd.name}</span>
          <span className="text-muted-foreground"> - {cmd.description}</span>
        </div>
        {cmd.usage && (
          <div>
            <span className="text-muted-foreground">Usage: </span>
            <span className="text-foreground">{cmd.usage}</span>
          </div>
        )}
        {cmd.examples && cmd.examples.length > 0 && (
          <div>
            <div className="text-muted-foreground">Examples:</div>
            {cmd.examples.map((example, i) => (
              <div key={i} className="ml-2 text-code-yellow">
                $ {example}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Show all commands grouped by category
  const categorized = getCommandsByCategory();

  return (
    <div className="space-y-3">
      <div className="text-code-yellow">Available commands:</div>
      {(Object.entries(categorized) as [keyof typeof commandCategories, Command[]][])
        .filter(([, cmds]) => cmds.length > 0)
        .map(([category, cmds]) => (
          <div key={category}>
            <div className="text-muted-foreground text-sm mb-1">
              {commandCategories[category]}
            </div>
            <div className="grid gap-1 ml-2">
              {cmds.map((cmd) => (
                <div key={cmd.name}>
                  <span className="text-code-yellow">
                    {cmd.usage ?? cmd.name}
                  </span>
                  <span className="text-muted-foreground"> - {cmd.description}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      <div className="text-muted-foreground text-sm mt-2">
        Type &apos;help &lt;command&gt;&apos; for detailed help on a specific command.
      </div>
    </div>
  );
};

export const infoCommands: Record<string, Command> = {
  help: {
    name: "help",
    description: "List all available commands",
    category: "info",
    usage: "help [command]",
    examples: ["help", "help theme", "help cd"],
    execute: (args) => <HelpCommand commandName={args[0]} />,
  },

  about: {
    name: "about",
    description: "Learn about me",
    category: "info",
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
    category: "info",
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
    category: "info",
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
