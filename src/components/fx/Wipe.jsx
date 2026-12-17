import { useRef } from "react";
import { useInView } from "motion/react";

/**
 * Reveals its text top to bottom through a soft mask.
 * - `play`: if given, runs when true (e.g. after the preloader); otherwise runs
 *   the first time the element scrolls into view.
 */
export default function Wipe({ as: Tag = "p", play, delay = 0, className = "", style, children, ...rest }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const on = play === undefined ? seen : play;
  return (
    <Tag
      ref={ref}
      className={`text-wipe ${on ? "is-in" : ""} ${className}`}
      style={{ animationDelay: `${delay}s`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
