import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import SplitText from "./fx/SplitText";
import RollingLink from "./fx/RollingLink";
import ProjectCover from "./ProjectCover";
import { EASE_OUT } from "../lib/easing";

const fadeUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.9, ease: EASE_OUT },
};

/** Circular badge with text spinning around an arrow. */
function SpinBadge() {
  return (
    <div className="absolute top-4 right-4 flex h-20 w-20 items-center justify-center rounded-full bg-paper text-ink shadow-lg transition-transform duration-500 ease-quart group-hover:scale-110 md:top-8 md:right-8 md:h-28 md:w-28">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
        </defs>
        <text fontSize="9.5" letterSpacing="3" fontFamily="var(--font-mono)" fill="currentColor">
          <textPath href="#badge-circle">VIEW PROJECT • VIEW PROJECT •</textPath>
        </text>
      </svg>
      <span className="relative text-xl transition-transform duration-500 ease-quart group-hover:rotate-45 md:text-3xl">↗</span>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.08, 1.08]);
  const filter = useTransform(scrollYProgress, [0.1, 0.42], ["grayscale(100%)", "grayscale(0%)"]);
  const rotateX = useTransform(scrollYProgress, [0, 0.35], [14, 0]);

  const href = project.live ?? project.repo;
  const [first, ...rest] = project.title;
  const num = String(index + 1).padStart(2, "0");

  return (
    <article ref={ref} className="relative flex w-full flex-col items-center">
      <div className="pointer-events-none relative z-10 mb-[-6%] flex w-full justify-start px-5 md:mb-[-5%] md:px-12 lg:mb-[-4%] lg:px-16">
        <h3 className="flex items-baseline text-[clamp(2.6rem,10vw,9.5rem)] leading-[0.85] tracking-tighter uppercase">
          <motion.span {...fadeUp} className="mr-[0.04em] font-serif font-normal lowercase italic">
            {first}
          </motion.span>
          <SplitText text={rest.join("")} by="char" className="font-display font-semibold" stagger={0.025} />
        </h3>
      </div>

      <motion.div style={{ rotateX }} className="flex w-full origin-top justify-center px-5 md:px-12 lg:px-16">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor={project.live ? "Visit" : "Code"}
          aria-label={`${project.title}: ${project.live ? "visit live site" : "view source on GitHub"}`}
          className="group relative block aspect-[16/10] w-full overflow-hidden bg-ink-2 md:aspect-[16/9] md:w-[90%] lg:w-[85%]"
        >
          <motion.div className="absolute -top-[10%] h-[120%] w-full" style={{ y, scale, filter }}>
            <div className="h-full w-full transition-transform duration-[1.5s] ease-quart group-hover:scale-[1.04]">
              {project.image ? (
                <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
              ) : (
                <ProjectCover motif={project.cover} title={project.title} />
              )}
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-ink/10 transition-colors duration-700 group-hover:bg-transparent" />
          <SpinBadge />
        </a>
      </motion.div>

      <div className="mx-auto mt-6 flex w-full flex-col justify-between gap-6 px-5 md:mt-10 md:w-[90%] md:flex-row md:items-start md:px-12 lg:w-[85%] lg:px-16">
        <motion.div {...fadeUp} className="flex flex-col gap-4 font-mono text-[11px] tracking-widest uppercase">
          <div className="flex gap-4 opacity-60">
            <span>{num}</span>
            <span>|</span>
            <span>
              {project.category} / {project.year}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="rounded-full border border-paper/25 px-3 py-1 normal-case tracking-normal">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="flex max-w-[480px] flex-col gap-5">
          <SplitText as="p" text={project.desc} stagger={0.012} className="text-lg leading-relaxed opacity-80 md:text-xl" />
          <motion.div {...fadeUp} className="flex gap-6 font-mono text-xs tracking-[0.2em] uppercase">
            {project.live && (
              <RollingLink href={project.live} className="border-b border-paper/40 pb-1">
                Live site ↗
              </RollingLink>
            )}
            <RollingLink href={project.repo} className="border-b border-paper/40 pb-1">
              Source ↗
            </RollingLink>
          </motion.div>
        </div>
      </div>
    </article>
  );
}
