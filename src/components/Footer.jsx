import { useLayoutEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Magnetic from "./fx/Magnetic";
import RollingLink from "./fx/RollingLink";
import { useScrollTo } from "../lib/useScrollTo";
import { useLocalTime } from "../lib/useLocalTime";
import { useIsTouch } from "../lib/media";
import { EASE_OUT } from "../lib/easing";
import { NAV, NUMERALS, SITE, SOCIALS } from "../data/site";

const GIANT = "KURT PASCUA";
const LIFT = 0.22; // max lift as a fraction of letter height
const REACH = 1.6; // influence radius in letter heights
const OFF = -99999;

/**
 * One letter of the giant name. It rises toward the cursor when the pointer
 * is near, then springs back down when the pointer moves away.
 */
function Letter({ char, mx, my }) {
  const ref = useRef(null);
  const box = useRef({ x: 0, y: 0, h: 1 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      box.current = {
        x: el.offsetLeft + el.offsetWidth / 2,
        y: el.offsetTop + el.offsetHeight / 2,
        h: el.offsetHeight || 1,
      };
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const target = useTransform(() => {
    const { x, y, h } = box.current;
    const d = Math.hypot(mx.get() - x, my.get() - y);
    const f = Math.max(0, 1 - d / (h * REACH));
    return -f * f * h * LIFT;
  });
  const lift = useSpring(target, { stiffness: 220, damping: 18, mass: 0.6 });

  if (char === " ") return <span className="inline-block w-[0.32em]"> </span>;
  return (
    <motion.span ref={ref} className="inline-block will-change-transform" style={{ y: lift }}>
      {char}
    </motion.span>
  );
}

function GiantName({ mx, my, sx, sy, radius }) {
  const mask = useMotionTemplate`radial-gradient(circle ${radius}px at ${sx}px ${sy}px, #000 0%, #000 40%, transparent 100%)`;
  const letters = [...GIANT];
  const text = "font-display text-[10.4vw] leading-[0.8] font-bold tracking-[-0.06em] whitespace-nowrap uppercase";

  return (
    <>
      {/* Outline layer */}
      <div className={`${text} text-transparent`} style={{ WebkitTextStroke: "max(1px, 0.12vw) rgba(20,20,20,0.22)" }}>
        {letters.map((c, i) => (
          <Letter key={i} char={c} mx={mx} my={my} />
        ))}
      </div>
      {/* Solid layer, revealed only inside the cursor spotlight */}
      <motion.div
        className={`${text} absolute inset-0 text-ink`}
        style={{ WebkitMaskImage: mask, maskImage: mask }}
      >
        {letters.map((c, i) => (
          <Letter key={i} char={c} mx={mx} my={my} />
        ))}
      </motion.div>
    </>
  );
}

function Column({ label, children, i }) {
  return (
    <motion.div
      className="flex flex-col gap-4"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.06 * i }}
    >
      <span className="font-mono text-[10px] tracking-widest uppercase opacity-45">{label}</span>
      {children}
    </motion.div>
  );
}

export default function Footer() {
  const footerRef = useRef(null);
  const nameRef = useRef(null);
  const scrollTo = useScrollTo();
  const time = useLocalTime(SITE.timeZone);
  const touch = useIsTouch();

  // Pointer position relative to the giant name.
  const mx = useMotionValue(OFF);
  const my = useMotionValue(OFF);
  // Spotlight follows on a softer spring and grows in/out.
  const sx = useSpring(mx, { stiffness: 260, damping: 30 });
  const sy = useSpring(my, { stiffness: 260, damping: 30 });
  const radius = useMotionValue(0);

  // Curtain: footer content settles into place as the footer scrolls in.
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ["start end", "end end"] });
  const contentY = useTransform(scrollYProgress, [0, 1], ["-18%", "0%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["45%", "18%"]);

  const onMove = (e) => {
    if (touch) return;
    const r = nameRef.current.getBoundingClientRect();
    const first = mx.get() === OFF;
    mx.set(e.clientX - r.left);
    my.set(e.clientY - r.top);
    if (first) {
      sx.jump(mx.get());
      sy.jump(my.get());
    }
    if (radius.get() === 0 || radius.isAnimating?.() === false) animate(radius, 280, { duration: 0.6, ease: EASE_OUT });
  };
  const onLeave = () => {
    animate(radius, 0, { duration: 0.6, ease: EASE_OUT }).then(() => {
      mx.set(OFF);
      my.set(OFF);
    });
    mx.set(OFF);
    my.set(OFF);
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative z-20 -mt-16 flex w-full flex-col overflow-hidden rounded-t-[40px] bg-paper pt-24 text-ink shadow-[0_-20px_60px_rgba(0,0,0,0.25)] md:-mt-24 md:rounded-t-[80px] md:pt-32"
    >
      <motion.div style={{ y: contentY }} className="relative z-10 flex w-full flex-col px-5 md:px-12 lg:px-[8vw]">
        <div className="mb-28 flex flex-col items-start justify-between gap-16 lg:mb-40 lg:flex-row lg:items-end">
          <motion.h3
            className="max-w-[640px] text-[clamp(2rem,4vw,3.6rem)] leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          >
            Building digital things with care, <span className="font-serif italic opacity-60">one commit at a time.</span>
          </motion.h3>

          <div className="flex flex-row flex-wrap gap-x-14 gap-y-10 lg:gap-x-16">
            <Column label="Navigation" i={0}>
              <div className="flex flex-col gap-2 text-sm tracking-widest uppercase">
                {NAV.map((n, i) => (
                  <RollingLink key={n.href} href={n.href} prefix={NUMERALS[i]}>
                    {n.label}
                  </RollingLink>
                ))}
              </div>
            </Column>
            <Column label="Socials" i={1}>
              <div className="flex flex-col gap-2 text-sm tracking-widest uppercase">
                {SOCIALS.map((s, i) => (
                  <RollingLink key={s.label} href={s.href} prefix={NUMERALS[i]} aria-label={`${s.label} profile`}>
                    {s.label}
                  </RollingLink>
                ))}
              </div>
            </Column>
            <Column label="Contact" i={2}>
              <div className="flex flex-col gap-2">
                <RollingLink href={`mailto:${SITE.email}`} className="text-sm tracking-wider">
                  {SITE.email}
                </RollingLink>
                <span className="max-w-[200px] font-mono text-[10px] leading-relaxed tracking-widest opacity-60">
                  Got an idea? Let&apos;s bring it to life.
                </span>
              </div>
            </Column>
            <Column label="Local time" i={3}>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium">{SITE.location}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-70">
                  {time} · {SITE.gmt}
                </span>
              </div>
            </Column>
            <Column label="Return" i={4}>
              <Magnetic strength={0.4}>
                <button
                  type="button"
                  onClick={() => scrollTo(0, { duration: 2.2 })}
                  className="group flex items-center gap-3 text-sm tracking-widest uppercase"
                  aria-label="Scroll back to top"
                >
                  Top
                  <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-ink/30 transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                    <span className="transition-transform duration-500 ease-quart group-hover:-translate-y-[150%]">↑</span>
                    <span className="absolute translate-y-[150%] transition-transform duration-500 ease-quart group-hover:translate-y-0">↑</span>
                  </span>
                </button>
              </Magnetic>
            </Column>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-ink/15 py-6 font-mono text-[10px] tracking-widest uppercase md:flex-row md:text-xs">
          <span className="opacity-60">© {new Date().getFullYear()} {SITE.name}</span>
          <RollingLink href={`mailto:${SITE.email}`} className="opacity-60 transition-opacity hover:opacity-100">
            Say hello
          </RollingLink>
          <RollingLink href="https://github.com/kurtreonal/portfolio-react-tw" className="opacity-60 transition-opacity hover:opacity-100">
            Source code
          </RollingLink>
          <span className="opacity-60">Designed &amp; built by {SITE.name}</span>
        </div>
      </motion.div>

      <div className="relative z-0 mt-6 flex h-[15vw] w-full justify-center overflow-hidden md:mt-10" aria-hidden="true">
        <motion.div ref={nameRef} style={{ y: nameY }} className="relative h-fit select-none">
          <GiantName mx={mx} my={my} sx={sx} sy={sy} radius={radius} />
        </motion.div>
      </div>
    </footer>
  );
}
