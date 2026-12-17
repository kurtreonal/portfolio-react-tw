import { motion } from "motion/react";
import SplitText from "./fx/SplitText";
import ScrollFillText from "./fx/ScrollFillText";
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
  { value: "18", label: "Public repositories" },
  { value: "03", label: "Live deployments" },
  { value: "02", label: "Games in Godot" },
];

export default function About() {
  return (
    <section id="about" className="relative w-full bg-paper py-28 text-ink md:py-40" aria-labelledby="about-heading">
      <div className="mx-auto w-full max-w-[1500px] px-5 md:px-12 lg:px-16">
        <ScrollFillText
          text="I build web systems that people actually use, from patient charting to queue boards to client websites, and I make games when the lights go off. Clean interfaces, honest data, and motion that feels considered."
          className="max-w-[1200px] font-display text-[clamp(1.5rem,3.6vw,3.3rem)] leading-[1.15] font-medium tracking-tight"
        />

        <div className="mt-28 flex flex-col justify-between gap-16 md:mt-40 lg:flex-row lg:gap-8">
          <div className="relative w-full lg:w-[36%]">
            <div className="flex flex-col lg:sticky lg:top-32">
              <h2 id="about-heading" className="font-display text-[clamp(2.8rem,6vw,5.6rem)] leading-[0.9] font-semibold tracking-tighter uppercase">
                <SplitText text={"Skill\nsets"} by="char" />
              </h2>
              <motion.div
                className="mt-8 mb-10 flex h-2 w-full max-w-[320px] origin-left items-center bg-ink"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.2 }}
              >
                <span className="ml-auto h-3 w-3 translate-x-full rounded-full bg-accent" />
              </motion.div>
              <SplitText
                as="p"
                text="I work end to end: plan the data, design the interface, build it, and ship it. My background is PHP and MySQL systems; these days I'm pushing into React, motion and AI tooling."
                stagger={0.015}
                className="max-w-[360px] text-base leading-relaxed opacity-80 md:text-lg"
              />
              <div className="mt-12 grid max-w-[420px] grid-cols-3 gap-4">
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 * i }}
                    className="flex flex-col gap-1 border-t border-ink/20 pt-3"
                  >
                    <span className="font-display text-3xl font-semibold tracking-tight">{s.value}</span>
                    <span className="font-mono text-[10px] tracking-wider uppercase opacity-60">{s.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex w-full flex-col gap-24 lg:w-[52%]">
            {SKILLS.map((group) => (
              <div key={group.title} className="flex flex-col">
                <SplitText as="h3" text={group.title} by="char" stagger={0.02} className="mb-8 font-display text-3xl font-semibold tracking-tighter md:text-5xl" />
                <ul>
                  {group.items.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.07 }}
                      className="group relative flex items-center overflow-hidden border-b border-ink/20 py-5 md:py-6"
                    >
                      <span className="absolute inset-0 origin-left scale-x-0 bg-ink transition-transform duration-500 ease-quart group-hover:scale-x-100" />
                      <span className="relative flex-1 text-lg transition-all duration-500 ease-quart group-hover:translate-x-4 group-hover:text-paper md:text-xl">{item}</span>
                      <span className="relative pr-4 font-mono text-xs opacity-60 transition-colors duration-500 group-hover:text-accent group-hover:opacity-100">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
