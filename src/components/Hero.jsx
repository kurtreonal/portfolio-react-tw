import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Clock, MapPin } from "lucide-react";
import FillButton from "./fx/FillButton";
import RollingLink from "./fx/RollingLink";
import Wipe from "./fx/Wipe";
import { useLoaded } from "../providers/Loader";
import { useSectionWipe } from "../providers/SectionWipe";
import { useLocalTime } from "../lib/useLocalTime";
import { usePrefersReducedMotion } from "../lib/media";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { SITE } from "../data/site";
import portrait from "../assets/myimg2.jpg";

// Seconds after the preloader starts lifting.
const D0 = 0.1;
const LINES = [
  { text: "Developer.", start: 0.05, indent: "" },
  { text: "Builder.", start: 0.2, indent: "pl-[12vw]" },
  { text: "Game maker.", start: 0.35, indent: "pl-[4vw]" },
];
const BACK_OUT = [0.34, 1.56, 0.64, 1];

/** Headline: every letter rises and straightens out of its line's mask. */
function Headline({ play }) {
  return (
    <span aria-hidden="true">
      {LINES.map((line) => {
        let n = -1; // letter position in the line, counting the space, for the stagger
        return (
          <span key={line.text} className={`block overflow-hidden pb-[0.08em] ${line.indent}`}>
            {line.text.split(" ").map((word, wi) => {
              if (wi > 0) n += 1;
              return (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {wi > 0 && "\u00A0"}
                  {[...word].map((ch, ci) => {
                    n += 1;
                    return (
                      <motion.span
                        key={ci}
                        className="inline-block will-change-transform"
                        initial={{ y: "112%", rotate: 8 }}
                        animate={play ? { y: "0%", rotate: 0 } : {}}
                        transition={{ duration: 1.15, ease: EASE_OUT, delay: D0 + line.start + n * 0.035 }}
                      >
                        {ch}
                      </motion.span>
                    );
                  })}
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}

const fadeUp = (play, delay) => ({
  initial: { opacity: 0, y: 32 },
  animate: play ? { opacity: 1, y: 0 } : {},
  transition: { duration: 1.1, ease: EASE_OUT, delay },
});

export default function Hero() {
  const loaded = useLoaded();
  const wipe = useSectionWipe();
  const reduced = usePrefersReducedMotion();
  const time = useLocalTime(SITE.timeZone);
  const title = useRef(null);
  const media = useRef(null);

  // Headline drifts up and fades as it leaves the top of the screen.
  const { scrollYProgress: exit } = useScroll({ target: title, offset: ["start start", "end start"] });
  const titleY = useTransform(exit, [0, 1], [0, -160]);
  const titleOpacity = useTransform(exit, [0, 1], [1, 0.1]);

  // Portrait parallaxes inside its frame.
  const { scrollYProgress: cover } = useScroll({ target: media, offset: ["start end", "end start"] });
  const imgY = useTransform(cover, [0, 1], ["-6%", "6%"]);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-paper px-5 pt-36 pb-12 text-ink md:px-12 md:pt-44 lg:px-16"
      aria-labelledby="hero-heading"
    >
      <motion.h1
        ref={title}
        id="hero-heading"
        style={{ y: titleY, opacity: titleOpacity }}
        aria-label="Developer. Builder. Game maker."
        className="font-display text-[clamp(44px,7.6vw,116px)] leading-[1.02] font-semibold tracking-[-0.045em] uppercase"
      >
        <Headline play={loaded} />
      </motion.h1>

      <div className="mt-2 flex flex-wrap items-end justify-between gap-12">
        <div className="flex max-w-[430px] flex-[1_1_320px] flex-col gap-10">
          <Wipe play={loaded} delay={D0 + 0.55} className="text-lg leading-[1.55] md:text-xl">
            I&apos;m Kurt, a developer from the Philippines building web systems people actually use, from patient charting to
            queue boards, and games when the lights go off.
          </Wipe>
          <motion.div {...fadeUp(loaded, D0 + 0.8)} className="flex items-center gap-6 font-mono text-xs tracking-[0.2em] uppercase">
            <FillButton tone="accent" href="#work" onClick={(e) => (e.preventDefault(), wipe("#work"))}>
              View work <ArrowDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
            </FillButton>
            <RollingLink href="#contact" className="border-b border-ink pb-1">
              Let&apos;s talk
            </RollingLink>
          </motion.div>
        </div>

        <div className="relative w-full md:-mr-12 md:w-auto md:flex-[0_1_560px] lg:-mr-16">
          <motion.div
            ref={media}
            className="relative aspect-[5/4] overflow-hidden bg-[#d9d5cd]"
            initial={reduced ? false : { clipPath: "inset(0 0 0 100%)" }}
            animate={loaded ? { clipPath: "inset(0 0 0 0%)" } : {}}
            transition={{ duration: 1.7, ease: EASE_QUART, delay: D0 + 0.3 }}
            data-cursor="Hello"
          >
            <motion.img
              src={portrait}
              alt="Portrait of Kurt Pascua"
              className="absolute -top-[8%] left-0 h-[116%] w-full object-cover object-[60%_40%]"
              style={{ y: imgY }}
            />
          </motion.div>
          <motion.div
            aria-hidden="true"
            className="absolute bottom-14 left-4 md:-left-[46px]"
            initial={{ scale: 0, rotate: -40 }}
            animate={loaded ? { scale: 1, rotate: 0 } : {}}
            transition={{ duration: 1, ease: BACK_OUT, delay: D0 + 1.3 }}
          >
            <div className="flex size-[92px] items-center justify-center rounded-full bg-accent font-mono text-[10px] tracking-[0.2em] transition-transform duration-[600ms] ease-[cubic-bezier(.34,1.56,.64,1)] hover:scale-[1.08] hover:-rotate-[14deg]">
              HELLO
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...fadeUp(loaded, D0 + 1)}
        className="mt-[72px] grid grid-cols-2 gap-6 border-t border-ink/15 pt-6 font-mono text-[11px] tracking-[0.08em] uppercase md:grid-cols-4"
      >
        <div className="flex flex-col gap-1">
          <span className="text-ink/60">Focus</span>
          <span>Web apps / Systems / Games</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-ink/60">Based in</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="size-[13px]" strokeWidth={2} aria-hidden="true" />
            {SITE.location}
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-ink/60">Local time</span>
          <span className="flex items-center gap-1.5 tabular-nums">
            <Clock className="size-[13px]" strokeWidth={2} aria-hidden="true" />
            {time} · {SITE.gmt}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-ink/60">Scroll</span>
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
            <ArrowDown className="size-3.5" strokeWidth={2} aria-hidden="true" />
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}
