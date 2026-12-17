import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useIsTouch, usePrefersReducedMotion } from "../../lib/media";
import { EASE_QUART } from "../../lib/easing";

const POINTS = 22;

/**
 * Global cursor layer:
 * 1. An ink ribbon that trails the pointer, drawn on a canvas with
 *    mix-blend-difference so it inverts over dark and light sections alike.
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
    let target = { x: 0, y: 0 };
    let head = { x: 0, y: 0 };
    let started = false;
    let raf;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMove = (e) => {
      target = { x: e.clientX, y: e.clientY };
      mx.set(e.clientX);
      my.set(e.clientY);
      if (!started) {
        started = true;
        head = { ...target };
        pts.forEach((p) => Object.assign(p, target));
      }
      const hit = e.target.closest?.("[data-cursor]");
      setLabel(hit ? hit.getAttribute("data-cursor") : null);
    };

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (started) {
        head.x += (target.x - head.x) * 0.3;
        head.y += (target.y - head.y) * 0.3;
        pts[0].x = head.x;
        pts[0].y = head.y;
        for (let i = 1; i < POINTS; i++) {
          pts[i].x += (pts[i - 1].x - pts[i].x) * 0.42;
          pts[i].y += (pts[i - 1].y - pts[i].y) * 0.42;
        }
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < POINTS - 1; i++) {
          const prev = pts[i - 1];
          const cur = pts[i];
          const next = pts[i + 1];
          const t = Math.pow(1 - i / POINTS, 1.2);
          ctx.beginPath();
          if (i === 1) ctx.moveTo(prev.x, prev.y);
          else ctx.moveTo((prev.x + cur.x) / 2, (prev.y + cur.y) / 2);
          ctx.quadraticCurveTo(cur.x, cur.y, (cur.x + next.x) / 2, (cur.y + next.y) / 2);
          ctx.lineWidth = 2.2 * t;
          ctx.strokeStyle = `rgba(255,255,255,${t})`;
          ctx.stroke();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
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
