import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useIsTouch, usePrefersReducedMotion } from "../../lib/media";
import { EASE_QUART } from "../../lib/easing";

const POINTS = 20;

/**
 * Global cursor layer:
 * 1. A ribbon that trails the pointer, drawn on a canvas with
 *    mix-blend-difference so it inverts over dark and light sections alike,
 *    and cleared as soon as it catches up with a resting cursor.
 * 2. A label bubble that appears over any element with data-cursor="Label".
 * Disabled on touch devices and when reduced motion is requested.
 */
export default function Cursor() {
  const touch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  if (touch || reduced) return null;
  return <CursorLayer />;
}

function CursorLayer() {
  const canvasRef = useRef(null);
  const [label, setLabel] = useState(null);
  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 500, damping: 40, mass: 0.4 });
  const y = useSpring(my, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const pts = Array.from({ length: POINTS }, () => ({ x: 0, y: 0 }));
    const mouse = { x: 0, y: 0 };
    let started = false;
    let dpr = 1;
    let raf = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    };

    // Runs only while the ribbon is moving; stops once it has caught up.
    const draw = () => {
      pts[0].x += (mouse.x - pts[0].x) * 0.3;
      pts[0].y += (mouse.y - pts[0].y) * 0.3;
      for (let i = 1; i < POINTS; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * 0.4;
        pts[i].y += (pts[i - 1].y - pts[i].y) * 0.4;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const tail = pts[POINTS - 1];
      // At rest every point piles onto the cursor: clear rather than leave a dot.
      if (Math.hypot(mouse.x - tail.x, mouse.y - tail.y) < 3) {
        raf = 0;
        return;
      }
      ctx.lineCap = "round";
      ctx.strokeStyle = "#fff";
      for (let i = 1; i < POINTS - 1; i++) {
        const t = 1 - i / POINTS;
        ctx.lineWidth = 12 * t + 0.5;
        ctx.globalAlpha = Math.min(1, t * 1.4);
        ctx.beginPath();
        ctx.moveTo((pts[i - 1].x + pts[i].x) / 2, (pts[i - 1].y + pts[i].y) / 2);
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, (pts[i].x + pts[i + 1].x) / 2, (pts[i].y + pts[i + 1].y) / 2);
        ctx.stroke();
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!started) {
        started = true;
        pts.forEach((p) => Object.assign(p, mouse));
      }
      if (!raf) raf = requestAnimationFrame(draw);
      const hit = e.target.closest?.("[data-cursor]");
      setLabel(hit ? hit.getAttribute("data-cursor") : null);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [mx, my]);

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[9998] mix-blend-difference" aria-hidden="true">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999]"
        style={{ x, y }}
      >
        <AnimatePresence>
          {label && (
            <motion.div
              key="label"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE_QUART }}
              className="-mt-12 -ml-12 flex h-24 w-24 items-center justify-center rounded-full bg-accent font-mono text-[10px] tracking-[0.2em] text-ink uppercase"
            >
              {label}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
