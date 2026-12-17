import { useEffect, useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUp } from "lucide-react";
import Magnetic from "./fx/Magnetic";
import RollingLink from "./fx/RollingLink";
import { useScrollTo } from "../lib/useScrollTo";
import { useLocalTime } from "../lib/useLocalTime";
import { useIsTouch } from "../lib/media";
import { EASE_OUT } from "../lib/easing";
import { NAV, NUMERALS, SITE, SOCIALS } from "../data/site";

const GIANT = [..."KURT PASCUA"];
const LIFT = 0.24; // max lift, as a fraction of the name band's height
const REACH = 1.5; // influence radius, in band heights
const OFF = -99999;

/**
 * One letter of the giant name. It rises into place as the footer scrolls in;
 * near the pointer it lifts and its faint fill darkens to solid ink, then it
 * springs back and fades when the pointer moves away.
 */
function Letter({ char, i, mx, my, band, rise, boxRef }) {
  const ref = useRef(null);
  const cx = useRef(0);

  // Horizontal centre of the letter within the name box (transforms only move it
  // vertically). A passive effect, so the parent's box ref is attached by now.
  useEffect(() => {
    const el = ref.current;
    const box = boxRef.current;
    if (!el || !box) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      cx.current = r.left + r.width / 2 - box.getBoundingClientRect().left;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, [boxRef]);

  // Closeness to the pointer, 0 (far) to 1 (on the letter).
  const near = useTransform([mx, my, band], ([x, y, h]) => {
    const d = Math.hypot(x - cx.current, (y - h / 2) * 0.6);
    return Math.max(0, 1 - d / ((h || 1) * REACH));
  });
  const lift = useSpring(
    useTransform([near, band], ([f, h]) => -(f ** 2) * h * LIFT),
    { stiffness: 180, damping: 13, mass: 0.7 },
  );
  const soft = useSpring(near, { stiffness: 120, damping: 24 });
  const color = useTransform(soft, (f) => {
    const a = Math.min(1, Math.max(0, f) * 1.6);
    return `rgba(20,20,20,${(0.09 + 0.91 * a * a * (3 - 2 * a)).toFixed(3)})`;
  });
  // Staggered rise: each letter starts a little later than the one before.
  const y = useTransform(rise, [(10 + i * 4) / 100, (60 + i * 4) / 100], ["105%", "0%"]);

  if (char === " ") return <span className="inline-block w-[0.3em]" />;
  return (
    <motion.span className="inline-block" style={{ y }}>
      <motion.span ref={ref} className="inline-block will-change-transform" style={{ y: lift, color }}>
        {char}
      </motion.span>
    </motion.span>
  );
}

function GiantName() {
  const box = useRef(null);
  const touch = useIsTouch();
  const mx = useMotionValue(OFF);
  const my = useMotionValue(OFF);
  const band = useMotionValue(200);
  const { scrollYProgress: rise } = useScroll({ target: box, offset: ["start end", "end end"] });

  const onMove = (e) => {
    if (touch) return;
    const r = box.current.getBoundingClientRect();
    band.set(r.height);
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
  };
  const onLeave = () => {
    mx.set(OFF);
    my.set(OFF);
  };

  return (
    <div
      ref={box}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-hidden="true"
      className="relative mt-6 flex h-[15.5vw] cursor-crosshair justify-center overflow-hidden select-none"
    >
      <div className="relative h-fit translate-y-[18%] font-display text-[10.4vw] leading-[0.8] font-bold tracking-[-0.06em] whitespace-nowrap">
        {GIANT.map((c, i) => (
          <Letter key={i} char={c} i={i} mx={mx} my={my} band={band} rise={rise} boxRef={box} />
        ))}
      </div>
    </div>
  );
}

function Column({ label, children, i }) {
  return (
    <motion.div
      className="flex flex-col gap-3.5"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.06 * i }}
    >
      <span className="font-mono text-[10px] tracking-[0.15em] text-ink/65 uppercase">{label}</span>
      {children}
    </motion.div>
  );
}

export default function Footer() {
  const scrollTo = useScrollTo();
  const time = useLocalTime(SITE.timeZone);

  return (
    <footer className="relative z-20 -mt-16 flex w-full flex-col overflow-hidden rounded-t-[40px] bg-paper pt-24 text-ink shadow-[0_-20px_60px_rgba(0,0,0,0.25)] md:-mt-20 md:rounded-t-[80px] md:pt-[120px]">
      <motion.div
        className="mx-5 flex flex-wrap items-end justify-between gap-16 md:mx-[8vw]"
        initial={{ opacity: 0, y: 64 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE_OUT }}
      >
        <h3 className="max-w-[620px] flex-[1_1_420px] text-[clamp(32px,3.8vw,54px)] leading-[1.1] tracking-[-0.025em]">
          Building digital things with care, <span className="font-serif text-ink/65 italic">one commit at a time.</span>
        </h3>

        <div className="flex flex-wrap gap-x-14 gap-y-10">
          <Column label="Navigation" i={0}>
            <div className="flex flex-col gap-2 text-sm tracking-[0.12em] uppercase">
              {NAV.map((n, i) => (
                <RollingLink key={n.href} href={n.href} prefix={NUMERALS[i]}>
                  {n.label}
                </RollingLink>
              ))}
            </div>
          </Column>
          <Column label="Socials" i={1}>
            <div className="flex flex-col gap-2 text-sm tracking-[0.12em] uppercase">
              {SOCIALS.map((s, i) => (
                <RollingLink key={s.label} href={s.href} prefix={NUMERALS[i]} aria-label={`${s.label} profile`}>
                  {s.label}
                </RollingLink>
              ))}
            </div>
          </Column>
          <Column label="Contact" i={2}>
            <RollingLink href={`mailto:${SITE.email}`} className="text-sm">
              {SITE.email}
            </RollingLink>
            <span className="max-w-[190px] font-mono text-[10px] leading-[1.6] tracking-[0.08em] text-ink/65">
              Got an idea? Let&apos;s bring it to life.
            </span>
          </Column>
          <Column label="Local time" i={3}>
            <span className="text-sm font-medium">{SITE.location}</span>
            <span className="font-mono text-[11px] text-ink/80 tabular-nums">
              {time} · {SITE.gmt}
            </span>
          </Column>
          <Column label="Return" i={4}>
            <Magnetic strength={0.4}>
              <button
                type="button"
                onClick={() => scrollTo(0, { duration: 2.2 })}
                className="group flex items-center gap-3 text-sm tracking-[0.12em] uppercase"
                aria-label="Scroll back to top"
              >
                Top
                <span className="flex size-11 items-center justify-center rounded-full border border-ink/30 transition-[transform,background-color,color] duration-400 ease-out-cubic group-hover:-translate-y-1 group-hover:bg-ink group-hover:text-paper">
                  <ArrowUp className="size-4" strokeWidth={2} aria-hidden="true" />
                </span>
              </button>
            </Magnetic>
          </Column>
        </div>
      </motion.div>

      <div className="mx-5 mt-[120px] flex flex-col items-center justify-between gap-4 border-t border-ink/15 py-6 font-mono text-[11px] tracking-[0.15em] text-ink/65 uppercase md:mx-[8vw] md:flex-row">
        <span>
          © {new Date().getFullYear()} {SITE.name}
        </span>
        <RollingLink href={`mailto:${SITE.email}`} className="transition-colors hover:text-ink">
          Say hello
        </RollingLink>
        <RollingLink href="https://github.com/kurtreonal/portfolio-react-tw" className="transition-colors hover:text-ink">
          Source code
        </RollingLink>
        <span>Designed &amp; built by {SITE.name}</span>
      </div>

      <GiantName />
    </footer>
  );
}
