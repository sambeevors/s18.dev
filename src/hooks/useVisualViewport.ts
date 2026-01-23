"use client";

import { useCallback, useEffect, useState } from "react";

type VisualViewportState = {
  height: number;
  offsetTop: number;
} | null;

export function useVisualViewport() {
  const [viewport, setViewport] = useState<VisualViewportState>(null);

  const update = useCallback(() => {
    if (window.visualViewport) {
      setViewport({
        height: window.visualViewport.height,
        offsetTop: window.visualViewport.offsetTop,
      });
    }
  }, []);

  useEffect(() => {
    update();
    const vv = window.visualViewport;
    if (!vv) return;

    vv.addEventListener("resize", update);
    vv.addEventListener("scroll", update);

    return () => {
      vv.removeEventListener("resize", update);
      vv.removeEventListener("scroll", update);
    };
  }, [update]);

  return viewport;
}
