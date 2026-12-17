import { ReactLenis } from "lenis/react";
import { usePrefersReducedMotion } from "../lib/media";
import { expoOut } from "../lib/easing";

const OPTIONS = {
  duration: 1.5,
  easing: expoOut,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
};

/** Lenis smooth scrolling for the whole page; native scrolling under reduced motion. */
export default function SmoothScroll({ children }) {
  const reduced = usePrefersReducedMotion();
  if (reduced) return children;
  return (
    <ReactLenis root options={OPTIONS}>
      {children}
    </ReactLenis>
  );
}
