import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { usePrefersReducedMotion } from "../lib/media";
import { SITE } from "../data/site";

const STRIP = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const REVEAL_AT = 2640; // ms: the panel starts lifting (80% of its 3.3s run)
const DONE_AT = 3300; // ms: the panel is gone

/**
 * Full-screen intro. A 00→100 counter climbs from the bottom-right corner to
 * the top while its digits roll (the ones digit spins ten times for every step
 * of the tens), then the panel lifts away. All timing lives in index.css.
 */
export default function Preloader({ onReveal, onDone }) {
  const lenis = useLenis();
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  useEffect(() => {
    const reveal = setTimeout(() => onReveal?.(), reduced ? 0 : REVEAL_AT);
    const done = setTimeout(() => onDone?.(), reduced ? 0 : DONE_AT);
    return () => {
      clearTimeout(reveal);
      clearTimeout(done);
    };
  }, [reduced, onReveal, onDone]);

  return (
    <div
      className="pre pointer-events-none fixed inset-0 z-[10000] bg-ink text-paper [--pre-pad:24px] md:[--pre-pad:28px]"
      role="status"
      aria-label="Loading"
    >
      <div className="pre-tag absolute top-[var(--pre-pad)] left-5 flex flex-col gap-1 font-mono text-[11px] tracking-[0.15em] uppercase md:left-16">
        <span>{SITE.name}</span>
        <span className="text-paper/55">Portfolio ©{new Date().getFullYear()}</span>
      </div>

      <div
        className="pre-num absolute right-5 bottom-[var(--pre-pad)] flex font-display text-[clamp(80px,10vw,150px)] leading-none font-semibold tracking-[-0.04em] md:right-16"
        aria-hidden="true"
      >
        <span className="pre-digit pre-hund">
          <span className="flex flex-col">
            <span className="block h-[1em]">1</span>
          </span>
        </span>
        {["pre-tens", "pre-ones"].map((roll) => (
          <span key={roll} className="pre-digit w-[0.72em]">
            <span className={`pre-strip ${roll}`}>
              {STRIP.map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
