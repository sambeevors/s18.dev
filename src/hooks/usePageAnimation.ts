import { useReducedMotion } from "motion/react";

export function usePageAnimation() {
  const prefersReducedMotion = useReducedMotion();

  const pageMotionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
      };

  const cardMotionProps = (index: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.9 },
          animate: { opacity: 1, scale: 1 },
          transition: { duration: 0.3, delay: index * 0.1 },
        };

  return { pageMotionProps, cardMotionProps };
}
