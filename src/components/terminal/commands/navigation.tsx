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

export const getAvailablePages = (): string[] => {
  return Object.values(pages).map(p => p.toLowerCase());
};

export const getSimilarPages = (target: string): string[] => {
  const available = getAvailablePages();
  return available.filter(page =>
    page.startsWith(target.slice(0, 2)) ||
    target.startsWith(page.slice(0, 2)) ||
    page.includes(target) ||
    target.includes(page)
  );
};

export const navigationCommands: Record<string, Command> = {
  ls: {
    name: "ls",
    description: "List available pages",
    category: "navigation",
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
    category: "navigation",
    usage: "cd <page>",
    examples: ["cd about", "cd contact", "cd ~", "cd home"],
    execute: (args: string[], context: CommandContext) => {
      const target = args[0]?.toLowerCase();

      if (!target) {
        return (
          <div className="space-y-1">
            <span className="text-muted-foreground">
              Usage: cd &lt;page&gt;
            </span>
            <div className="text-muted-foreground">
              Available pages: {getAvailablePages().map((p, i) => (
                <span key={p}>
                  <span className="text-code-yellow">{p}</span>
                  {i < getAvailablePages().length - 1 && ", "}
                </span>
              ))}
            </div>
          </div>
        );
      }

      const resolvedPath = pageAliases[target] ?? `/${target}`;

      if (!pages[resolvedPath]) {
        const similar = getSimilarPages(target);
        return (
          <div>
            <span className="text-error">
              cd: no such directory: {target}
            </span>
            {similar.length > 0 && (
              <div className="mt-1 text-muted-foreground">
                Did you mean: {similar.map((p, i) => (
                  <span key={p}>
                    <span className="text-code-yellow">{p}</span>
                    {i < similar.length - 1 && ", "}
                  </span>
                ))}?
              </div>
            )}
            <div className="mt-1 text-muted-foreground">
              Available pages: {getAvailablePages().join(", ")}
            </div>
          </div>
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
    category: "navigation",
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
    category: "navigation",
    execute: (_args: string[], context: CommandContext) => {
      context.clearHistory();
      return null;
    },
  },
};
