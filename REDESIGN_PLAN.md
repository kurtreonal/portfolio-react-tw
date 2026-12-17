# Portfolio Redesign Plan

Reference site: https://www.gmmohit.com/ (analyzed Dec 17, 2026 from its live HTML, CSS and JS bundles).
Goal: rebuild this portfolio with the same editorial, motion-heavy feel and the same kinds of interactions, using Kurt's own content, colors, type and projects. It must not be a copy of Mohit's branding, text or assets.

---

## 1. How gmmohit.com is built

### Stack (found in the bundles)
| Piece | What it uses |
|---|---|
| Framework | Next.js (App Router, Turbopack build) + Tailwind CSS v4 |
| Animation | Framer Motion (`motion.*`, `useScroll`, `useTransform`, `useSpring`, `useVelocity`, `AnimatePresence`) |
| Smooth scroll | Lenis 1.3 via `ReactLenis root`, `duration: 1.5`, easing `t => min(1, 1.001 - 2^(-10t))` (expo-out), `touchMultiplier: 2` |
| Canvas | Hand-written 2D canvas: cursor trail and a rotating ASCII 3D object |
| No GSAP, no Three.js | Everything is Framer Motion plus small canvas loops |

### Design system
- **Two colors only:** espresso `#3F352C` and bone `#E8E3DA`, plus a `#FCF5EE` page background. Sections alternate dark and light, and there is no theme toggle.
- **Type:** Monument Extended for wide display caps, Circular Std for body text, an italic serif for accents (the first letter of each project name, the ①②③ numerals), and mono for meta labels like `01 | E-COMMERCE / 2025`.
- **One signature easing everywhere:** `cubic-bezier(0.76, 0, 0.24, 1)` (in-out quart) for UI, and `[0.33, 1, 0.68, 1]` (out-cubic) for reveals.
- **Layout:** big type, lots of space, thin rules (`border-b border-current`), uppercase micro-labels with wide letter-spacing.

### Section order
1. **Preloader.** Full-screen espresso panel with "NAME / PORTFOLIO ©2026" at the top left and a giant **rolling-digit counter** (0→100, each digit is a vertical strip moved with `translateY`) that travels down the right edge. On finish it **slides up** (`y: -100%`, 1.2 s, in-out quart).
2. **Nav** (fixed, `mix-blend-difference`, so it inverts over light and dark sections). The logo is stacked on two lines. There are three link columns, each **indented 0/20/40 px** in a staircase, with circled numerals. Each link **rolls**: two copies of the label stacked in an `overflow-hidden` box, and on hover the first slides to `-100%` while the second slides in from `+100%`.
3. **Hero.** Three-line display headline ("Creative. / Designer. / Developer."), with **every letter masked and sliding up** from `translateY(100%)` in a stagger. A portrait **reveals with `clip-path: inset(0 0 0 100%) → inset(0)`** and parallaxes inside its frame (`-10% → 10%`). The intro paragraph reveals **word by word**. The CTA button has a **circular clip-path fill** that grows from the exact point where the cursor enters (`circle(0% at x y) → circle(150% at x y)`) and shrinks back toward the exit point. Below that: a "Core expertise" line.
4. **Works** (dark). A giant faint "WORKS" watermark (`30vw`, 4% opacity). The heading has an **outlined letter** (`-webkit-text-stroke`). Each project is a huge title overlapping a 16:9 video. While scrolling, the media does **grayscale(100%) → grayscale(0%)**, **parallax `20% → -20%`**, and **scale `0.9 → 1.1`**. The whole list also gets a **velocity skew**: `useVelocity(scrollY)` → spring → `skewY(-3°..3°)`. Hovering a card zooms the video to 1.03 over 1.5 s, and a round "↙" badge scales up and rotates its arrow.
5. **About / skill sets** (light). The left column is sticky (heading, a bar that **scales X from 0**, short bio). The right column has three lists (UI design / UX design / Creative dev) with numbered rows that **slide in from the left** in a stagger and highlight on hover.
6. **Services** (dark, `400vh` tall). A **sticky horizontal scroll**: `useScroll` on the section maps `0→1` to `x: 0% → -75%` across four full-screen panels, with a progress bar along the bottom (`width 0→100%`). Panel 1 has a statement line plus an **interactive ASCII 3D shape** (a rotating wireframe drawn as characters in a `<pre>`, warped by the cursor, `cursor-crosshair`). Panels 2–4: (01) Strategy, (02) Visual design, (03) Creative development. Each is a large two-tone title (caps plus italic serif), and hovering shows a `*SYS_MODULE_ACTIVE` tag and brightens the left border.
7. **Footer** (details in §2).
8. **Page transition** for routes: five horizontal bars (20vh each) that **wipe in from the left with a 0.08 s stagger**, the name slides up in the middle, then the bars wipe out to the right.

### Global effects
- **Cursor ribbon trail:** a full-screen `<canvas>` with `mix-blend-difference`. Twenty points follow the mouse with chained lerps (head `0.3`, each segment `0.4`), drawn as a quadratic-curve line that gets thinner and more transparent toward the tail. It is turned off on touch devices (`pointer: coarse`).
- **Magnetic links:** the element follows the cursor at 20% of the offset with a spring, then snaps back on leave.
- Reveal-on-view everywhere uses `whileInView`, `viewport: { once: true }`.

---

## 2. The footer hover effect, in detail

What the footer contains:
- It **overlaps the previous section** with a large top radius (`rounded-t-[80px]`), a soft upward shadow, and a bone background.
- A big serif-ish statement: "Crafting digital legacies through *intentional design.*" (last phrase italic at 60% opacity).
- Five columns with micro-labels: Navigation · Socials · Contact · Local time · Return (the "Top ↑" button **scrolls to top with Lenis** over 2 s using the expo easing, and its arrow circle **lifts 4 px** on hover).
- A bottom bar with ©, "say hello", privacy, and credits. These are at 60% opacity, go to 100% on hover, and get an underline that slides in.
- A **giant outlined name** filling the bottom: `25vw`, transparent fill, `-webkit-text-stroke: max(1px, 0.15vw)` at 12% opacity, pushed down 22% so it is cut off by the footer's bottom edge.

**The hover feel comes from the cursor trail.** The trail is drawn in white with `mix-blend-difference`, so over the light footer it shows up as a **dark ink ribbon** sweeping across the outlined giant name and the links. The footer's own hovers are subtle: links fade to 70%, the arrow lifts, the underline slides in.

**What we will build (same effect, pushed further):**
1. The same canvas ribbon trail (difference blend → it inverts automatically on every section).
2. A giant outlined name at the bottom ("KURT PASCUA"), plus a **cursor spotlight fill**: a second copy of the word with a solid fill, masked by `radial-gradient(circle at var(--x) var(--y), #000 0, transparent 220px)`. Wherever the cursor moves, the outlined letters fill in solid and the area follows the mouse smoothly (spring-lerped CSS variables).
3. The letters **lift slightly toward the cursor** (per-letter `translateY` based on distance, spring-eased), so the name reacts like it is magnetized.
4. Rolling-text hover on every footer link (the same two-copies roll used in the nav), a magnetic "Back to top" button, and a live local clock (Asia/Manila, GMT+8).
5. The footer **slides up over the previous section** as it scrolls into view (parallax curtain reveal).

---

## 3. Your GitHub projects (github.com/kurtreonal)

18 public repos. Proposed grouping:

**Featured** (big cinematic cards, like the Works section):
| # | Repo | Category / year | Notes |
|---|---|---|---|
| 01 | `apm-customs-website` | Client website / 2026 | Live at apmcb.com: real client work, strongest lead |
| 02 | `ai-floorplan-legends-and-symbols-annotation-system` | AI tooling / 2026 | JS app for annotating floorplans |
| 03 | `E-Charting` | Healthcare system / 2025 | PHP, 3★. Charting for patients and nurses |
| 04 | `Unnamed-Fantasy-A-Promise-Kept` | Game / 2026 | Godot (GDScript) |
| 05 | `Queueing-System` | Web app / 2025 | Live on Vercel, 3★ |

**More work** (compact hover list with a floating image preview that follows the cursor):
`iot-dashboard` (2026), `accounting-system` (PHP, 2026), `gym_management` (PHP), `Student_Information_Management_System` (live on Vercel), `Pascua` (Godot game), `Humss-Arts-Museum`, `Hospital-Medical-Center`, `Memory-Card-Game` (Java), `Art-Gallery` (Java).

**Excluded:** `Test`, `kurtreonal` (profile README), `ai-floorplan-analysis` (its description says it's empty), and `portfolio-react-tw` (this site).

**Assets needed:** screenshots already exist for E-Charting, Queueing, Gym, Student Info and Humss. New ones are needed for APM Customs, the AI floorplan tool, the Godot games and the IoT dashboard. I can capture the live sites (apmcb.com, the Vercel apps) automatically with the headless browser. Game screenshots and short `.mp4` clips have to come from you.

---

## 4. Our design direction (similar, not a copy)

| | gmmohit | Ours |
|---|---|---|
| Palette | espresso `#3F352C` / bone `#E8E3DA` | **ink `#141414` / paper `#EDEAE4`** with one accent (**signal orange `#FF4D1A`**) for small details (dot, progress bar, cursor hover state) |
| Display font | Monument Extended (commercial) | **Unbounded** (Google Fonts, free, similarly wide and geometric) |
| Body font | Circular Std (commercial) | **Inter Tight** or **DM Sans** (free) |
| Accent serif | italic serif | **Instrument Serif Italic** (free) |
| Mono | system mono | **JetBrains Mono** |
| Headline | "Creative. Designer. Developer." | e.g. "Developer. / Builder. / Game maker." (your wording) |

The site will use alternating dark and light sections like the reference, so the current dark/light toggle goes away. The difference-blend nav and cursor work on both.

---

## 5. Technical plan

**Keep:** Vite 7, React 19 (with the compiler), Tailwind v4.

**Change:**
- `framer-motion` → `motion` (same library, current package name, `import { motion } from "motion/react"`).
- Add `lenis` (`lenis/react`) for smooth scroll.
- Remove `react-scroll-parallax` (Motion's `useScroll` covers it), FontAwesome and Heroicons (replaced by inline SVG and text glyphs), and `ParticleBackground.jsx` (unused).
- Fonts are self-hosted via `@fontsource/*` packages, so the site doesn't depend on the Google Fonts CDN.

**New structure:**
```
src/
  lib/          easing.js (shared curves), useMousePosition.js, useLocalTime.js
  providers/    SmoothScroll.jsx (Lenis), Loader context
  components/
    fx/         SplitText.jsx (letter/word mask reveal), RollingLink.jsx,
                Magnetic.jsx, FillButton.jsx (clip-path circle), CursorTrail.jsx (canvas),
                Marquee.jsx, RollingCounter.jsx, AsciiShape.jsx
    Preloader.jsx  Navbar.jsx  MobileMenu.jsx
    Hero.jsx  Works.jsx  ProjectCard.jsx  MoreWork.jsx (hover list + image follower)
    About.jsx (sticky left / skill lists)  Services.jsx (horizontal scroll)
    Contact.jsx (big "Let's talk" CTA + marquee)  Footer.jsx (spotlight giant name)
  data/projects.js  data/socials.js
```

**Animation inventory (all on shared easings):**
| Effect | Where | How |
|---|---|---|
| Rolling-digit preloader + slide-up exit | Load | Motion `y` on digit strips, `AnimatePresence` exit; scroll is locked until it's done |
| Letter/word mask reveals | All headings and paragraphs | `SplitText` → `overflow-hidden` wrapper + `y: 100% → 0`, staggered |
| Rolling hover links | Nav, footer, menus | Two stacked copies, CSS `translate-y` with in-out quart |
| Difference-blend fixed nav, staircase links | Nav | `mix-blend-difference` |
| Clip-path image reveal + inner parallax | Hero portrait, project media | `clip-path inset` animate + `useTransform` |
| Cursor-origin circle fill button | CTAs | `clip-path: circle()` from mouse entry and exit points |
| Grayscale→color, scale and parallax on scroll | Project cards | `useScroll` + `useTransform` filters |
| Scroll-velocity skew | Works list | `useVelocity` → `useSpring` → `skewY` |
| Floating image follower | "More work" list | Spring-lerped image following the cursor; swaps per hovered row |
| Sticky horizontal scroll + progress bar | Services / what I do | `400vh` section, `x: 0 → -75%` |
| Interactive ASCII 3D shape | Services intro | Canvas-free `<pre>` renderer, rotating cube or torus, cursor distortion |
| Marquee | Contact CTA | Infinite CSS transform; speed reacts to scroll velocity |
| Cursor ribbon trail | Global | Canvas, 20-point lerp chain, `mix-blend-difference`; off on touch |
| Magnetic elements | Buttons, socials, back-to-top | Spring toward 20% of the cursor offset |
| Footer curtain + spotlight giant name + magnetic letters | Footer | Masked radial gradient on CSS vars + per-letter springs |
| Lenis smooth scroll + anchor scrolling | Global | Expo-out, 1.5 s; nav links call `lenis.scrollTo` |

**Quality bar:**
- `prefers-reduced-motion`: turns off the trail, skew, preloader counter and horizontal scroll (falls back to a vertical stack), and replaces reveals with simple fades.
- Mobile: no cursor effects (`pointer: coarse`), a full-screen menu with staggered links, and the horizontal services section becomes a vertical stack like the reference.
- Performance: only `transform`, `opacity`, `clip-path` and `filter` are animated, with `will-change` only while animating. Images are lazy-loaded, videos are muted, inline and preloaded as metadata only.
- Accessibility: split text keeps an `aria-label` on the parent with the per-letter spans `aria-hidden`, visible focus rings, semantic landmarks.
- Fix while redesigning: the "Gmail" contact currently links to `accounts.google.com/...AddMailService` and should be a `mailto:` link.
- Both deploy targets keep working (`npm run build` for Vercel, `npm run build:gh` for GitHub Pages).

---

## 6. Phases

1. **Foundation.** Swap dependencies, fonts, color tokens in Tailwind `@theme`, Lenis provider, shared easing, project data from GitHub.
2. **FX primitives.** SplitText, RollingLink, Magnetic, FillButton, CursorTrail, RollingCounter.
3. **Sections.** Preloader → Nav and mobile menu → Hero → Works → More work → About → Services → Contact.
4. **Footer.** Curtain reveal, spotlight giant name, magnetic letters, rolling links, local clock, Lenis back-to-top.
5. **Polish.** Reduced motion, mobile pass, Lighthouse pass, cross-browser check (Safari `-webkit-text-stroke` and `clip-path`), screenshots of every section at desktop and mobile for your review.

## 7. What I need from you
- Headline wording and a short bio (or I'll draft them from your current About text).
- Game screenshots or clips (Godot projects), and whether `apm-customs-website` can be shown publicly as client work.
- Whether to use my palette in §4 or match the reference's warm brown/bone more closely.
