import { describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useKonamiCode } from "./useKonamiCode";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

const press = (code: string) => {
  act(() => {
    window.dispatchEvent(new KeyboardEvent("keydown", { code }));
  });
};

const pressSequence = (codes: string[]) => {
  codes.forEach(press);
};

describe("useKonamiCode", () => {
  it("activates after the full correct sequence", () => {
    const onActivate = vi.fn();
    const { result, unmount } = renderHook(() => useKonamiCode(onActivate));

    pressSequence(KONAMI);

    expect(onActivate).toHaveBeenCalledTimes(1);
    expect(result.current.isActivated).toBe(true);
    unmount();
  });

  it("does not activate on a partial sequence", () => {
    const onActivate = vi.fn();
    const { result, unmount } = renderHook(() => useKonamiCode(onActivate));

    pressSequence(KONAMI.slice(0, 5));

    expect(onActivate).not.toHaveBeenCalled();
    expect(result.current.isActivated).toBe(false);
    unmount();
  });

  it("re-anchors on the last 10 keys so a recovered sequence still activates", () => {
    const onActivate = vi.fn();
    const { unmount } = renderHook(() => useKonamiCode(onActivate));

    // noise + full valid sequence as the last 10 keys
    pressSequence(["KeyZ", "Space", ...KONAMI]);

    expect(onActivate).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("ignores keys after activation", () => {
    const onActivate = vi.fn();
    const { unmount } = renderHook(() => useKonamiCode(onActivate));

    pressSequence(KONAMI);
    expect(onActivate).toHaveBeenCalledTimes(1);

    pressSequence(KONAMI);
    expect(onActivate).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("reset() clears state and allows re-activation", () => {
    const onActivate = vi.fn();
    const { result, unmount } = renderHook(() => useKonamiCode(onActivate));

    pressSequence(KONAMI);
    expect(result.current.isActivated).toBe(true);

    act(() => {
      result.current.reset();
    });
    expect(result.current.isActivated).toBe(false);

    pressSequence(KONAMI);
    expect(onActivate).toHaveBeenCalledTimes(2);
    unmount();
  });
});
