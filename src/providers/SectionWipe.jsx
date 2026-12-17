import { createContext, useCallback, useContext, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { usePrefersReducedMotion } from "../lib/media";

const WipeContext = createContext(null);

const BARS = [0, 0.06, 0.12, 0.18, 0.24];
const JUMP_AT = 700; // ms: the bars fully cover the screen here
const CLEAR_AT = 1650; // ms: the last bar has left

const labelFor = (href) => {
  const id = href.replace(/^#/, "");
  return id.charAt(0).toUpperCase() + id.slice(1);
};

/**
 * Section-to-section transition: five ink bars sweep in from the left with a
 * label, the page jumps while the screen is covered, then the bars sweep out.
 */
export function SectionWipeProvider({ children }) {
  const lenis = useLenis();
  const reduced = usePrefersReducedMotion();
  const [wipe, setWipe] = useState(null);
  const timers = useRef([]);

  const go = useCallback(
    (href) => {
      const el = href === "#home" ? null : document.querySelector(href);
      if (href !== "#home" && !el) return;
      const jump = () => {
        if (lenis) lenis.scrollTo(el ?? 0, { immediate: true, force: true });
        else window.scrollTo({ top: el ? el.getBoundingClientRect().top + window.scrollY : 0 });
      };
      if (reduced) return jump();
      timers.current.forEach(clearTimeout);
      setWipe({ key: Date.now(), label: labelFor(href) });
      timers.current = [setTimeout(jump, JUMP_AT), setTimeout(() => setWipe(null), CLEAR_AT)];
    },
    [lenis, reduced],
  );

  return (
    <WipeContext.Provider value={go}>
      {children}
      {wipe && (
        <div key={wipe.key} className="pointer-events-none fixed inset-0 z-[9990] flex flex-col" aria-hidden="true">
          {BARS.map((d) => (
            <span key={d} className="wipe-bar flex-1 bg-ink-2" style={{ animationDelay: `${d}s` }} />
          ))}
          <span className="wipe-label absolute inset-x-0 top-1/2 -mt-[0.5em] text-center font-display text-[clamp(40px,6vw,88px)] leading-none font-semibold tracking-[-0.04em] text-paper uppercase">
            {wipe.label}
            <span className="text-accent">.</span>
          </span>
        </div>
      )}
    </WipeContext.Provider>
  );
}

/** Returns go("#section"): runs the bar wipe, then jumps to the section. */
export const useSectionWipe = () => useContext(WipeContext);
