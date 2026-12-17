import { useState } from "react";
import { motion } from "motion/react";
import Marquee from "./fx/Marquee";
import Magnetic from "./fx/Magnetic";
import RollingLink from "./fx/RollingLink";
import SplitText from "./fx/SplitText";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { NUMERALS, SITE, SOCIALS } from "../data/site";

function MarqueeItem() {
  return (
    <span className="flex items-center gap-[0.4em] pr-[0.4em]">
      Let&apos;s build something
      <span className="font-serif font-normal tracking-normal normal-case italic">together</span>
      <span className="inline-block h-[0.35em] w-[0.35em] rounded-full bg-accent" />
    </span>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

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
    <section id="contact" className="relative w-full overflow-hidden bg-ink pt-28 pb-48 text-paper md:pt-40 md:pb-64" aria-labelledby="contact-heading">
      <Marquee className="border-y border-paper/15 py-6 font-display text-[clamp(2.5rem,8vw,7.5rem)] leading-none font-bold tracking-tighter uppercase">
        <MarqueeItem />
        <MarqueeItem />
      </Marquee>

      <div className="mx-auto mt-24 flex w-full max-w-[1500px] flex-col gap-16 px-5 md:mt-32 md:flex-row md:items-center md:justify-between md:px-12 lg:px-16">
        <div className="flex max-w-[640px] flex-col gap-8">
          <span className="font-mono text-[11px] tracking-widest uppercase opacity-60">(Contact)</span>
          <h2 id="contact-heading" className="font-display text-[clamp(2.2rem,5vw,4.5rem)] leading-[0.95] font-semibold tracking-tight">
            <SplitText text={"Have an idea?\nLet's make it real."} by="char" stagger={0.02} />
          </h2>
          <SplitText
            as="p"
            text="Freelance projects, internships, collaborations, or a game jam team. My inbox is open."
            stagger={0.02}
            className="max-w-[420px] text-lg leading-relaxed opacity-70"
          />

          <motion.button
            type="button"
            onClick={copy}
            className="group flex w-fit items-center gap-4 border-b border-paper/30 pb-2 text-left font-display text-[clamp(1rem,2.4vw,1.75rem)] font-medium tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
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
                Copied to clipboard ✓
              </motion.span>
            </span>
          </motion.button>
        </div>

        <div className="flex flex-col items-start gap-14 md:items-end">
          <Magnetic strength={0.35}>
            <a
              href={`mailto:${SITE.email}`}
              className="group relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-accent text-ink md:h-56 md:w-56"
              aria-label="Send me an email"
            >
              <span className="absolute inset-0 translate-y-full rounded-full bg-paper transition-transform duration-700 ease-quart group-hover:translate-y-0" />
              <span className="relative flex flex-col items-center font-mono text-xs tracking-[0.2em] uppercase">
                Get in touch
                <span className="mt-2 text-2xl transition-transform duration-500 ease-quart group-hover:rotate-45">↗</span>
              </span>
            </a>
          </Magnetic>
          <ul className="grid grid-cols-2 gap-x-10 gap-y-3 font-mono text-xs tracking-widest uppercase">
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
