import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import RollingLink from "./fx/RollingLink";
import Wipe from "./fx/Wipe";
import { EASE_OUT } from "../lib/easing";

const fadeUp = {
  initial: { opacity: 0, y: 64 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 1, ease: EASE_OUT },
};

const WIDTH = "w-[calc(100%-40px)] md:w-[calc(85%-96px)] lg:w-[calc(85%-128px)]";

/** Circular badge: text spins around an arrow; grows when the card is hovered. */
function SpinBadge({ id }) {
  return (
    <div className="pointer-events-none absolute right-4 bottom-4 flex size-20 items-center justify-center rounded-full bg-paper text-ink transition-transform duration-[600ms] ease-quart group-hover:scale-[1.12] md:right-7 md:bottom-7 md:size-28">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id={`ring-${id}`} d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fontSize="8.4" letterSpacing="2.1" fontFamily="JetBrains Mono Variable, monospace" fill="currentColor">
          <textPath href={`#ring-${id}`}>VIEW PROJECT • VIEW PROJECT •</textPath>
        </text>
      </svg>
      <ArrowUpRight
        className="relative size-6 transition-transform duration-500 ease-quart group-hover:rotate-45 md:size-7"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  // 0 when the card's top meets the bottom of the screen, 1 when its bottom leaves the top.
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(p, [0, 0.5], [0.84, 1]);
  const radius = useTransform(p, [0, 0.5], [28, 0]);
  const filter = useTransform(p, [0, 0.45], ["grayscale(1) brightness(0.75)", "grayscale(0) brightness(1)"]);
  const y = useTransform(p, [0, 1], ["-6%", "6%"]);

  const href = project.live ?? project.repo;
  const [first, ...rest] = project.title;
  const num = String(index + 1).padStart(2, "0");
  const titleSize = `min(140px, ${Math.min(9.4, 98 / project.title.length).toFixed(2)}vw)`;

  return (
    <article className="flex flex-col">
      <motion.h3
        {...fadeUp}
        className="pointer-events-none relative z-10 mx-5 mb-[-3.4%] flex items-baseline leading-[0.85] tracking-[-0.05em] whitespace-nowrap text-paper uppercase mix-blend-difference md:mx-12 lg:mx-16"
        style={{ fontSize: titleSize }}
      >
        <span className="mr-[0.03em] font-serif font-normal lowercase italic">{first}</span>
        <span className="font-display font-semibold whitespace-pre">{rest.join("")}</span>
      </motion.h3>

      <motion.div ref={ref} style={{ scale, borderRadius: radius }} className={`relative self-center overflow-hidden ${WIDTH}`}>
        {project.image ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor={project.live ? "Visit" : "Code"}
            aria-label={`${project.title}: ${project.live ? "visit live site" : "view source on GitHub"}`}
            className="group relative block aspect-[16/10] w-full bg-ink-2 md:aspect-[16/9]"
          >
            <motion.div className="absolute -top-[8%] left-0 h-[116%] w-full" style={{ y, filter }}>
              <img
                src={project.image}
                alt=""
                loading="lazy"
                className="size-full object-cover object-top transition-transform duration-[1.5s] ease-quart group-hover:scale-[1.04]"
              />
            </motion.div>
            <SpinBadge id={project.slug} />
          </a>
        ) : (
          <div className="group relative">
            <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 border border-dashed border-paper/25 bg-ink-2 font-mono text-xs tracking-[0.15em] text-paper/55 uppercase md:aspect-[16/9]">
              <ImageIcon className="size-7" strokeWidth={1.4} aria-hidden="true" />
              {project.placeholder}
            </div>
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Code"
              aria-label={`${project.title}: view source on GitHub`}
              className="absolute right-0 bottom-0 size-28 md:size-42"
            >
              <SpinBadge id={project.slug} />
            </a>
          </div>
        )}
      </motion.div>

      <div className={`mt-9 flex flex-wrap justify-between gap-6 self-center ${WIDTH}`}>
        <motion.div {...fadeUp} className="flex flex-col gap-4 font-mono text-[11px] tracking-[0.15em] uppercase">
          <span className="whitespace-pre text-paper/55">
            {num}  |  {project.category} / {project.year}
          </span>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-paper/25 px-3 py-[5px] tracking-normal normal-case">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="flex max-w-[480px] flex-col gap-5">
          <Wipe className="text-lg leading-[1.55] text-[#c9c5bd] md:text-xl">{project.desc}</Wipe>
          <motion.div {...fadeUp} className="flex gap-7 font-mono text-xs tracking-[0.2em] uppercase">
            {project.live && (
              <RollingLink href={project.live} className="border-b border-paper/35 pb-1">
                <span className="flex items-center gap-1.5">
                  {project.liveLabel ?? "Live site"} <ArrowUpRight className="size-[13px]" strokeWidth={2} aria-hidden="true" />
                </span>
              </RollingLink>
            )}
            <RollingLink href={project.repo} className="border-b border-paper/35 pb-1">
              <span className="flex items-center gap-1.5">
                Source <ArrowUpRight className="size-[13px]" strokeWidth={2} aria-hidden="true" />
              </span>
            </RollingLink>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
