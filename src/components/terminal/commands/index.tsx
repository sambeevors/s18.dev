import type { ReactNode } from "react";
import { infoCommands } from "./info";
import { navigationCommands } from "./navigation";
import { funCommands } from "./fun";
import { gameCommands } from "./games";

import type { TerminalPosition } from "../atoms";

export type CommandContext = {
  currentDirectory: string;
  setCurrentDirectory: (dir: string) => void;
  clearHistory: () => void;
  closeTerminal: () => void;
  navigate: (path: string) => void;
  theme: string;
  setTheme: (theme: string) => void;
  terminalPosition: TerminalPosition;
  setTerminalPosition: (position: TerminalPosition) => void;
};

export type CommandCategory = "info" | "navigation" | "preferences" | "fun" | "games" | "system";

export type Command = {
  name: string;
  description: string;
  category?: CommandCategory;
  usage?: string;
  examples?: string[];
  hidden?: boolean;
  execute: (args: string[], context: CommandContext) => ReactNode;
};

export const commandCategories: Record<CommandCategory, string> = {
  info: "Information",
  navigation: "Navigation",
  preferences: "Preferences",
  fun: "Fun",
  games: "Games",
  system: "System",
};

export const commands: Record<string, Command> = {
  ...infoCommands,
  ...navigationCommands,
  ...funCommands,
  ...gameCommands,
};

export function getCommandsByCategory(): Record<CommandCategory, Command[]> {
  const categorized: Record<CommandCategory, Command[]> = {
    info: [],
    navigation: [],
    preferences: [],
    fun: [],
    games: [],
    system: [],
  };

  Object.values(commands).forEach((cmd) => {
    if (!cmd.hidden) {
      const category = cmd.category ?? "system";
      categorized[category].push(cmd);
    }
  });

  return categorized;
}

export function executeCommand(
  input: string,
  context: CommandContext
): ReactNode {
  const parts = input.trim().split(/\s+/);
  const commandName = parts[0]?.toLowerCase() ?? "";
  const args = parts.slice(1);

  const command = commands[commandName];

  if (!command) {
    // Try to find similar commands
    const suggestions = Object.keys(commands).filter((cmd) => {
      // Simple similarity check: shares first 2 chars or levenshtein-like matching
      return cmd.startsWith(commandName.slice(0, 2)) ||
             commandName.startsWith(cmd.slice(0, 2));
    }).slice(0, 3);

    return (
      <div>
        <span className="text-error">
          Command not found: {commandName}
        </span>
        {suggestions.length > 0 && (
          <div className="mt-1 text-muted-foreground">
            Did you mean: {suggestions.map((s, i) => (
              <span key={s}>
                <span className="text-code-yellow">{s}</span>
                {i < suggestions.length - 1 && ", "}
              </span>
            ))}?
          </div>
        )}
        <div className="mt-1 text-muted-foreground">
          Type &apos;help&apos; for available commands.
        </div>
      </div>
    );
  }

  return command.execute(args, context);
}

export function getCommandSuggestions(partial: string): string[] {
  const lower = partial.toLowerCase();
  return Object.keys(commands)
    .filter((cmd) => cmd.startsWith(lower) && !commands[cmd]?.hidden)
    .sort();
}

export function getCommonPrefix(suggestions: string[]): string {
  if (suggestions.length === 0) return "";
  if (suggestions.length === 1) return suggestions[0] ?? "";

  let prefix = suggestions[0] ?? "";
  for (const suggestion of suggestions) {
    while (!suggestion.startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
    }
  }
  return prefix;
}
