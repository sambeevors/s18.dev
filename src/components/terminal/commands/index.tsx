import type { ReactNode } from "react";
import { infoCommands } from "./info";
import { navigationCommands } from "./navigation";
import { funCommands } from "./fun";
import { gameCommands } from "./games";

export type CommandContext = {
  currentDirectory: string;
  setCurrentDirectory: (dir: string) => void;
  clearHistory: () => void;
  closeTerminal: () => void;
  navigate: (path: string) => void;
  theme: string;
  setTheme: (theme: string) => void;
};

export type Command = {
  name: string;
  description: string;
  execute: (args: string[], context: CommandContext) => ReactNode;
};

export const commands: Record<string, Command> = {
  ...infoCommands,
  ...navigationCommands,
  ...funCommands,
  ...gameCommands,
};

export function executeCommand(
  input: string,
  context: CommandContext
): ReactNode {
  const parts = input.trim().split(/\s+/);
  const commandName = parts[0]?.toLowerCase() ?? "";
  const args = parts.slice(1);

  const command = commands[commandName];

  if (!command) {
    return (
      <span className="text-red-400">
        Command not found: {commandName}. Type &apos;help&apos; for available
        commands.
      </span>
    );
  }

  return command.execute(args, context);
}

export function getCommandSuggestions(partial: string): string[] {
  const lower = partial.toLowerCase();
  return Object.keys(commands).filter((cmd) => cmd.startsWith(lower));
}
