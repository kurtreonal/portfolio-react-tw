import { useState } from "react";
import { motion, useTransform } from "motion/react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Marquee from "./fx/Marquee";
import Magnetic from "./fx/Magnetic";
import RollingLink from "./fx/RollingLink";
import Wipe from "./fx/Wipe";
import { useScrollSkew } from "../lib/useScrollSkew";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { NUMERALS, SITE, SOCIALS } from "../data/site";

function MarqueeItem() {
  return (
    <span className="flex items-center gap-[0.35em] pr-[0.35em]">
      Let&apos;s build something
      <span className="font-serif font-normal tracking-normal normal-case italic">together</span>
      <span className="inline-block size-[0.32em] rounded-full bg-accent" />
    </span>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  // The marquee leans against the scroll, three times the work list's lean.
  const skew = useScrollSkew();
  const skewX = useTransform(skew, (v) => v * -3);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-ink pt-28 pb-48 text-paper md:pt-[120px] md:pb-[220px]" aria-labelledby="contact-heading">
      <div className="overflow-hidden border-y border-paper/15 py-6">
        <motion.div style={{ skewX }}>
          <Marquee className="font-display text-[clamp(40px,7.6vw,110px)] leading-none font-bold tracking-[-0.05em] uppercase">
            <MarqueeItem />
            <MarqueeItem />
          </Marquee>
        </motion.div>
      </div>

      <div className="mt-24 flex flex-wrap items-center justify-between gap-16 px-5 md:mt-[120px] md:px-12 lg:px-16">
        <div className="flex max-w-[640px] flex-[1_1_420px] flex-col gap-7">
          <span className="font-mono text-[11px] tracking-[0.15em] text-paper/55 uppercase">(Contact)</span>
          <motion.h2
            id="contact-heading"
            className="font-display text-[clamp(34px,4.8vw,68px)] leading-[0.98] font-semibold tracking-[-0.03em]"
            initial={{ opacity: 0, y: 64 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1, ease: EASE_OUT }}
          >
            Have an idea?
            <br />
            Let&apos;s make it real.
          </motion.h2>
          <Wipe className="max-w-[420px] text-lg leading-[1.6] text-[#b5b1a9]">
            Freelance projects, internships, collaborations, or a game jam team. My inbox is open.
          </Wipe>

          <motion.button
            type="button"
            onClick={copy}
            className="group flex w-fit items-center gap-3 border-b border-paper/30 pb-2 text-left font-display text-[clamp(1rem,2.4vw,26px)] font-medium tracking-[-0.02em]"
            initial={{ opacity: 0, y: 64 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE_OUT, delay: 0.1 }}
            data-cursor={copied ? "Copied" : "Copy"}
            aria-label={`Copy email address ${SITE.email}`}
          >
            <span className="relative overflow-hidden">
              <motion.span className="block" animate={{ y: copied ? "-110%" : "0%" }} transition={{ duration: 0.5, ease: EASE_QUART }}>
                {SITE.email}
              </motion.span>
              <motion.span
                className="absolute inset-0 block text-accent"
                initial={false}
                animate={{ y: copied ? "0%" : "110%" }}
                transition={{ duration: 0.5, ease: EASE_QUART }}
                aria-live="polite"
              >
                <span className="flex items-center gap-2">
                  Copied to clipboard <Check className="size-5" aria-hidden="true" />
                </span>
              </motion.span>
            </span>
            <Copy className="size-5 shrink-0 text-accent" strokeWidth={1.8} aria-hidden="true" />
          </motion.button>
        </div>

        <div className="flex flex-col items-start gap-12 md:items-end">
          <motion.div
            initial={{ scale: 0, rotate: -60 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <Magnetic strength={0.3}>
              <a
                href={`mailto:${SITE.email}`}
                className="group relative flex size-44 items-center justify-center overflow-hidden rounded-full bg-accent text-ink md:size-[220px]"
                aria-label="Send me an email"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-700 ease-quart group-hover:translate-y-0" />
                <span className="relative flex flex-col items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase">
                  Get in touch
                  <ArrowUpRight
                    className="size-7 transition-transform duration-500 ease-quart group-hover:rotate-45"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </span>
              </a>
            </Magnetic>
          </motion.div>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 font-mono text-xs tracking-[0.12em] uppercase">
            {SOCIALS.map((s, i) => (
              <li key={s.label}>
                <RollingLink href={s.href} prefix={NUMERALS[i]}>
                  {s.label}
                </RollingLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
