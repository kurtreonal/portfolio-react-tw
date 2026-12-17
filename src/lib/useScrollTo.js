import { useCallback } from "react";
import { useLenis } from "lenis/react";
import { expoOut } from "./easing";

/** Smooth-scroll to a selector/element/number through Lenis, with a native fallback. */
export function useScrollTo() {
  const lenis = useLenis();
  return useCallback(
    (target, options = {}) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.6, easing: expoOut, ...options });
        return;
      }
      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "smooth" });
      } else {
        const el = typeof target === "string" ? document.querySelector(target) : target;
        el?.scrollIntoView({ behavior: "smooth" });
      }
    },
    [lenis],
  );
}
