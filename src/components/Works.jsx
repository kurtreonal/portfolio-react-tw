import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import ProjectCard from "./ProjectCard";
import MoreWork from "./MoreWork";
import { FEATURED } from "../data/projects";
import { useScrollSkew } from "../lib/useScrollSkew";
import { EASE_OUT } from "../lib/easing";

export default function Works() {
  const ref = useRef(null);

  // Giant watermark drifts sideways while the section crosses the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["-14%", "8%"]);

  // The list leans with scroll speed, then settles upright.
  const skewY = useScrollSkew();

  return (
    <section id="work" ref={ref} className="relative w-full overflow-hidden bg-ink pt-28 pb-24 text-paper md:pt-36 md:pb-30" aria-labelledby="work-heading">
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-[220px] -left-[4%] font-display text-[30vw] leading-none font-bold whitespace-nowrap text-paper/[0.035] select-none"
      >
        WORK WORK
      </motion.div>

      <motion.h2
        id="work-heading"
        className="relative mx-5 flex items-end justify-between border-b border-paper pb-5 font-display text-[clamp(24px,3.6vw,52px)] font-semibold tracking-[-0.02em] uppercase md:mx-12 md:pb-7 lg:mx-16"
        initial={{ opacity: 0, y: 64 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1, ease: EASE_OUT }}
      >
        <span>
          Selected <span className="text-outline">W</span>ork
        </span>
        <span className="pb-1 font-mono text-xs font-normal tracking-[0.15em] text-paper/55">
          ({String(FEATURED.length).padStart(2, "0")}) 2025 — 2026
        </span>
      </motion.h2>

      <motion.div style={{ skewY, transformOrigin: "center top" }} className="relative mt-20 flex flex-col gap-32 md:mt-28 md:gap-[200px]">
        {FEATURED.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </motion.div>

      <MoreWork />
    </section>
  );
}
