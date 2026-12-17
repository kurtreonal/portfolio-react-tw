import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useIsTouch } from "../../lib/media";

const SPRING = { stiffness: 150, damping: 15, mass: 0.1 };

/** Pulls its child toward the cursor by `strength` of the offset, then springs back. */
export default function Magnetic({ children, strength = 0.3, className = "inline-block" }) {
  const ref = useRef(null);
  const touch = useIsTouch();
  const x = useSpring(useMotionValue(0), SPRING);
  const y = useSpring(useMotionValue(0), SPRING);

  if (touch) return <div className={className}>{children}</div>;

  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} className={className} style={{ x, y }} onMouseMove={move} onMouseLeave={reset}>
      {children}
    </motion.div>
  );
}
