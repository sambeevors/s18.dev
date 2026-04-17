import { vi } from "vitest";
import type { CommandContext } from "../index";

export function makeContext(overrides: Partial<CommandContext> = {}): CommandContext {
  return {
    currentDirectory: "/",
    setCurrentDirectory: vi.fn(),
    clearHistory: vi.fn(),
    closeTerminal: vi.fn(),
    navigate: vi.fn(),
    theme: "default",
    setTheme: vi.fn(),
    terminalPosition: "right",
    setTerminalPosition: vi.fn(),
    ...overrides,
  };
}
