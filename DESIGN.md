---
name: Skeilo
description: Software a medida para pymes y SaaS latinoamericanos — página de marketing.
colors:
  navy: "#0b1e3f"
  navy-deep: "#071530"
  navy-soft: "#123566"
  blue: "#2563eb"
  blue-soft: "#e3ebfd"
  mint: "#00e0b8"
  graphite: "#1c2533"
  fog: "#f4f6fa"
  paper-deep: "#e9edf5"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(28px, 4vw, 60px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.03em"
rounded:
  sm: "10px"
  md: "14px"
  lg: "20px"
  xl: "28px"
  pill: "999px"
spacing:
  section-desktop: "96px"
  section-tablet: "64px"
  section-mobile: "52px"
  grid-gap: "20px"
components:
  button-primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "15px 26px"
  button-primary-hover:
    backgroundColor: "{colors.navy}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    rounded: "{rounded.md}"
    padding: "15px 26px"
  button-dark-primary:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.md}"
    padding: "16px 30px"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.lg}"
    padding: "24px"
  panel:
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "32px 28px"
---

# Design System: Skeilo — Panel de Producto

## Overview

**Creative North Star: "Panel de Producto"**

Skeilo's marketing page reads like the site of a real shipped product, not a generic AI-agency pitch. The dominant register is a light, confident paper canvas — most of the page is white or cool fog, with graphite body text, never pure black. Proof is staged inside dark navy gradient panels that punctuate the light flow at specific, repeatable moments: a product screenshot in a browser-chrome frame, a feature stat, a 2×2 services grid, a four-cell results band, and the closing contact CTA. The dark panel is never the ground — it is always a bounded, shadow-lifted surface sitting on top of the light page, the one place accent color (mint) and heavier contrast live.

This replaced an earlier, rejected register: a full-page dark background with blurred ambient glow blobs, gradient-clipped stat numbers, eyebrow/kicker labels, and emoji icons. None of that survives. The page shows only real artifacts — two real product screenshots (KIVA, skeiloPos) inside an honest three-dot window-chrome frame, drawn-SVG icons in one stroke weight, and a testimonial section that stays a candid, dashed-border placeholder rather than an invented quote.

**Key Characteristics:**
- Light paper ground (white / fog) as the page's resting state; dark gradient panels are the exception, used only for proof.
- Six-color brand system with a strict light/dark accent split: blue is the on-light accent, mint is reserved for dark grounds.
- Real screenshots framed in a shared "browser window" convention (three dots + mono-font URL label), never an invented UI.
- Sora for display headings, Inter for body copy, IBM Plex Mono for labels and any measured figure.
- No eyebrow/kicker labels, no emoji or unicode-arrow icons, no scroll-triggered entrance motion — content renders visible immediately.

## Colors

The palette is six base brand colors plus a small set of derived tonal variants — no new hues were introduced for this build.

### Primary
- **Deep Navy** (`#0b1e3f`, `--color-navy`): dark panel gradients, logotype, primary text links, navbar CTA fill.
- **Navy Deep** (`#071530`, `--color-navy-deep`): the darkest gradient stop, footer background, text-on-mint (Contact's CTA label).
- **Navy Soft** (`#123566`, `--color-navy-soft`): the lightest gradient stop, used only at the top edge of `--gradient-panel`.

### Secondary
- **Electric Blue** (`#2563eb`, `--color-blue`): the on-light accent — every primary button and link that sits on the white/fog ground (Hero's WhatsApp CTA, Navbar hover underline, Portfolio's metric line, link underlines). Never used on a dark panel.
- **Blue Mist** (`#e3ebfd`, `--color-blue-soft`): FAQ's open-state icon background; the only tint of blue used as a fill.

### Tertiary
- **Signature Mint** (`#00e0b8`, `--color-mint`): the one color reserved exclusively for dark grounds — service-card icons, the Resultados stat figures, the footer logo dot, and the Contact section's filled CTA button (the single on-dark button fill in the system). It never appears as a fill or text color on the light page.

### Neutral
- **Graphite** (`#1c2533`, `--color-graphite` / `--ink`): body text color everywhere on the light ground.
- **Fog** (`#f4f6fa`, `--color-fog` / `--color-paper-alt`): the alternate light-section band and FAQ's closed-icon chip background.
- **Paper Deep** (`#e9edf5`): a slightly deeper fog step, used for the Testimonio placeholder avatar.
- **White** (`#ffffff`): the base page ground, card backgrounds, and text color on dark panels alongside the `--ink-on-navy` tints (`rgba(255,255,255,0.92)` / `0.64`).

### Named Rules
**The Mint-on-Dark-Only Rule.** Mint (`--color-mint`) fills or colors text only when the surface beneath it is a dark panel (`--gradient-panel` or `--color-navy-deep`). On the light page, the equivalent role is always blue. This rule was violated once during this build (a mint-filled Hero CTA) and caught in finish review; the shipped Hero CTA is blue.

**The Real Screenshot Rule.** Every screenshot frame (Hero, Portfolio) shows one of the two real shipped products inside the shared three-dot browser-chrome convention. No invented dashboard or UI mockup is staged as proof.

## Typography

**Display Font:** Sora (with sans-serif fallback) — headings and numerals set in display weight.
**Body Font:** Inter (with system-ui, sans-serif fallback) — all running copy.
**Label/Mono Font:** IBM Plex Mono (with monospace fallback) — window-chrome URL labels, sector tags, footer copyright, and every measured figure (`.figure` utility: tabular-nums).

**Character:** Sora's geometric weight gives headlines a confident, product-marketing voice; Inter keeps body copy plain and legible; IBM Plex Mono marks anything that reads as data or metadata, echoing a real product's own UI chrome.

### Hierarchy
- **Display** (700, `clamp(28px, 4vw, 60px)`, 1.05–1.1 line-height): section H2s and the Hero H1, always in Sora, `-0.02em` letter-spacing.
- **Title** (600, 19–21px, Sora): card and FAQ-trigger headings (service card titles, case-study titles).
- **Body** (400, 14.5–18px, Inter, 1.6 line-height): paragraph copy; hero subhead runs up to 56ch max width.
- **Label** (500–600, 11.5–15px, Inter or IBM Plex Mono): button labels, nav links, trust-list items, sector tags (mono, uppercase, `0.08em` tracking).
- **Figure** (600, `.figure` class, IBM Plex Mono, tabular-nums): Resultados' stat numbers only — the one place numerals get their own font.

### Named Rules
**The No-Kicker Rule.** No eyebrow/kicker label appears above any heading anywhere in the system. Headings carry their own weight through size and Sora's display character, not a small label above them.

## Layout

Sections run full-width with a centered inner container (`max-width: 1180px` for most content sections, `1280px` for nav/footer, narrower `840px`/`1080px` for FAQ and the Contact/Hero panels respectively), horizontal padding `24px` desktop down to `18px` mobile.

Vertical rhythm: section padding is `96px` top/bottom at desktop, stepping down to `64px` at the `980px` breakpoint and `52px` at `620px`. Grids (Services 2×2, Equipo, Portfolio cases) share a `20–24px` gap and collapse from 2 columns to 1 at `620px`. Resultados' four-cell stat band uses hairline borders instead of gaps, in a 4-column desktop / 2-column tablet / 1-column mobile grid. The Hero's floating fact-card is absolutely positioned overlapping the screenshot panel's bottom edge at desktop, and becomes a static stacked block below `980px`.

## Elevation & Depth

Depth is structural, not ambient — the system uses two defined shadow levels and no blurred glow/ambient-light effects (the earlier register's blurred glow blobs were removed entirely). Every raised surface (card or dark panel) is lifted off the page with a real, directional soft shadow.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 1px 2px rgba(11,30,63,0.05), 0 16px 32px -22px rgba(11,30,63,0.22)`, `--shadow-card`): white cards — FAQ items, team cards, case-study cards, the Hero floating fact-card.
- **Panel** (`box-shadow: 0 2px 4px rgba(7,21,48,0.08), 0 36px 64px -24px rgba(7,21,48,0.42)`, `--shadow-panel`): every dark gradient panel — Hero's screenshot frame, Services cards, Resultados band, Contact's closing CTA — and a card's hover state (Portfolio case cards lift from `--shadow-card` to `--shadow-panel` on hover).

### Named Rules
**The No-Glow Rule.** No blurred ambient glow, radial gradient blob, or soft-focus light effect appears anywhere. Depth comes only from the two defined box-shadows above.

## Shapes

Radius is a five-step scale from tight to generous: `10px` (sm — small chips, nav CTA), `14px` (md — buttons, screenshot inner crop), `20px` (lg — cards, FAQ items, service cards), `28px` (xl — dark panels, Contact's CTA block, Portfolio case cards), and a `999px` pill (FAQ's icon chip). No sharp corners appear on any interactive or card surface; the system is uniformly soft-cornered, scaling radius up with a surface's size rather than using one fixed value everywhere. Borders are hairline and low-contrast (`rgba(11,30,63,0.13)` light-ground, `rgba(255,255,255,0.16)` on dark panels), used for card outlines and the Resultados stat-grid dividers — never a heavy or high-contrast stroke.

## Components

### Buttons
- **Shape:** `14px` radius (`--radius-md`), consistent across every button variant.
- **Primary (on light):** blue fill (`#2563eb`), white text, `15px 26px` padding; hover darkens to navy and lifts `-1px`. Used for every CTA sitting on the white/fog ground (Hero, Navbar).
- **Primary (on dark panel):** mint fill (`#00e0b8`), navy-deep text; the one CTA variant that uses mint as a fill, reserved for Contact's closing panel.
- **Secondary / Ghost:** transparent background, 1px border (`--line-strong` on light, `--line-on-navy` on dark), text color inherits ink; hover fills white (on light) or brightens border to mint (on dark).

### Cards / Containers
- **Corner Style:** `20px` (service/FAQ/team cards) or `28px` (case-study cards, dark panels).
- **Background:** white on light cards; `--gradient-panel` (navy-soft → navy → navy-deep, 160°) on proof panels.
- **Shadow Strategy:** see Elevation & Depth — `--shadow-card` at rest, `--shadow-panel` on hover for interactive cards.
- **Border:** 1px hairline on white cards only; dark panels carry no border, just the shadow.
- **Internal Padding:** `24–32px` typical; `60px 48px` for the larger Contact CTA block.

### Screenshot Window (signature component)
The shared framing device for every real product screenshot. A dark gradient-panel wrapper holds a chrome bar (three 8–10px colored dots — red/yellow/green — plus a right-aligned IBM-Plex-Mono URL label) above the image, which sits in a white-backed, slightly-rounded inner crop. Used identically in Hero (the skeiloPos shot) and Portfolio (both case cards), establishing one visual grammar for "this is a real screen."

### Inputs / Fields
No form inputs exist in the shipped page (contact happens via WhatsApp/email links, not a form) — not documented because none exist.

### Navigation
Sticky, white background, hairline bottom border. Text links in graphite-muted, hover underlines in blue with `2px` thickness; the CTA is a solid navy pill-cornered (`10px`) button with an arrow icon that nudges right on hover. Collapses to logo + CTA only below `980px` (link list hidden, no hamburger menu implemented).

### FAQ Accordion
Single-open accordion using a `grid-template-rows: 0fr → 1fr` transition (not height/max-height), with a circular icon chip that rotates 180° and recolors from fog/navy to blue-soft/blue when open. One item open at a time.

## Do's and Don'ts

### Do:
- **Do** keep mint strictly to dark-panel surfaces (icons, stat figures, the Contact CTA fill, the footer logo dot) — never as a fill or text color on the light page.
- **Do** frame every real product screenshot in the shared three-dot browser-chrome window, with a mono-font URL label.
- **Do** use IBM Plex Mono with tabular-nums (the `.figure` utility) for any numeral that represents a measured or counted value.
- **Do** scale radius with surface size: `10px` small chips → `14px` buttons → `20–28px` cards and panels.
- **Do** lift every raised surface with one of the two defined shadows (`--shadow-card` / `--shadow-panel`); never a blurred glow.

### Don't:
- **Don't** add an eyebrow/kicker label above a heading. The system has none; headings carry their own weight.
- **Don't** use emoji or unicode arrows as icons. Only the drawn single-stroke-weight SVG icon set appears.
- **Don't** reintroduce scroll-triggered entrance motion (hide-then-fade on `data-reveal`). It was removed project-wide for this build; content renders visible immediately. `src/components/Diagnostico.astro` still carries `data-reveal` attributes from before the removal — it is a pre-existing orphaned file excluded from this system, not a pattern to extend.
- **Don't** invent a client-logo strip, a fabricated reviewer quote, or a dashboard screenshot Skeilo doesn't actually have. Testimonio stays an honest dashed-border placeholder until a real review exists.
- **Don't** add a blurred ambient glow / radial gradient blob anywhere. Depth comes only from the two defined box-shadows.
