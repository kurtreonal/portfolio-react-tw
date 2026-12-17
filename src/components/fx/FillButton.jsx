import { useRef, useState } from "react";
import { motion } from "motion/react";
import { EASE_QUART } from "../../lib/easing";

/**
 * Pill button whose fill grows as a circle from the exact point the cursor
 * enters, and shrinks back toward the point it leaves.
 */
export default function FillButton({ children, href, onClick, tone = "ink", className = "", ...rest }) {
  const ref = useRef(null);
  const [state, setState] = useState({ x: 0, y: 0, on: false });

  const at = (e, on) => {
    const r = ref.current.getBoundingClientRect();
    setState({ x: e.clientX - r.left, y: e.clientY - r.top, on });
  };

  const colors = {
    ink: { border: "border-ink", text: "text-ink", fill: "bg-ink", fillText: "text-paper" },
    paper: { border: "border-paper", text: "text-paper", fill: "bg-paper", fillText: "text-ink" },
    // Solid ink pill that floods orange from the cursor, text turning ink.
    accent: { border: "border-ink bg-ink", text: "text-paper", fill: "bg-accent", fillText: "text-ink" },
  }[tone];

  const Tag = href ? "a" : "button";
  const external = /^https?:/.test(href ?? "");

  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseEnter={(e) => at(e, true)}
      onMouseLeave={(e) => at(e, false)}
      onFocus={() => setState((s) => ({ ...s, on: true }))}
      onBlur={() => setState((s) => ({ ...s, on: false }))}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full border px-8 py-4 font-mono text-xs tracking-[0.2em] uppercase ${colors.border} ${className}`}
      {...rest}
    >
      <span className={`relative z-10 flex items-center gap-2.5 ${colors.text}`}>{children}</span>
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-px z-20 flex items-center justify-center ${colors.fill}`}
        initial={false}
        animate={{
          clipPath: `circle(${state.on ? 150 : 0}% at ${state.x}px ${state.y}px)`,
        }}
        transition={{ duration: 0.7, ease: EASE_QUART }}
      >
        <span className={`flex items-center gap-2.5 ${colors.fillText}`}>{children}</span>
      </motion.span>
    </Tag>
  );
}
