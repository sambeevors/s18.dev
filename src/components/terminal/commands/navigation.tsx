import type { Command, CommandContext } from "./index";

const pages: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/contact": "Contact",
};

const pageAliases: Record<string, string> = {
  home: "/",
  about: "/about",
  contact: "/contact",
  "~": "/",
  "..": "/",
};

export const navigationCommands: Record<string, Command> = {
  ls: {
    name: "ls",
    description: "List available pages",
    execute: (_args: string[], context: CommandContext) => (
      <div className="space-y-1">
        <div className="text-code-yellow">$ ls ~/pages</div>
        <div className="flex flex-wrap gap-4">
          {Object.entries(pages).map(([path, name]) => (
            <span
              key={path}
              className={
                context.currentDirectory === path
                  ? "text-code-yellow"
                  : "text-foreground"
              }
            >
              {name.toLowerCase()}/
            </span>
          ))}
        </div>
      </div>
    ),
  },

  cd: {
    name: "cd",
    description: "Navigate to page",
    execute: (args: string[], context: CommandContext) => {
      const target = args[0]?.toLowerCase();

      if (!target) {
        return (
          <span className="text-muted-foreground">
            Usage: cd &lt;page&gt; (e.g., cd about)
          </span>
        );
      }

      const resolvedPath = pageAliases[target] ?? `/${target}`;

      if (!pages[resolvedPath]) {
        return (
          <span className="text-red-400">
            cd: no such directory: {target}
          </span>
        );
      }

      // Navigate using Next.js router
      context.navigate(resolvedPath);
      context.setCurrentDirectory(resolvedPath);

      return (
        <span className="text-muted-foreground">
          Navigating to {pages[resolvedPath]}...
        </span>
      );
    },
  },

  pwd: {
    name: "pwd",
    description: "Show current page",
    execute: (_args: string[], context: CommandContext) => (
      <div>
        <span className="text-muted-foreground">
          {context.currentDirectory}
        </span>
      </div>
    ),
  },

  clear: {
    name: "clear",
    description: "Clear terminal",
    execute: (_args: string[], context: CommandContext) => {
      context.clearHistory();
      return null;
    },
  },
};
