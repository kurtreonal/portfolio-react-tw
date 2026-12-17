/**
 * Generated artwork for projects that don't have a screenshot yet.
 * Each motif is a simple SVG drawn in the site's ink/paper/accent palette.
 */
const motifs = {
  floorplan: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="120" y="70" width="560" height="310" />
      <path d="M120 210h190v170M310 70v90M310 210h120v-140M430 210v170M560 70v150h120M560 270h120" />
      <path d="M310 160a50 50 0 0 1 50-50M430 330a50 50 0 0 1 50 50" strokeDasharray="4 6" />
      <g stroke="var(--color-accent)" strokeWidth="2.5">
        <rect x="150" y="100" width="34" height="34" />
        <circle cx="370" cy="290" r="17" />
        <path d="M610 120l20 34h-40z" />
        <rect x="470" y="110" width="40" height="22" />
      </g>
      <g fontFamily="var(--font-mono)" fontSize="11" fill="currentColor" stroke="none" letterSpacing="2">
        <text x="190" y="122">SYM_01</text>
        <text x="392" y="294">SYM_07</text>
        <text x="636" y="152">SYM_12</text>
        <text x="514" y="126">LEGEND</text>
      </g>
    </g>
  ),
  fantasy: (
    <g>
      {Array.from({ length: 70 }, (_, i) => (
        <circle key={i} cx={(i * 137) % 800} cy={(i * 89) % 260} r={i % 7 === 0 ? 1.8 : 0.9} fill="currentColor" opacity={0.3 + (i % 5) / 8} />
      ))}
      <circle cx="560" cy="120" r="46" fill="var(--color-accent)" />
      <path d="M0 330 L120 250 L210 310 L330 200 L450 300 L560 230 L680 300 L800 240 V450 H0Z" fill="currentColor" opacity="0.18" />
      <path d="M0 380 L150 300 L260 360 L400 280 L520 350 L650 290 L800 350 V450 H0Z" fill="currentColor" opacity="0.35" />
    </g>
  ),
  iot: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M80 320 C 180 320, 200 180, 300 200 S 440 330, 520 260 S 660 120, 720 150" />
      <path d="M80 360 C 200 340, 260 300, 380 320 S 600 260, 720 290" opacity="0.4" />
      <circle cx="300" cy="200" r="6" fill="var(--color-accent)" stroke="none" />
      <circle cx="520" cy="260" r="6" fill="var(--color-accent)" stroke="none" />
      <path d="M80 100h640M80 180h640M80 260h640M80 340h640" opacity="0.12" />
    </g>
  ),
  ledger: (
    <g stroke="currentColor" strokeWidth="2" fill="none">
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <path key={r} d={`M120 ${110 + r * 45}h560`} opacity={r === 0 ? 1 : 0.3} />
      ))}
      {[150, 330, 520].map((x, i) => (
        <rect key={x} x={x} y={330 - (i + 1) * 60} width="80" height={(i + 1) * 60} fill={i === 2 ? "var(--color-accent)" : "currentColor"} opacity={i === 2 ? 1 : 0.25} stroke="none" />
      ))}
    </g>
  ),
  cards: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      {[0, 1, 2, 3].map((c) => (
        <rect key={c} x={190 + c * 110} y={130 + (c % 2) * 30} width="90" height="130" rx="8" transform={`rotate(${(c - 1.5) * 6} ${235 + c * 110} 200)`} fill={c === 2 ? "var(--color-accent)" : "none"} />
      ))}
    </g>
  ),
  grid: (
    <g stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.6">
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`v${i}`} d={`M${80 + i * 80} 60V390`} />
      ))}
      {Array.from({ length: 5 }, (_, i) => (
        <path key={`h${i}`} d={`M80 ${60 + i * 82}H720`} />
      ))}
      <rect x="240" y="142" width="160" height="164" fill="var(--color-accent)" stroke="none" opacity="1" />
    </g>
  ),
};

export default function ProjectCover({ motif = "grid", title, className = "" }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-ink-2 text-paper grain ${className}`}>
      <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {motifs[motif] ?? motifs.grid}
      </svg>
      {title && (
        <span className="absolute bottom-4 left-4 font-mono text-[10px] tracking-[0.25em] uppercase opacity-60 md:bottom-6 md:left-6">
          {title} · preview
        </span>
      )}
    </div>
  );
}
