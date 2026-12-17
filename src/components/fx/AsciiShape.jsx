import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../../lib/media";

const CHARS = ".,-~:;=!*#$@";
const COLS = 72;
const ROWS = 40;

/**
 * A torus rendered as ASCII characters in a <pre>. It spins on its own, tilts
 * toward the cursor anywhere over `trackRef` (or its own box), and only
 * renders while on screen.
 */
export default function AsciiShape({ className = "", trackRef }) {
  const wrap = useRef(null);
  const pre = useRef(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = trackRef?.current ?? wrap.current;
    let A = 1, B = 0;
    let tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
    let visible = false;
    let raf;
    let last = 0;

    const render = () => {
      const out = new Array(COLS * ROWS).fill(" ");
      const z = new Float32Array(COLS * ROWS);
      const ca = Math.cos(A + tiltY), sa = Math.sin(A + tiltY);
      const cb = Math.cos(B + tiltX), sb = Math.sin(B + tiltX);
      for (let j = 0; j < 6.28; j += 0.07) {
        const ct = Math.cos(j), st = Math.sin(j);
        for (let i = 0; i < 6.28; i += 0.02) {
          const sp = Math.sin(i), cp = Math.cos(i);
          const h = ct + 2;
          const D = 1 / (sp * h * sa + st * ca + 5);
          const t = sp * h * ca - st * sa;
          const x = Math.floor(COLS / 2 + 30 * D * (cp * h * cb - t * sb));
          const y = Math.floor(ROWS / 2 + 20 * D * (cp * h * sb + t * cb));
          const o = x + COLS * y;
          const N = Math.floor(8 * ((st * sa - sp * ct * ca) * cb - sp * ct * sa - st * ca - cp * ct * sb));
          if (y >= 0 && y < ROWS && x >= 0 && x < COLS && D > z[o]) {
            z[o] = D;
            out[o] = CHARS[Math.max(0, N)];
          }
        }
      }
      let s = "";
      for (let r = 0; r < ROWS; r++) s += out.slice(r * COLS, (r + 1) * COLS).join("") + "\n";
      pre.current.textContent = s;
    };

    const loop = (t) => {
      raf = requestAnimationFrame(loop);
      if (!visible || t - last < 50) return;
      last = t;
      tiltX += (targetX - tiltX) * 0.08;
      tiltY += (targetY - tiltY) * 0.08;
      A += 0.035;
      B += 0.018;
      render();
    };

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 2.4;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * 2.4;
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    io.observe(el);
    render();
    if (!reduced) raf = requestAnimationFrame(loop);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced, trackRef]);

  return (
    <div ref={wrap} aria-hidden="true" className={`flex cursor-crosshair items-center justify-center font-mono ${className}`}>
      <pre ref={pre} className="m-0 text-[7px] leading-[1.1] [font-variant-ligatures:none] sm:text-[8px] md:text-[10px]" />
    </div>
  );
}
