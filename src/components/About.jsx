import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Wipe from "./fx/Wipe";
import { EASE_OUT } from "../lib/easing";

const SKILLS = [
  {
    title: "Web development",
    items: ["React & Tailwind CSS", "JavaScript", "HTML & CSS", "Responsive, animated interfaces"],
  },
  {
    title: "Systems & data",
    items: ["PHP", "MySQL & database design", "Records, queue & charting systems", "Dashboards & admin panels"],
  },
  {
    title: "Games & beyond",
    items: ["Godot & GDScript", "Ren'Py & Unity", "Java", "Python & AI tooling"],
  },
];

const STATS = [
  { value: "18", label: "Public repos" },
  { value: "03", label: "Live sites" },
  { value: "02", label: "Godot games" },
];

const STATEMENT =
  "I build web systems that people actually use, from patient charting to queue boards to client websites, and I make games when the lights go off. Clean interfaces, honest data, and motion that feels considered.";

const fadeUp = {
  initial: { opacity: 0, y: 64 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 1, ease: EASE_OUT },
};

/**
 * Statement that fills with ink from the top down as it crosses the screen:
 * a solid layer clipped to the text grows over a faint one.
 */
function FillStatement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const fill = useTransform(scrollYProgress, [0.12, 0.52], ["0%", "100%"]);
  const backgroundSize = useTransform(fill, (f) => `100% ${f}, 100% 100%`);
  return (
    <motion.p
      ref={ref}
      className="max-w-[1180px] bg-clip-text bg-no-repeat font-display text-[clamp(24px,3.4vw,48px)] leading-[1.18] font-medium tracking-[-0.02em] text-transparent"
      style={{
        backgroundImage: "linear-gradient(#141414, #141414), linear-gradient(rgba(20,20,20,.16), rgba(20,20,20,.16))",
        backgroundSize,
        WebkitBackgroundClip: "text",
      }}
    >
      {STATEMENT}
    </motion.p>
  );
}

export default function About() {
  return (
    <section id="about" className="relative w-full bg-paper px-5 py-28 text-ink md:px-12 md:py-40 lg:px-16" aria-labelledby="about-heading">
      <FillStatement />

      <div className="mt-28 flex flex-wrap justify-between gap-16 md:mt-40">
        <div className="relative flex max-w-[470px] flex-[1_1_320px] flex-col">
          <div className="flex flex-col lg:sticky lg:top-32">
            <motion.h2
              id="about-heading"
              {...fadeUp}
              className="font-display text-[clamp(44px,5.6vw,84px)] leading-[0.9] font-semibold tracking-[-0.05em] uppercase"
            >
              Skill
              <br />
              sets
            </motion.h2>
            <motion.div
              className="relative mt-8 mb-10 h-2 w-full max-w-[320px] origin-left bg-ink"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.15 }}
            >
              <span className="absolute -top-0.5 -right-3.5 size-3 rounded-full bg-accent" />
            </motion.div>
            <Wipe className="max-w-[370px] text-lg leading-[1.6] text-ink/80">
              I work end to end: plan the data, design the interface, build it, and ship it. My background is PHP and MySQL systems;
              these days I&apos;m pushing into React, motion and AI tooling.
            </Wipe>
            <motion.div {...fadeUp} className="mt-12 grid max-w-[420px] grid-cols-3 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="flex flex-col gap-1 border-t border-ink/20 pt-3">
                  <span className="font-display text-3xl font-semibold">{s.value}</span>
                  <span className="font-mono text-[10px] tracking-[0.08em] text-ink/65 uppercase">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="flex max-w-[740px] flex-[1_1_520px] flex-col gap-[88px]">
          {SKILLS.map((group) => (
            <div key={group.title} className="flex flex-col">
              <motion.h3 {...fadeUp} className="mb-7 font-display text-3xl font-semibold tracking-[-0.04em] md:text-[40px]">
                {group.title}
              </motion.h3>
              <ul>
                {group.items.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -72 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.8 }}
                    transition={{ duration: 0.9, ease: EASE_OUT }}
                    className="group relative flex items-center overflow-hidden border-b border-ink/20 py-[22px]"
                  >
                    <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-quart group-hover:scale-x-100" />
                    <span className="relative flex-1 text-lg transition-all duration-500 ease-quart group-hover:translate-x-4 group-hover:text-paper md:text-xl">
                      {item}
                    </span>
                    <span className="relative pr-4 font-mono text-xs text-ink/65 transition-colors duration-500 group-hover:text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
