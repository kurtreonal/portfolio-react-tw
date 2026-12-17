import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import AsciiShape from "./fx/AsciiShape";
import SplitText from "./fx/SplitText";
import { useIsDesktop, usePrefersReducedMotion } from "../lib/media";
import { EASE_OUT } from "../lib/easing";

const SERVICES = [
  {
    id: "01",
    title: "Web apps",
    sub: "& interfaces",
    desc: "Responsive, animated front ends in React and Tailwind, from portfolio sites to client websites that ship.",
    tag: "*REACT · TAILWIND · MOTION",
  },
  {
    id: "02",
    title: "Systems",
    sub: "& databases",
    desc: "Records, queueing, charting and accounting systems on PHP and MySQL, designed around the people who use them every day.",
    tag: "*PHP · MYSQL · DASHBOARDS",
  },
  {
    id: "03",
    title: "Games",
    sub: "& interactive",
    desc: "Story-driven games and playful experiments in Godot, Ren'Py and Unity, where motion and feel come first.",
    tag: "*GODOT · GDSCRIPT · REN'PY",
  },
];

const STATEMENT = "Good software disappears. You just get your work done, and it feels like it was always meant to work that way.";

export default function Services() {
  const desktop = useIsDesktop();
  const reduced = usePrefersReducedMotion();
  return desktop && !reduced ? <HorizontalServices /> : <StackedServices />;
}

function HorizontalServices() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} id="services" className="relative h-[400vh] bg-ink text-paper" aria-label="What I do">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <motion.div style={{ x }} className="relative flex h-full w-[400vw]">
          <div className="relative flex h-full w-screen flex-col px-12 py-16 lg:px-24">
            <p className="mt-16 max-w-[520px] text-2xl leading-[1.15] tracking-tight lg:text-[2rem]">{STATEMENT}</p>
            <span className="absolute top-1/2 left-12 -translate-y-1/2 font-mono text-xs tracking-widest opacity-40 lg:left-24">KURT PASCUA</span>
            <span className="absolute top-1/2 right-12 -translate-y-1/2 font-mono text-xs tracking-widest opacity-40 lg:right-24">/{new Date().getFullYear()}/</span>
            <span className="absolute top-[38%] right-12 bg-accent px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-ink uppercase lg:right-32">Scroll →</span>
            <AsciiShape className="absolute inset-0 z-10 text-paper/90" />
            <h2 className="absolute bottom-14 left-12 font-display text-[11vw] leading-[0.8] font-bold tracking-tighter uppercase lg:left-24">
              What I do
            </h2>
          </div>

          {SERVICES.map((s) => (
            <div key={s.id} className="flex h-full w-screen items-center justify-center p-12 lg:p-28">
              <div className="group relative flex h-full max-h-[760px] w-full max-w-[1200px] flex-col justify-between border-l-2 border-paper/40 py-10 pl-12 transition-colors duration-500 hover:border-accent">
                <div className="flex w-full items-start justify-between">
                  <span className="font-mono text-2xl opacity-50">({s.id})</span>
                  <span className="font-mono text-xs text-accent opacity-0 transition-opacity duration-500 group-hover:opacity-100">{s.tag}</span>
                </div>
                <div className="flex flex-col gap-8">
                  <h3 className="font-display text-[8vw] leading-[0.82] font-bold tracking-tighter uppercase">
                    {s.title}
                    <br />
                    <span className="font-serif font-normal tracking-normal normal-case italic">{s.sub}</span>
                  </h3>
                  <p className="max-w-2xl text-2xl leading-tight opacity-70 lg:text-3xl">{s.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        <motion.div style={{ width }} className="absolute bottom-0 left-0 h-1 bg-accent" />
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
        <div className="flex justify-between font-mono text-xs opacity-50">
          <span>KURT PASCUA</span>
          <span>/{new Date().getFullYear()}/</span>
        </div>
        <h2 className="font-display text-[clamp(2.5rem,12vw,5rem)] leading-[0.85] font-bold tracking-tighter uppercase">What I do</h2>
      </div>
      {SERVICES.map((s) => (
        <motion.div
          key={s.id}
          className="flex flex-col gap-4 border-t border-paper/20 pt-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <span className="font-mono text-sm opacity-50">({s.id})</span>
          <h3 className="font-display text-4xl font-bold tracking-tighter uppercase">
            {s.title}
            <br />
            <span className="font-serif font-normal tracking-normal normal-case italic">{s.sub}</span>
          </h3>
          <SplitText as="p" text={s.desc} stagger={0.012} className="mt-2 opacity-70" />
        </motion.div>
      ))}
    </section>
  );
}
