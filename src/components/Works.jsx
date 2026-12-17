import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import ProjectCard from "./ProjectCard";
import MoreWork from "./MoreWork";
import { FEATURED } from "../data/projects";
import { EASE_OUT } from "../lib/easing";

export default function Works() {
  const ref = useRef(null);

  // Giant watermark slides sideways with the section.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["10%", "-40%"]);

  // The list leans with scroll speed, then springs back upright.
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skewY = useTransform(velocity, [-2500, 0, 2500], [-3, 0, 3], { clamp: true });

  return (
    <section id="work" ref={ref} className="relative w-full overflow-hidden bg-ink pt-28 pb-24 text-paper md:pt-40" aria-labelledby="work-heading">
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-[18%] left-0 font-display text-[32vw] leading-none font-bold tracking-tight whitespace-nowrap opacity-[0.035] select-none"
      >
        WORK WORK
      </motion.div>

      <h2 id="work-heading" className="relative mx-auto w-full max-w-[1500px] px-5 font-display text-[clamp(1.4rem,4vw,3.4rem)] font-semibold tracking-tight uppercase md:px-12 lg:px-16">
        <div className="flex items-end justify-between overflow-hidden border-b border-current pb-4 md:pb-8">
          <motion.span
            className="flex items-center gap-[0.3em]"
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          >
            <span>Selected</span>
            <span className="text-outline">W</span>
            <span className="-ml-[0.3em]">ork</span>
          </motion.span>
          <motion.span
            className="pb-1 font-mono text-xs tracking-widest opacity-60"
            initial={{ y: "100%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.1 }}
          >
            ({String(FEATURED.length).padStart(2, "0")}) 2025 — 2026
          </motion.span>
        </div>
      </h2>

      <div style={{ perspective: 1500 }} className="relative mt-16 w-full md:mt-28">
        <motion.div style={{ skewY }} className="mx-auto flex w-full max-w-[1500px] flex-col gap-28 md:gap-48 lg:gap-60">
          {FEATURED.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </motion.div>
      </div>

      <MoreWork />
    </section>
  );
}
