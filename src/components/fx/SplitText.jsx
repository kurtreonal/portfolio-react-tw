import { motion } from "motion/react";
import { EASE_OUT } from "../../lib/easing";

const unit = {
  hidden: { y: "110%" },
  show: { y: "0%" },
};

/**
 * Masked text reveal. Splits `text` into lines ("\n"), then words or characters,
 * and slides each piece up out of an overflow-hidden mask in a stagger.
 *
 * - `by`: "char" | "word"
 * - `play`: if given, animates when true (e.g. after the preloader);
 *           otherwise animates when scrolled into view.
 */
export default function SplitText({
  text,
  as = "span",
  by = "word",
  className = "",
  lineClassName = "",
  delay = 0,
  stagger,
  duration = 0.9,
  play,
  once = true,
  amount = 0.4,
}) {
  const Tag = motion[as] ?? motion.span;
  const lines = String(text).split("\n");
  const step = stagger ?? (by === "char" ? 0.025 : 0.04);

  const trigger =
    play === undefined
      ? { initial: "hidden", whileInView: "show", viewport: { once, amount } }
      : { initial: "hidden", animate: play ? "show" : "hidden" };

  let index = 0;
  const piece = (content, key) => {
    const i = index++;
    return (
      <span key={key} className="inline-block overflow-hidden align-bottom pb-[0.12em] -mb-[0.12em]">
        <motion.span
          className="inline-block will-change-transform"
          variants={unit}
          transition={{ duration, ease: EASE_OUT, delay: delay + i * step }}
        >
          {content}
        </motion.span>
      </span>
    );
  };

  return (
    <Tag className={className} aria-label={String(text).replace(/\n/g, " ")} {...trigger}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" className={`block ${lineClassName}`}>
          {line.split(" ").map((word, wi, words) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {by === "char" ? [...word].map((ch, ci) => piece(ch, ci)) : piece(word, 0)}
              {wi < words.length - 1 ? "\u00A0" : null}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
