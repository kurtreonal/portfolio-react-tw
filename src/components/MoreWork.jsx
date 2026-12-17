import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import ProjectCover from "./ProjectCover";
import { ARCHIVE } from "../data/projects";
import { EASE_OUT, EASE_QUART } from "../lib/easing";
import { useIsTouch } from "../lib/media";

/**
 * Archive list. Hovering a row slides its title and shows a preview card that
 * follows the cursor on a spring, swapping image per row.
 */
export default function MoreWork() {
  const touch = useIsTouch();
  const [active, setActive] = useState(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 22, mass: 0.6 });
  const y = useSpring(my, { stiffness: 180, damping: 22, mass: 0.6 });

  const move = (e) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <div className="relative mx-auto mt-40 w-full max-w-[1500px] px-5 md:mt-60 md:px-12 lg:px-16" onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <div className="mb-8 flex items-end justify-between font-mono text-[11px] tracking-widest uppercase opacity-60">
        <span>More from the archive</span>
        <span>({String(ARCHIVE.length).padStart(2, "0")})</span>
      </div>

      <ul className="border-t border-paper/20">
        {ARCHIVE.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: (i % 4) * 0.05 }}
            className="border-b border-paper/20"
          >
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 overflow-hidden py-6 md:grid-cols-[4rem_1.4fr_1fr_0.6fr_3rem] md:py-8"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-500 ease-quart group-hover:scale-y-100" />
              <span className="relative font-mono text-xs opacity-50 transition-colors duration-500 group-hover:text-ink">{String(i + 1).padStart(2, "0")}</span>
              <span className="relative font-display text-xl font-medium tracking-tight uppercase transition-all duration-500 ease-quart group-hover:translate-x-4 group-hover:text-ink md:text-3xl">
                {item.title}
              </span>
              <span className="relative hidden font-mono text-xs tracking-wider uppercase opacity-60 transition-colors duration-500 group-hover:text-ink md:block">{item.category}</span>
              <span className="relative hidden font-mono text-xs tracking-wider opacity-60 transition-colors duration-500 group-hover:text-ink md:block">
                {item.tech} · {item.year}
              </span>
              <span className="relative text-right text-xl transition-all duration-500 ease-quart group-hover:rotate-45 group-hover:text-ink">↗</span>
            </a>
          </motion.li>
        ))}
      </ul>

      {!touch && (
        <motion.div className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block" style={{ x, y }} aria-hidden="true">
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key="preview"
                className="-mt-[110px] -ml-[160px] h-[220px] w-[320px] overflow-hidden rounded-sm shadow-2xl"
                initial={{ scale: 0, rotate: -8 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 0, rotate: 8 }}
                transition={{ duration: 0.5, ease: EASE_QUART }}
              >
                <motion.div
                  className="flex h-full w-full flex-col"
                  animate={{ y: `${-active * 100}%` }}
                  transition={{ duration: 0.6, ease: EASE_QUART }}
                >
                  {ARCHIVE.map((item) => (
                    <div key={item.title} className="h-full w-full shrink-0">
                      {item.image ? (
                        <img src={item.image} alt="" className="h-full w-full object-cover object-top" />
                      ) : (
                        <ProjectCover motif={item.cover} />
                      )}
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
