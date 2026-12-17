import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { ArrowUpRight } from "lucide-react";
import RollingLink from "./fx/RollingLink";
import { useLoaded } from "../providers/Loader";
import { useSectionWipe } from "../providers/SectionWipe";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { NAV, NUMERALS, SITE, SOCIALS } from "../data/site";


const STAIR = ["ml-0", "ml-4", "ml-8", "ml-12"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const loaded = useLoaded();
  const wipe = useSectionWipe();

  return (
    <>
      {/* Sits at the top of the hero and scrolls away with it. */}
      <motion.nav
        className="absolute top-0 left-0 z-50 flex w-full items-start justify-between px-5 py-6 font-mono text-[11px] tracking-[0.08em] text-ink uppercase md:px-12 md:py-8 lg:px-16"
        aria-label="Main"
        initial={{ opacity: 0, y: -28 }}
        animate={loaded ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: EASE_OUT, delay: 0.45 }}
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            wipe("#home");
          }}
          className="flex flex-col font-display text-lg leading-[0.85] font-semibold tracking-[-0.02em] uppercase md:text-2xl"
          aria-label={`${SITE.name}, back to top`}
        >
          <span className="block">{SITE.first}</span>
          <span className="block">{SITE.last}</span>
        </a>

        <div className="hidden flex-col gap-1.5 md:flex">
          {NAV.map((item, i) => (
            <span key={item.href} className="block">
              <RollingLink href={item.href} prefix={NUMERALS[i]} className={STAIR[i]}>
                {item.label}
              </RollingLink>
            </span>
          ))}
        </div>

        <div className="hidden flex-col gap-1.5 lg:flex">
          {SOCIALS.map((s, i) => (
            <span key={s.label} className="block">
              <RollingLink href={s.href} prefix={NUMERALS[i]} className={STAIR[i]}>
                {s.label}
              </RollingLink>
            </span>
          ))}
        </div>

        <div className="hidden w-[220px] flex-col items-end gap-1.5 text-right md:flex">
          <span className="block">
            <span className="flex items-center justify-end gap-2 text-ink/65">
              <span className="h-[7px] w-[7px] animate-pulse-dot rounded-full bg-accent" /> Open to work
            </span>
          </span>
          <span className="block">
            <RollingLink href={`mailto:${SITE.email}`}>{SITE.email}</RollingLink>
          </span>
          <span className="block">
            <RollingLink href="#contact">
              <span className="flex items-center gap-1.5">
                Start a project <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
              </span>
            </RollingLink>
          </span>
        </div>
      </motion.nav>

      {/* The menu toggle stays reachable on small screens after the nav scrolls away. */}
      <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="fixed top-5 right-4 z-[61] flex h-11 w-11 items-center justify-center text-paper mix-blend-difference md:hidden"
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

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function MobileMenu({ open, onClose }) {
  const lenis = useLenis();
  const wipe = useSectionWipe();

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
    setTimeout(() => wipe(href), 350);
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
                  <span className="inline-flex items-center gap-1">
                    {s.label} <ArrowUpRight className="size-3" aria-hidden="true" />
                  </span>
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
