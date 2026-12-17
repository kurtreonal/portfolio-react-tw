import { useScrollTo } from "../../lib/useScrollTo";
import { useSectionWipe } from "../../providers/SectionWipe";

/**
 * Link whose label rolls: the visible copy slides up and an identical copy
 * slides in from below. In-page "#anchors" run the section wipe (or a smooth
 * scroll outside the wipe provider).
 */
export default function RollingLink({ href, children, prefix, className = "", onClick, ...rest }) {
  const scrollTo = useScrollTo();
  const wipe = useSectionWipe();
  const isAnchor = href?.startsWith("#");
  const isExternal = /^https?:/.test(href ?? "");

  const handleClick = (e) => {
    onClick?.(e);
    if (isAnchor && !e.defaultPrevented) {
      e.preventDefault();
      if (wipe) wipe(href);
      else scrollTo(href === "#home" ? 0 : href);
    }
  };

  const label = (
    <>
      {prefix && <span className="mr-1.5 font-serif text-[0.85em] italic">{prefix}</span>}
      {children}
    </>
  );

  return (
    <a
      href={href}
      onClick={handleClick}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group/roll relative inline-flex overflow-hidden ${className}`}
      {...rest}
    >
      <span className="flex items-center transition-transform duration-500 ease-quart group-hover/roll:-translate-y-full group-focus-visible/roll:-translate-y-full">
        {label}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex translate-y-full items-center transition-transform duration-500 ease-quart group-hover/roll:translate-y-0 group-focus-visible/roll:translate-y-0"
      >
        {label}
      </span>
    </a>
  );
}
