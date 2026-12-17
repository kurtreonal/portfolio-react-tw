import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import RollingLink from "./fx/RollingLink";
import { useLoaded } from "../providers/Loader";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { useScrollTo } from "../lib/useScrollTo";
import { NAV, NUMERALS, SITE, SOCIALS } from "../data/site";

/** Slides its child up from a mask once the preloader has gone. */
function Reveal({ children, i = 0, className = "" }) {
  const loaded = useLoaded();
  return (
    <span className={`-mx-3 block overflow-hidden px-3 ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: loaded ? "0%" : "110%" }}
        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.5 + i * 0.06 }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const STAIR = ["ml-0", "ml-4", "ml-8", "ml-12"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrollTo = useScrollTo();

  return (
    <>
      <nav
        className="fixed top-0 left-0 z-50 flex w-full items-start justify-between px-5 py-6 text-paper mix-blend-difference md:px-12 md:py-8 lg:px-16"
        aria-label="Main"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo(0);
          }}
          className="flex flex-col font-display text-lg leading-[0.85] font-semibold tracking-tight uppercase md:text-2xl"
          aria-label={`${SITE.name}, back to top`}
        >
          <Reveal i={0}>{SITE.first}</Reveal>
          <Reveal i={1}>{SITE.last}</Reveal>
        </a>

        <div className="hidden flex-col gap-1 font-mono text-[11px] tracking-wider uppercase md:flex">
          {NAV.map((item, i) => (
            <Reveal key={item.href} i={i + 2}>
              <RollingLink href={item.href} prefix={NUMERALS[i]} className={STAIR[i]}>
                {item.label}
              </RollingLink>
            </Reveal>
          ))}
        </div>

        <div className="hidden flex-col gap-1 font-mono text-[11px] tracking-wider uppercase lg:flex">
          {SOCIALS.map((s, i) => (
            <Reveal key={s.label} i={i + 3}>
              <RollingLink href={s.href} prefix={NUMERALS[i]} className={STAIR[i]}>
                {s.label}
              </RollingLink>
            </Reveal>
          ))}
        </div>

        <div className="hidden w-[220px] flex-col items-end gap-1 text-right font-mono text-[11px] tracking-wider uppercase md:flex">
          <Reveal i={4}>
            <span className="flex items-center justify-end gap-2 opacity-60">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-accent" /> Open to work
            </span>
          </Reveal>
          <Reveal i={5}>
            <RollingLink href={`mailto:${SITE.email}`}>{SITE.email}</RollingLink>
          </Reveal>
          <Reveal i={6}>
            <RollingLink href="#contact">Start a project ↗</RollingLink>
          </Reveal>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="relative z-[61] flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span
            className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-quart ${open ? "rotate-45" : "-translate-y-1"}`}
          />
          <span
            className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-quart ${open ? "-rotate-45" : "translate-y-1"}`}
          />
        </button>
      </nav>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }) {
  const lenis = useLenis();
  const scrollTo = useScrollTo();

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis, onClose]);

  const go = (href) => (e) => {
    e.preventDefault();
    onClose();
    setTimeout(() => scrollTo(href === "#home" ? 0 : href), 350);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-5 pt-28 pb-8 text-paper md:hidden"
          initial={{ clipPath: "circle(0% at 92% 6%)" }}
          animate={{ clipPath: "circle(150% at 92% 6%)" }}
          exit={{ clipPath: "circle(0% at 92% 6%)" }}
          transition={{ duration: 0.8, ease: EASE_QUART }}
        >
          <ul className="flex flex-col gap-2">
            {NAV.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <motion.a
                  href={item.href}
                  onClick={go(item.href)}
                  className="flex items-baseline gap-3 font-display text-5xl font-semibold tracking-tight uppercase"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  exit={{ y: "110%" }}
                  transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 + i * 0.06 }}
                >
                  <span className="font-serif text-xl italic">{NUMERALS[i]}</span>
                  {item.label}
                </motion.a>
              </li>
            ))}
          </ul>
          <motion.div
            className="flex flex-col gap-4 font-mono text-xs tracking-wider uppercase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label} ↗
                </a>
              ))}
            </div>
            <a href={`mailto:${SITE.email}`} className="opacity-60">
              {SITE.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
