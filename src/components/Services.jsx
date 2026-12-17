import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Code, Database, Gamepad2 } from "lucide-react";
import AsciiShape from "./fx/AsciiShape";
import Wipe from "./fx/Wipe";
import { useIsDesktop, usePrefersReducedMotion } from "../lib/media";
import { EASE_OUT } from "../lib/easing";

const SERVICES = [
  {
    id: "01",
    title: "Web apps",
    sub: "& interfaces",
    desc: "Responsive, animated front ends in React and Tailwind, from portfolio sites to client websites that ship.",
    tag: "*REACT · TAILWIND · MOTION",
    Icon: Code,
  },
  {
    id: "02",
    title: "Systems",
    sub: "& databases",
    desc: "Records, queueing, charting and accounting systems on PHP and MySQL, designed around the people who use them every day.",
    tag: "*PHP · MYSQL · DASHBOARDS",
    Icon: Database,
  },
  {
    id: "03",
    title: "Games",
    sub: "& interactive",
    desc: "Story-driven games and playful experiments in Godot, Ren'Py and Unity, where motion and feel come first.",
    tag: "*GODOT · GDSCRIPT · REN'PY",
    Icon: Gamepad2,
  },
];

const STATEMENT = "Good software disappears. You just get your work done, and it feels like it was always meant to work that way.";
const YEAR = new Date().getFullYear();

export default function Services() {
  const desktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  return desktop && !reduced ? <HorizontalServices /> : <StackedServices />;
}

/** Service panel: hovering lights its rule, pushes the copy in and shows the stack. */
function Panel({ s }) {
  return (
    <div className="group flex flex-1 flex-col justify-between border-l-2 border-accent py-10 pl-12 transition-[border-color,padding] duration-[600ms] ease-quart hover:border-paper hover:pl-16">
      <div className="flex justify-between font-mono">
        <span className="flex items-center gap-4 text-2xl text-paper/55">
          ({s.id})
          <span className="flex size-[52px] items-center justify-center rounded-full border border-paper/25 text-paper">
            <s.Icon className="size-[22px]" strokeWidth={1.6} aria-hidden="true" />
          </span>
        </span>
        <span className="text-xs text-accent opacity-0 transition-opacity duration-400 group-hover:opacity-100">
          {s.tag}
          <span className="block text-right text-paper/55">*MODULE_ACTIVE</span>
        </span>
      </div>
      <div className="flex flex-col gap-8">
        <h3 className="font-display text-[clamp(48px,8vw,116px)] leading-[0.82] font-bold tracking-[-0.05em] uppercase">
          {s.title}
          <br />
          <span className="font-serif font-normal tracking-normal normal-case italic">{s.sub}</span>
        </h3>
        <p className="max-w-[680px] text-[28px] leading-[1.2] text-[#b5b1a9]">{s.desc}</p>
      </div>
    </div>
  );
}

/** Pinned for four screens of scroll while the strip slides sideways through the panels. */
function HorizontalServices() {
  const ref = useRef(null);
  const intro = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={ref} id="services" className="relative h-[400svh] bg-ink text-paper" aria-label="What I do">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-[400%]">
          <div ref={intro} className="relative h-full w-1/4 overflow-hidden px-12 pt-[120px] pb-16 lg:px-16">
            <p className="max-w-[520px] text-[30px] leading-[1.15] tracking-[-0.01em]">{STATEMENT}</p>
            <AsciiShape trackRef={intro} className="pointer-events-none absolute inset-0 text-paper" />
            <span className="absolute top-1/2 left-12 font-mono text-xs tracking-[0.2em] text-paper/55 lg:left-16">KURT PASCUA</span>
            <span className="absolute top-1/2 right-12 font-mono text-xs tracking-[0.2em] text-paper/55 lg:right-16">/{YEAR}/</span>
            <span className="absolute right-12 bottom-16 flex items-center gap-1.5 bg-accent px-2 py-1 font-mono text-[10px] font-medium tracking-[0.2em] text-ink lg:right-16">
              SCROLL <ArrowRight className="size-3" strokeWidth={2} aria-hidden="true" />
            </span>
            <h2 className="absolute bottom-14 left-12 font-display text-[clamp(56px,10.5vw,152px)] leading-[0.8] font-bold tracking-[-0.05em] uppercase lg:left-16">
              What I do
            </h2>
          </div>

          {SERVICES.map((s) => (
            <div key={s.id} className="flex h-full w-1/4 px-12 pt-[120px] pb-[88px] lg:px-[112px]">
              <Panel s={s} />
            </div>
          ))}
        </motion.div>
        <motion.div style={{ scaleX: scrollYProgress }} className="absolute bottom-0 left-0 h-1 w-full origin-left bg-accent" />
      </div>
    </section>
  );
}

function StackedServices() {
  return (
    <section id="services" className="flex w-full flex-col gap-20 bg-ink px-5 py-24 text-paper md:px-12" aria-label="What I do">
      <div className="flex flex-col gap-10">
        <p className="max-w-md text-xl leading-tight">{STATEMENT}</p>
        <AsciiShape className="h-[300px] w-full overflow-hidden" />
        <div className="flex justify-between font-mono text-xs text-paper/55">
          <span>KURT PASCUA</span>
          <span>/{YEAR}/</span>
        </div>
        <h2 className="font-display text-[clamp(2.5rem,12vw,5rem)] leading-[0.85] font-bold tracking-[-0.05em] uppercase">What I do</h2>
      </div>
      {SERVICES.map((s) => (
        <motion.div
          key={s.id}
          className="flex flex-col gap-4 border-l-2 border-accent pl-6"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <span className="flex items-center gap-3 font-mono text-sm text-paper/55">
            ({s.id}) <s.Icon className="size-4 text-paper" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <h3 className="font-display text-4xl font-bold tracking-[-0.05em] uppercase">
            {s.title}
            <br />
            <span className="font-serif font-normal tracking-normal normal-case italic">{s.sub}</span>
          </h3>
          <Wipe className="mt-2 text-[#b5b1a9]">{s.desc}</Wipe>
        </motion.div>
      ))}
    </section>
  );
}
