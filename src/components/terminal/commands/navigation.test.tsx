import { describe, expect, it } from "vitest";
import { isValidElement } from "react";
import {
  getAvailablePages,
  getSimilarPages,
  navigationCommands,
} from "./navigation";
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

describe("getAvailablePages", () => {
  it("returns lowercase page names", () => {
    const pages = getAvailablePages();
    expect(pages).toContain("home");
    expect(pages).toContain("about");
    expect(pages).toContain("contact");
    pages.forEach((p) => expect(p).toBe(p.toLowerCase()));
  });
});

describe("getSimilarPages", () => {
  it("matches by shared 2-char prefix", () => {
    expect(getSimilarPages("abxyz")).toContain("about");
  });

  it("matches when target starts with a page prefix", () => {
    expect(getSimilarPages("ho")).toContain("home");
  });

  it("matches by substring in either direction", () => {
    expect(getSimilarPages("bou")).toContain("about");
    expect(getSimilarPages("contactpage")).toContain("contact");
  });

  it("returns empty array for a clearly unrelated target", () => {
    expect(getSimilarPages("zzzz")).toEqual([]);
  });
});

describe("cd command", () => {
  const cd = navigationCommands.cd!;

  it("shows usage and available pages when no args are provided", () => {
    const ctx = makeContext();
    const output = cd.execute([], ctx);
    const text = renderToText(output);
    expect(text).toContain("Usage: cd");
    expect(text).toContain("about");
    expect(ctx.navigate).not.toHaveBeenCalled();
    expect(ctx.setCurrentDirectory).not.toHaveBeenCalled();
  });

  it("navigates to a page via a direct alias", () => {
    const ctx = makeContext();
    cd.execute(["about"], ctx);
    expect(ctx.navigate).toHaveBeenCalledWith("/about");
    expect(ctx.setCurrentDirectory).toHaveBeenCalledWith("/about");
  });

  it("navigates to home via ~", () => {
    const ctx = makeContext();
    cd.execute(["~"], ctx);
    expect(ctx.navigate).toHaveBeenCalledWith("/");
    expect(ctx.setCurrentDirectory).toHaveBeenCalledWith("/");
  });

  it("navigates to home via 'home'", () => {
    const ctx = makeContext();
    cd.execute(["home"], ctx);
    expect(ctx.navigate).toHaveBeenCalledWith("/");
  });

  it("lowercases the target", () => {
    const ctx = makeContext();
    cd.execute(["ABOUT"], ctx);
    expect(ctx.navigate).toHaveBeenCalledWith("/about");
  });

  it("returns an error and does not navigate for unknown pages", () => {
    const ctx = makeContext();
    const output = cd.execute(["nowhere"], ctx);
    const text = renderToText(output);
    expect(text).toContain("no such directory");
    expect(ctx.navigate).not.toHaveBeenCalled();
    expect(ctx.setCurrentDirectory).not.toHaveBeenCalled();
  });
});

describe("pwd command", () => {
  it("renders the current directory from context", () => {
    const ctx = makeContext({ currentDirectory: "/about" });
    const output = navigationCommands.pwd!.execute([], ctx);
    expect(renderToText(output)).toContain("/about");
  });
});

describe("clear command", () => {
  it("calls clearHistory and returns null", () => {
    const ctx = makeContext();
    const output = navigationCommands.clear!.execute([], ctx);
    expect(ctx.clearHistory).toHaveBeenCalledOnce();
    expect(output).toBeNull();
  });
});
