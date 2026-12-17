import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE_QUART } from "../lib/easing";
import { usePrefersReducedMotion } from "../lib/media";
import { SITE } from "../data/site";

const STOPS = [0, 7, 23, 41, 58, 74, 89, 100];
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** One digit as a vertical strip of 0–9 that rolls to the current value. */
function DigitRoller({ digit, hidden }) {
  return (
    <span className="relative flex h-[1em] w-[0.62em] overflow-hidden leading-none">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: hidden ? "1em" : `${-Number(digit)}em` }}
        transition={{ duration: 0.45, ease: EASE_QUART }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="flex h-[1em] items-center justify-center">
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Full-screen intro: a rolling-digit counter travels down the right edge as it
 * counts to 100, then the panel slides up and away.
 */
export default function Preloader({ onReveal, onDone }) {
  const lenis = useLenis();
  const reduced = usePrefersReducedMotion();
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const value = STOPS[step];

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    lenis?.stop();
    return () => lenis?.start();
  }, [lenis]);

  useEffect(() => {
    const wait = reduced ? 60 : step === 0 ? 500 : 280 + Math.random() * 220;
    const id = setTimeout(() => {
      if (step < STOPS.length - 1) setStep(step + 1);
      else {
        setLeaving(true);
        onReveal?.();
      }
    }, wait);
    return () => clearTimeout(id);
  }, [step, reduced, onReveal]);

  const padded = String(value).padStart(3, " ");
  const progress = value / 100;

  return (
    <motion.div
      className="fixed inset-0 z-[10000] overflow-hidden bg-ink text-paper"
      initial={{ y: "0%" }}
      animate={{ y: leaving ? "-100%" : "0%" }}
      transition={{ duration: 1.2, ease: EASE_QUART, delay: leaving ? 0.15 : 0 }}
      onAnimationComplete={() => leaving && onDone?.()}
      aria-live="polite"
      aria-label={`Loading ${value}%`}
    >
      <div className="absolute top-0 left-0 flex flex-col p-6 font-mono text-[10px] tracking-[0.2em] uppercase sm:p-8 md:p-12 md:text-xs">
        <span>{SITE.name}</span>
        <span className="opacity-50">Portfolio ©{new Date().getFullYear()}</span>
      </div>

      <div className="absolute bottom-0 left-0 hidden p-6 font-mono text-[10px] tracking-[0.2em] uppercase opacity-50 sm:block sm:p-8 md:p-12 md:text-xs">
        Developer · Builder · Game maker
      </div>

      <motion.div
        className="absolute right-0 flex px-6 py-6 font-display text-[22vw] leading-none font-medium tracking-tighter tabular-nums sm:px-8 md:px-12 md:py-10 md:text-[11vw]"
        initial={false}
        animate={{ top: `${progress * 100}%`, y: `${-progress * 100}%` }}
        transition={{ duration: 0.45, ease: EASE_QUART }}
      >
        {[...padded].map((d, i) => (
          <DigitRoller key={i} digit={d === " " ? 0 : d} hidden={d === " "} />
        ))}
        <span className="ml-2 self-start pt-[0.1em] font-mono text-[0.18em] tracking-normal opacity-60">%</span>
      </motion.div>

      <motion.div
        className="absolute bottom-0 left-0 h-[3px] bg-accent"
        initial={false}
        animate={{ width: `${value}%` }}
        transition={{ duration: 0.45, ease: EASE_QUART }}
      />
    </motion.div>
  );
}
