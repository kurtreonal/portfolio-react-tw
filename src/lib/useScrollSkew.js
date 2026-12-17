import { useScroll, useSpring, useTransform, useVelocity } from "motion/react";

/** Scroll speed as an eased skew in degrees (about ±3), settling back to 0 at rest. */
export function useScrollSkew(max = 3) {
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  return useTransform(velocity, [-2500, 0, 2500], [-max, 0, max], { clamp: true });
}
