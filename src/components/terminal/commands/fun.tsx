"use client";

import { useEffect, useState } from "react";
import { useAtomValue } from "jotai";
import type { Command, CommandContext } from "./index";
import { commandHistoryAtom } from "../atoms";

const ASCII_LOGO = `
     _  ___        _
 ___/ |( _ )    __| | _____   __
/ __| |/ _ \\   / _\` |/ _ \\ \\ / /
\\__ \\ | (_) | | (_| |  __/\\ V /
|___/_|\\___/   \\__,_|\\___| \\_/
`;

const MatrixEffect = () => {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789@#$%^&*";
    const interval = setInterval(() => {
      const newLine = Array.from(
        { length: 40 },
        () => chars[Math.floor(Math.random() * chars.length)]
      ).join("");
      setLines((prev) => [...prev.slice(-10), newLine]);
    }, 100);

    const timeout = setTimeout(() => {
      clearInterval(interval);
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="font-mono text-xs text-success">
      {lines.map((line, i) => (
        <div key={i} style={{ opacity: (i + 1) / lines.length }}>
          {line}
        </div>
      ))}
      <div className="mt-2 text-muted-foreground">
        [Matrix effect ended after 3 seconds]
      </div>
    </div>
  );
};

const HistoryDisplay = () => {
  const commandHistory = useAtomValue(commandHistoryAtom);

  if (commandHistory.length === 0) {
    return <span className="text-muted-foreground">No commands in history</span>;
  }

  return (
    <div className="space-y-1">
      {commandHistory.map((cmd, i) => (
        <div key={i}>
          <span className="text-muted-foreground mr-2">{i + 1}</span>
          {cmd}
        </div>
      ))}
    </div>
  );
};

export const funCommands: Record<string, Command> = {
  sysinfo: {
    name: "sysinfo",
    description: "System info",
    category: "system",
    execute: (_args, context) => (
      <div className="flex gap-4">
        <pre className="text-code-yellow text-xs">{ASCII_LOGO}</pre>
        <div className="space-y-1 text-sm">
          <div>
            <span className="text-code-yellow">guest</span>
            <span className="text-muted-foreground">@</span>
            <span className="text-code-yellow">s18.dev</span>
          </div>
          <div className="text-muted-foreground">-----------</div>
          <div>
            <span className="text-code-yellow">OS:</span> s18.dev v1.0
          </div>
          <div>
            <span className="text-code-yellow">Host:</span> Next.js 15
          </div>
          <div>
            <span className="text-code-yellow">Kernel:</span> React 19
          </div>
          <div>
            <span className="text-code-yellow">Shell:</span> Terminal v1.0
          </div>
          <div>
            <span className="text-code-yellow">Theme:</span> {context.theme}
          </div>
        </div>
      </div>
    ),
  },

  cowsay: {
    name: "cowsay",
    description: "ASCII cow",
    category: "fun",
    usage: "cowsay [message]",
    examples: ["cowsay Hello!", "cowsay Moo!"],
    execute: (args: string[]) => {
      const message = args.join(" ") || "Moo!";
      const border = "-".repeat(message.length + 2);
      return (
        <pre className="text-sm">
          {` ${border}\n`}
          {`< ${message} >\n`}
          {` ${border}\n`}
          {`        \\   ^__^\n`}
          {`         \\  (oo)\\_______\n`}
          {`            (__)\\       )\\/\\\n`}
          {`                ||----w |\n`}
          {`                ||     ||\n`}
        </pre>
      );
    },
  },

  matrix: {
    name: "matrix",
    description: "Matrix effect",
    category: "fun",
    execute: () => <MatrixEffect />,
  },

  theme: {
    name: "theme",
    description: "Change theme",
    category: "preferences",
    usage: "theme <name>",
    examples: ["theme crt", "theme amber", "theme pink", "theme light", "theme default"],
    execute: (args: string[], context: CommandContext) => {
      const themeName = args[0]?.toLowerCase();
      const themes = ["default", "crt", "amber", "pink", "light"];

      if (!themeName) {
        return (
          <div className="space-y-1">
            <div className="text-muted-foreground">
              Usage: theme &lt;name&gt;
            </div>
            <div>
              Available themes:{" "}
              {themes.map((t, i) => (
                <span key={t}>
                  <span className={t === context.theme ? "text-code-yellow" : "text-foreground"}>{t}</span>
                  {t === context.theme && <span className="text-muted-foreground"> (current)</span>}
                  {i < themes.length - 1 && ", "}
                </span>
              ))}
            </div>
          </div>
        );
      }

      if (!themes.includes(themeName)) {
        return (
          <span className="text-error">
            Unknown theme: {themeName}. Available: {themes.join(", ")}
          </span>
        );
      }

      context.setTheme(themeName);
      return (
        <span className="text-code-yellow">
          Theme changed to {themeName}
        </span>
      );
    },
  },

  // Secret/fun commands
  sudo: {
    name: "sudo",
    description: "Run as root",
    category: "fun",
    hidden: true,
    execute: () => (
      <span className="text-error">
        guest is not in the sudoers file. This incident will be reported.
      </span>
    ),
  },

  rm: {
    name: "rm",
    description: "Remove files",
    category: "fun",
    hidden: true,
    execute: (args: string[]) => {
      if (args.includes("-rf") && args.includes("/")) {
        return (
          <span className="text-code-yellow">
            Nice try. System protected by plot armor.
          </span>
        );
      }
      return (
        <span className="text-error">
          rm: permission denied
        </span>
      );
    },
  },

  vim: {
    name: "vim",
    description: "Text editor",
    category: "fun",
    hidden: true,
    execute: () => (
      <div className="space-y-1">
        <div>You are now trapped in vim...</div>
        <div className="text-muted-foreground">
          (Just kidding. Type &apos;exit&apos; or press Escape to close the terminal)
        </div>
      </div>
    ),
  },

  exit: {
    name: "exit",
    description: "Close terminal",
    category: "system",
    execute: (_args: string[], context: CommandContext) => {
      setTimeout(() => context.closeTerminal(), 100);
      return <span className="text-muted-foreground">Closing terminal...</span>;
    },
  },

  whoami: {
    name: "whoami",
    description: "Current user",
    category: "system",
    execute: () => <span>guest</span>,
  },

  date: {
    name: "date",
    description: "Current date",
    category: "system",
    execute: () => <span>{new Date().toString()}</span>,
  },

  history: {
    name: "history",
    description: "Show command history",
    category: "system",
    execute: () => <HistoryDisplay />,
  },

  layout: {
    name: "layout",
    description: "Change terminal position",
    category: "preferences",
    usage: "layout <left|right>",
    examples: ["layout left", "layout right"],
    execute: (args: string[], context: CommandContext) => {
      const position = args[0]?.toLowerCase();
      const positions = ["left", "right"] as const;

      if (!position) {
        return (
          <div className="space-y-1">
            <div className="text-muted-foreground">
              Usage: layout &lt;left|right&gt;
            </div>
            <div>
              Current position:{" "}
              <span className="text-code-yellow">{context.terminalPosition}</span>
            </div>
          </div>
        );
      }

      if (!positions.includes(position as "left" | "right")) {
        return (
          <span className="text-error">
            Invalid position: {position}. Use &apos;left&apos; or &apos;right&apos;.
          </span>
        );
      }

      if (position === context.terminalPosition) {
        return (
          <span className="text-muted-foreground">
            Terminal is already on the {position}
          </span>
        );
      }

      context.setTerminalPosition(position as "left" | "right");
      return (
        <span className="text-code-yellow">
          Terminal moved to {position}
        </span>
      );
    },
  },
};
