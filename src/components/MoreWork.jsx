import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ARCHIVE } from "../data/projects";
import { EASE_OUT } from "../lib/easing";
import { useIsTouch } from "../lib/media";

// GitHub mark (Simple Icons, CC0).
const GITHUB_PATH =
  "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";

const repoName = (item) => (item.repo ?? item.href.split("/").pop()).replace(/_/g, " ");

/** Preview layer for one row: its screenshot, or a card naming the repository. */
function Preview({ item }) {
  if (item.image) return <img src={item.image} alt="" className="size-full object-cover object-top" />;
  return (
    <div className="flex size-full flex-col justify-between bg-paper p-6 text-ink">
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[30px]" aria-hidden="true">
        <path d={GITHUB_PATH} />
      </svg>
      <div className="flex flex-col gap-1.5">
        <span className="font-mono text-[11px] tracking-[0.1em] text-ink/65">KURTREONAL /</span>
        <span className="font-display text-xl leading-[1.05] font-semibold tracking-[-0.02em] break-words">{repoName(item)}</span>
      </div>
    </div>
  );
}

/**
 * Archive list. Hovering a row fills it and shows a tilted preview card that
 * trails the cursor; inside it, the previews are stacked so moving down the
 * list slides the next one up into view (and moving up slides it down).
 */
export default function MoreWork() {
  const touch = useIsTouch();
  const wrap = useRef(null);
  const card = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(-1);
  const [inside, setInside] = useState(false);
  const shown = inside && active >= 0;

  const place = () => {
    const { x, y } = pos.current;
    if (card.current) {
      card.current.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(-4deg) scale(${shown ? 1 : 0})`;
    }
  };
  useEffect(place);

  const move = (e) => {
    const r = wrap.current.getBoundingClientRect();
    pos.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    if (!inside) setInside(true);
    place();
  };

  const slide = (i) => (active < 0 ? "100%" : i < active ? "-100%" : i > active ? "100%" : "0%");

  return (
    <div
      ref={wrap}
      className="relative mx-5 mt-40 md:mx-12 md:mt-[220px] lg:mx-16"
      onMouseMove={touch ? undefined : move}
      onMouseLeave={() => {
        setInside(false);
        setActive(-1);
      }}
    >
      <div className="mb-7 flex justify-between font-mono text-[11px] tracking-[0.15em] text-paper/55 uppercase">
        <span>More from the archive</span>
        <span>({String(ARCHIVE.length).padStart(2, "0")})</span>
      </div>

      <ul className="border-t border-paper/20">
        {ARCHIVE.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, x: -72 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="border-b border-paper/20"
          >
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 overflow-hidden py-6 md:grid-cols-[64px_1.4fr_1fr_0.6fr_48px] md:py-[30px]"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-quart group-hover:scale-y-100 group-focus-visible:scale-y-100" />
              <span className="relative font-mono text-xs text-paper/55 transition-all duration-500 group-hover:translate-x-4 group-hover:text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="relative font-display text-xl font-medium tracking-[-0.02em] uppercase transition-all duration-500 ease-quart group-hover:translate-x-4 group-hover:text-ink md:text-[28px]">
                {item.title}
              </span>
              <span className="relative hidden font-mono text-xs tracking-[0.08em] text-paper/55 uppercase transition-all duration-500 group-hover:translate-x-4 group-hover:text-ink md:block">
                {item.category}
              </span>
              <span className="relative hidden font-mono text-xs text-paper/55 transition-all duration-500 group-hover:translate-x-4 group-hover:text-ink md:block">
                {item.tech} · {item.year}
              </span>
              <span className="relative flex justify-end transition-colors duration-500 group-hover:text-ink">
                <ArrowUpRight className="size-[22px] transition-transform duration-500 ease-quart group-hover:rotate-45" strokeWidth={1.6} aria-hidden="true" />
              </span>
            </a>
          </motion.li>
        ))}
      </ul>

      {!touch && (
        <div
          ref={card}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 z-30 hidden h-[210px] w-[320px] transition-[transform,opacity] duration-[650ms,350ms] ease-out-cubic md:block"
          style={{ opacity: shown ? 1 : 0 }}
        >
          <div className="relative size-full overflow-hidden bg-ink-2 shadow-[0_30px_70px_rgba(0,0,0,0.55)]">
            {ARCHIVE.map((item, i) => (
              <div
                key={item.title}
                className="absolute inset-0 transition-transform duration-700 ease-quart"
                style={{ transform: `translateY(${slide(i)})` }}
              >
                <Preview item={item} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
