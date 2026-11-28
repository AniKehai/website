---

name: "AniKehai Obsidian"
description: "Production design system for AniKehai (Next.js + TypeScript + Tailwind CSS), blending developer-tool minimalism with Discord's native dark profile UI, Sky Blue (#7BC8F6) primaries, and Plum-Violet (#7C5D8C) accents."
---

## Overview

AniKehai is an open-source browser extension that turns active anime episodes into live Discord Rich Presence without any desktop app. The visual system embodies **kehai (気配)** — a subtle, weightless presence — anchored by the AniKehai mascot's **Sky Blue (`#7BC8F6`)** and **Plum-Violet (`#7C5D8C`)** palette over deep plum-obsidian slate surfaces (`#0B0A0F`).

The aesthetic is **High-Craft Dark Mode**: tactile, developer-tool minimalism paired with Discord's native dark profile card styling. Every surface is intentional, avoiding heavy drop shadows, decorative clutter, or repetitive text.

## Colors

The palette is derived directly from the AniKehai mascot logo: **Sky Blue (`#7BC8F6`)** serves as the primary interactive brand color (paired with `#0B0A0F` dark text for crisp `10.8:1` contrast), **Plum-Violet (`#7C5D8C`)** provides structural borders and ambient depth, and **Deep Plum-Obsidian (`#0B0A0F` → `#12101A` → `#191624`)** grounds the canvas. Discord Blurple (`#5865F2`) and Live Emerald (`#22C55E`) handle Discord-specific accents and verification indicators.

In Next.js + Tailwind CSS, expose these tokens as CSS custom properties in `app/globals.css` and map them in `tailwind.config.ts` (or `@theme inline` if using Tailwind v4) so semantic classes (`bg-surface`, `text-on-surface`, `bg-surface-container`, `border-outline`, `bg-primary`, `text-on-primary`) work identically across all routes and support theme switching if desired.

```yaml
colors:
    surface: "#0B0A0F"
    on-surface: "#F4F4F8"
    surface-container-low: "#12101A"
    surface-container: "#191624"
    surface-discord: "#111214"
    on-surface-variant: "#B2AFC4"
    outline: "#7C5D8C"
    primary: "#7BC8F6"
    on-primary: "#0B0A0F"
    accent: "#7BC8F6"
    plum: "#7C5D8C"
    discord: "#5865F2"
    on-discord: "#FFFFFF"
    success: "#22C55E"
    warning: "#F59E0B"
    error: "#EF4444"
```

## Typography

A tight-tracked geometric sans-serif (**Plus Jakarta Sans**) drives headlines for sharp presence, paired with **Geist** for crisp UI legibility and **Geist Mono** for version badges (`v2.9.1`), domain pills (`hianime.fm`), and live tabular Discord timestamps (`13:15 / 23:50`).

In Next.js, load `Plus_Jakarta_Sans`, `Geist`, and `Geist_Mono` via `next/font/google` in `app/layout.tsx`, bind them to CSS variables (`--font-display`, `--font-sans`, `--font-mono`), and map those variables in Tailwind's `fontFamily` scale.

```yaml
typography:
    display-lg:
        fontFamily: "Plus Jakarta Sans"
        fontSize: 52px
        fontWeight: 700
        lineHeight: 56px
        letterSpacing: -1.8px
    display-lg-mobile:
        fontFamily: "Plus Jakarta Sans"
        fontSize: 32px
        fontWeight: 700
        lineHeight: 36px
        letterSpacing: -1.0px
    headline-lg:
        fontFamily: "Plus Jakarta Sans"
        fontSize: 32px
        fontWeight: 600
        lineHeight: 38px
        letterSpacing: -0.8px
    headline-md:
        fontFamily: "Plus Jakarta Sans"
        fontSize: 24px
        fontWeight: 600
        lineHeight: 30px
        letterSpacing: -0.5px
    title-md:
        fontFamily: "Geist"
        fontSize: 18px
        fontWeight: 600
        lineHeight: 24px
        letterSpacing: -0.2px
    body-lg:
        fontFamily: "Geist"
        fontSize: 17px
        fontWeight: 400
        lineHeight: 26px
        letterSpacing: -0.1px
    body-md:
        fontFamily: "Geist"
        fontSize: 14px
        fontWeight: 400
        lineHeight: 22px
        letterSpacing: 0px
    label-lg:
        fontFamily: "Geist"
        fontSize: 14px
        fontWeight: 500
        lineHeight: 20px
        letterSpacing: 0px
    label-sm:
        fontFamily: "Geist"
        fontSize: 12px
        fontWeight: 500
        lineHeight: 16px
        letterSpacing: 0.2px
    mono-sm:
        fontFamily: "Geist Mono"
        fontSize: 12px
        fontWeight: 500
        lineHeight: 16px
        letterSpacing: 0px
```

## Layout & Spacing

The site uses a **Fixed-Max-Width Grid** (`1152px` / `max-w-6xl` for the shared shell and landing page, `max-w-4xl`–`max-w-5xl` for sub-pages, `24px` horizontal page margin on mobile) built on a strict `4px` / `8px` spacing rhythm.

- **Global App Shell (`SiteHeader` + `SiteFooter`):** Sticky frosted-glass navbar (`h-16`) with the background-free AniKehai mascot logo, primary links (`Home`, `Supported Sites (13)`, `Troubleshooting`, `Changelog`, `About`, `FAQ`), and right-side actions (`Discord`, `GitHub`, `Install`). No breadcrumb trails on sub-pages.
- **Landing Page (`/`):** 5 focused sections (~2,600px desktop height):
    1. Split Hero (55% / 45%): Headline, value prop, primary/secondary CTAs, 3-item trust strip, and interactive Discord Rich Presence preview card with centered `Pause` and `Privacy` controls underneath (auto-rotating episodes; no hardcoded episode/show selector chips).
    2. Quick Install Switcher: Browser tabs (`Firefox`, `Edge`, `Chrome`, `Android`) with direct download CTA and 3-step setup checklist.
    3. 13 Supported Anime Sites Grid: Live search/filter input, `Request a site` link, and compact site cards with left-aligned site icons and domain names (no active status dots).
    4. FAQ Accordion: Expandable technical and setup answers.
    5. Minimal 3-Column Footer: `Install`, `Project`, and `Community` columns.
- **Sub-Pages:** `/install/chrome` (browser-specific install + other browsers with browser logos), `/sites/hianime` (site parser details + sibling supported sites with logos), `/troubleshooting`, `/changelog`, `/about`, `/compare/premid`, and `/privacy` + `/privacy-policy` (full legal entity & privacy policy).

```yaml
spacing:
    gutter-xs: 4px
    gutter-sm: 8px
    gutter-md: 16px
    gutter-lg: 24px
    gutter-xl: 32px
    section: 64px
    page-margin: 24px
```

## Elevation & Depth

Hierarchy is established through tonal surface stepping (`#0B0A0F` → `#12101A` → `#191624`) and `1px` translucent borders (`rgba(244, 244, 248, 0.10)`) rather than heavy drop shadows. Elevated cards carry a subtle `1px` top inner-edge highlight (`rgba(255, 255, 255, 0.06)`). The sticky navbar uses frosted plum-obsidian glass (`rgba(11, 10, 15, 0.80)` with `backdrop-filter: blur(24px)`). Ambient Sky Blue and Plum-Violet radial glows and a `4%` opacity `気配` watermark sit strictly behind the hero Discord showcase card.

## Shapes

Crisp, modern geometry with controlled corner radii: `8px` for buttons and compact site cards, `12px` for inputs and interactive panels, `16px` for Bento cards and the Discord Rich Presence frame, and `9999px` for status pills and version badges.

```yaml
rounded:
    sm: 6px
    DEFAULT: 8px
    md: 12px
    lg: 16px
    xl: 20px
    full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and functional. Interactive hover/press states settle in `150ms`, tab and accordion transitions run `200ms` with smooth deceleration, and the live Discord progress bar ticks every `1000ms` using `tabular-nums`. All transitions respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
    state-change:
        duration: 150ms
        delay: 0ms
        timingFunction: ease-out
    surface-enter:
        duration: 200ms
        delay: 0ms
        timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
    surface-exit:
        duration: 150ms
        delay: 0ms
        timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, technical, and concise. No marketing fluff ("seamlessly", "reimagine"). Explain what the extension does in plain terms.
- **Capitalisation:** Sentence case for headings, FAQ questions, and descriptions; title case for proper product/site names (`AniKehai`, `Discord`, `Firefox`, `HiAnime`).
- **Action Labels:** Verb-first, outcome-specific (`Add to Chrome`, `Install AniKehai`, `Download Release ZIP (v2.9.1)`, `Request a site`).
- **Numbers & Data:** Always use `tabular-nums` for live Discord timestamps (`13:15 / 23:50`) and site counts (`13 Sites`).

## Components

Reference HTML sticker sheets live in `components/` and should be translated into typed React components under `src/components/ui/` and `src/components/sections/`:

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
