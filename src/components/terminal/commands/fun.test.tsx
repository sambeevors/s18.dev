import { describe, expect, it } from "vitest";
import { isValidElement } from "react";
import { funCommands } from "./fun";
import { makeContext } from "./__helpers__/context";
import { THEMES } from "../atoms";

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

describe("theme command", () => {
  const theme = funCommands.theme!;

  it("shows usage + list when no args are provided, without changing theme", () => {
    const ctx = makeContext();
    const output = theme.execute([], ctx);
    const text = renderToText(output);
    expect(text).toContain("Usage: theme");
    THEMES.forEach((t) => expect(text).toContain(t));
    expect(ctx.setTheme).not.toHaveBeenCalled();
  });

  it("rejects an unknown theme and does not change it", () => {
    const ctx = makeContext();
    const output = theme.execute(["neon"], ctx);
    expect(renderToText(output)).toContain("Unknown theme");
    expect(ctx.setTheme).not.toHaveBeenCalled();
  });

  it("applies a known theme", () => {
    const ctx = makeContext();
    theme.execute(["crt"], ctx);
    expect(ctx.setTheme).toHaveBeenCalledWith("crt");
  });

  it("lowercases theme arg before validation", () => {
    const ctx = makeContext();
    theme.execute(["AMBER"], ctx);
    expect(ctx.setTheme).toHaveBeenCalledWith("amber");
  });
});

describe("layout command", () => {
  const layout = funCommands.layout!;

  it("shows usage + current position when no args are provided", () => {
    const ctx = makeContext({ terminalPosition: "right" });
    const output = layout.execute([], ctx);
    const text = renderToText(output);
    expect(text).toContain("Usage: layout");
    expect(text).toContain("right");
    expect(ctx.setTerminalPosition).not.toHaveBeenCalled();
  });

  it("rejects invalid positions", () => {
    const ctx = makeContext();
    const output = layout.execute(["middle"], ctx);
    expect(renderToText(output)).toContain("Invalid position");
    expect(ctx.setTerminalPosition).not.toHaveBeenCalled();
  });

  it("is a no-op when position matches current", () => {
    const ctx = makeContext({ terminalPosition: "right" });
    const output = layout.execute(["right"], ctx);
    expect(renderToText(output)).toContain("already on the right");
    expect(ctx.setTerminalPosition).not.toHaveBeenCalled();
  });

  it("moves terminal to the other side", () => {
    const ctx = makeContext({ terminalPosition: "right" });
    layout.execute(["left"], ctx);
    expect(ctx.setTerminalPosition).toHaveBeenCalledWith("left");
  });
});

describe("cowsay command", () => {
  const cowsay = funCommands.cowsay!;

  it("defaults to 'Moo!' when no message is provided", () => {
    const output = cowsay.execute([], makeContext());
    expect(renderToText(output)).toContain("Moo!");
  });

  it("joins args with a single space", () => {
    const output = cowsay.execute(["hello", "world"], makeContext());
    expect(renderToText(output)).toContain("hello world");
  });

  it("renders a top border matching message length + 2", () => {
    const output = cowsay.execute(["hi"], makeContext());
    const text = renderToText(output);
    // "hi" → length 2 → border of 4 dashes
    expect(text).toContain("----");
    expect(text).toContain("< hi >");
  });
});

describe("rm command (hidden easter egg)", () => {
  const rm = funCommands.rm!;

  it("returns the plot-armor message for rm -rf /", () => {
    const output = rm.execute(["-rf", "/"], makeContext());
    expect(renderToText(output)).toContain("plot armor");
  });

  it("returns a permission-denied error for any other args", () => {
    expect(renderToText(rm.execute(["somefile"], makeContext()))).toContain(
      "permission denied",
    );
    expect(renderToText(rm.execute(["-rf", "/home"], makeContext()))).toContain(
      "permission denied",
    );
  });
});

describe("sudo command (hidden)", () => {
  it("always returns the sudoers incident message", () => {
    const output = funCommands.sudo!.execute([], makeContext());
    expect(renderToText(output)).toContain("sudoers");
  });
});
