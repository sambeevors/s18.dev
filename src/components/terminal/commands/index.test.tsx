import { describe, expect, it } from "vitest";
import { isValidElement } from "react";
import {
  commands,
  executeCommand,
  getCommandSuggestions,
  getCommandsByCategory,
  getCommonPrefix,
} from "./index";
import { makeContext } from "./__helpers__/context";

const renderToText = (node: unknown): string => {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(renderToText).join("");
  if (isValidElement(node)) {
    const children = (node.props as { children?: unknown }).children;
    return renderToText(children);
  }
  return "";
};

describe("executeCommand", () => {
  it("routes to a registered command", () => {
    const ctx = makeContext();
    const output = executeCommand("whoami", ctx);
    expect(renderToText(output)).toContain("guest");
  });

  it("lowercases the command name", () => {
    const ctx = makeContext();
    const output = executeCommand("WHOAMI", ctx);
    expect(renderToText(output)).toContain("guest");
  });

  it("trims whitespace and splits args", () => {
    const ctx = makeContext();
    const output = executeCommand("   cowsay   hello   world  ", ctx);
    expect(renderToText(output)).toContain("hello world");
  });

  it("returns an error JSX for unknown commands", () => {
    const ctx = makeContext();
    const output = executeCommand("zzznotacommand", ctx);
    expect(renderToText(output)).toContain("Command not found");
  });

  it("shows 'Did you mean' suggestions when prefix matches", () => {
    const ctx = makeContext();
    const output = executeCommand("hel", ctx);
    const text = renderToText(output);
    expect(text).toContain("Command not found");
    expect(text).toContain("help");
  });

  it("handles empty input as an unknown command", () => {
    const ctx = makeContext();
    const output = executeCommand("", ctx);
    expect(renderToText(output)).toContain("Command not found");
  });
});

describe("getCommandSuggestions", () => {
  it("filters commands by case-insensitive prefix", () => {
    const upper = getCommandSuggestions("HE");
    const lower = getCommandSuggestions("he");
    expect(upper).toEqual(lower);
    expect(lower).toContain("help");
  });

  it("excludes hidden commands", () => {
    const all = getCommandSuggestions("");
    expect(all).not.toContain("sudo");
    expect(all).not.toContain("rm");
    expect(all).not.toContain("vim");
  });

  it("returns results sorted alphabetically", () => {
    const suggestions = getCommandSuggestions("");
    const sorted = [...suggestions].sort();
    expect(suggestions).toEqual(sorted);
  });

  it("returns an empty array when nothing matches", () => {
    expect(getCommandSuggestions("zzznope")).toEqual([]);
  });
});

describe("getCommonPrefix", () => {
  it("returns empty string for empty input", () => {
    expect(getCommonPrefix([])).toBe("");
  });

  it("returns the only element when given one suggestion", () => {
    expect(getCommonPrefix(["theme"])).toBe("theme");
  });

  it("returns the shared prefix when suggestions overlap", () => {
    expect(getCommonPrefix(["theme", "themes"])).toBe("theme");
    expect(getCommonPrefix(["contact", "cowsay", "clear"])).toBe("c");
  });

  it("returns empty string when no overlap", () => {
    expect(getCommonPrefix(["abc", "xyz"])).toBe("");
  });
});

describe("getCommandsByCategory", () => {
  it("excludes hidden commands from all categories", () => {
    const buckets = getCommandsByCategory();
    const allNames = Object.values(buckets)
      .flat()
      .map((c) => c.name);
    expect(allNames).not.toContain("sudo");
    expect(allNames).not.toContain("rm");
    expect(allNames).not.toContain("vim");
  });

  it("every visible command appears in exactly one category", () => {
    const buckets = getCommandsByCategory();
    const visibleCount = Object.values(commands).filter((c) => !c.hidden).length;
    const bucketedCount = Object.values(buckets).flat().length;
    expect(bucketedCount).toBe(visibleCount);
  });

  it("returns all defined category keys", () => {
    const buckets = getCommandsByCategory();
    expect(Object.keys(buckets).sort()).toEqual([
      "fun",
      "games",
      "info",
      "navigation",
      "preferences",
      "system",
    ]);
  });
});
