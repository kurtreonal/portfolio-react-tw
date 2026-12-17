import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SplitText from "./fx/SplitText";
import FillButton from "./fx/FillButton";
import RollingLink from "./fx/RollingLink";
import { useLoaded } from "../providers/Loader";
import { useScrollTo } from "../lib/useScrollTo";
import { useLocalTime } from "../lib/useLocalTime";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { SITE } from "../data/site";
import portrait from "../assets/myimg2.jpg";

export default function Hero() {
  const loaded = useLoaded();
  const scrollTo = useScrollTo();
  const time = useLocalTime(SITE.timeZone);
  const ref = useRef(null);
  const media = useRef(null);

  // Headline drifts up and fades as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  // Portrait parallaxes inside its frame.
  const { scrollYProgress: mediaProgress } = useScroll({ target: media, offset: ["start end", "end start"] });
  const imgY = useTransform(mediaProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-svh w-full flex-col overflow-hidden bg-paper pt-28 pb-12 text-ink md:pt-36" aria-labelledby="hero-heading">
      <div className="flex w-full flex-col px-5 md:px-12 lg:px-16">
        <motion.h1 id="hero-heading" style={{ y: titleY, opacity: titleOpacity }} className="relative">
          <SplitText
            text={"Developer.\nBuilder.\nGame maker."}
            by="char"
            play={loaded}
            delay={0.25}
            stagger={0.03}
            className="block font-display text-[clamp(2.4rem,9.6vw,9.5rem)] leading-[1.02] font-semibold tracking-[-0.04em] uppercase"
            lineClassName="[&:nth-child(2)]:pl-[12vw] [&:nth-child(3)]:pl-[4vw]"
          />
        </motion.h1>

        <div className="mt-10 flex w-full flex-col gap-10 md:mt-16 md:flex-row md:items-end md:justify-between lg:mt-20">
          <div className="order-2 flex flex-col md:order-1 md:max-w-[420px]">
            <SplitText
              as="p"
              text="I'm Kurt, a developer from the Philippines building web systems people actually use, from patient charting to queue boards, and games when the lights go off."
              play={loaded}
              delay={0.9}
              stagger={0.018}
              className="text-lg leading-relaxed md:text-xl"
            />
            <motion.div
              className="mt-10 flex items-center gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={loaded ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 1.3 }}
            >
              <FillButton onClick={() => scrollTo("#work")}>View work</FillButton>
              <RollingLink href="#contact" className="border-b border-ink pb-1 font-mono text-xs tracking-[0.2em] uppercase">
                Let&apos;s talk
              </RollingLink>
            </motion.div>
          </div>

          <motion.div
            ref={media}
            className="relative order-1 aspect-[5/4] w-full md:order-2 md:w-[42vw] md:max-w-[620px] md:-mr-12 lg:-mr-16"
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={loaded ? { clipPath: "inset(0 0 0 0%)" } : {}}
            transition={{ duration: 1.4, ease: EASE_QUART, delay: 0.55 }}
            data-cursor="Hello"
          >
            <div className="absolute inset-0 overflow-hidden">
              <motion.img
                src={portrait}
                alt="Portrait of Kurt Pascua"
                className="absolute -top-[15%] left-0 h-[130%] w-full object-cover"
                style={{ y: imgY }}
                initial={{ scale: 1.25 }}
                animate={loaded ? { scale: 1 } : {}}
                transition={{ duration: 1.8, ease: EASE_QUART, delay: 0.55 }}
              />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-2 gap-6 border-t border-ink/15 pt-6 font-mono text-[11px] tracking-wider uppercase md:mt-24 md:grid-cols-4"
          initial={{ opacity: 0 }}
          animate={loaded ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
        >
          <div className="flex flex-col gap-1">
            <span className="opacity-50">Focus</span>
            <span>Web apps / Systems / Games</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="opacity-50">Based in</span>
            <span>{SITE.location}</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="opacity-50">Local time</span>
            <span className="tabular-nums">
              {time} · {SITE.gmt}
            </span>
          </div>
          <div className="flex flex-col gap-1 md:items-end">
            <span className="opacity-50">Scroll</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
