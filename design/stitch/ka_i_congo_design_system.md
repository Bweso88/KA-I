---
name: "KA-I CONGO — Industrial & Maritime Solutions"
description: "Corporate-industrial design system for KA-I CONGO combining deep maritime navy, high-visibility safety gold, and crisp technical typography."
---

## Overview

KA-I CONGO is a B2B industrial, oil & gas, and maritime partner based in Pointe-Noire, Republic of the Congo. The interface conveys **operational reliability**, **technical precision**, and **immediate responsiveness** for procurement officers, HSE managers, and site engineers.

The visual language pairs a **Corporate / Modern** grid structure with **Technical** clarity: generous light-mode surfaces, deep maritime navy for authority and navigation anchors, and high-visibility industrial gold reserved strictly for primary calls to action and key status highlights.

## Colors

The palette draws directly from KA-I CONGO's brand identity: a deep maritime navy (`primary`) paired with industrial safety gold (`secondary-container` / `accent`) on clean, glare-free off-white surfaces.

- **Primary (Maritime Navy):** Anchors headers, primary buttons, and structural sections.
- **Accent / Secondary (Safety Gold):** Used sparingly for primary conversion triggers ("Demander un devis"), active highlights, and certification badges.
- **Surfaces:** Crisp neutral-tinted whites (`surface`, `surface-container-low`) keep technical specifications, tables, and equipment catalogs legible in bright field or office conditions.

```yaml
colors:
  accent: "#FEBB30"
  accent-dark: "#7D5800"
  success: "#166534"
  on-success: "#FFFFFF"
  light:
    primary: "#040B3F"
    on-primary: "#FFFFFF"
    primary-container: "#1B2254"
    on-primary-container: "#FFFFFF"
    secondary: "#7D5800"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEBB30"
    on-secondary-container: "#271900"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FAF8FF"
    on-background: "#161B29"
    surface: "#FAF8FF"
    surface-dim: "#D5D9ED"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FF"
    surface-container: "#EAEDFF"
    surface-container-high: "#E3E7FC"
    surface-container-highest: "#DDE2F6"
    on-surface: "#161B29"
    on-surface-variant: "#46464F"
    outline: "#767680"
    outline-variant: "#C7C5D0"
  dark:
    primary: "#BCC2FF"
    on-primary: "#252C5E"
    primary-container: "#1B2254"
    on-primary-container: "#FFFFFF"
    secondary: "#FEBB30"
    on-secondary: "#422C00"
    secondary-container: "#D89B00"
    on-secondary-container: "#271900"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#0E1321"
    on-background: "#DDE2F6"
    surface: "#0E1321"
    surface-dim: "#0E1321"
    surface-bright: "#343948"
    surface-container-lowest: "#080E1B"
    surface-container-low: "#161B29"
    surface-container: "#1A1F2E"
    surface-container-high: "#242A38"
    surface-container-highest: "#2F3444"
    on-surface: "#DDE2F6"
    on-surface-variant: "#C7C5D0"
    outline: "#90909A"
    outline-variant: "#46464F"
```

## Typography

**Instrument Sans** drives headlines and section titles with crisp geometric authority, while **Alata** handles body copy and service descriptions for effortless scanning. **Spline Sans Mono** is reserved for equipment dimensions, capacities, SKUs, and phone numbers.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Instrument Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Instrument Sans"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Alata"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Alata"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Alata"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop screens use a **12-column Fixed-Max-Width Grid** (`1280px` max container) with `24px` gutters and generous `64px` vertical section rhythm. Mobile screens (`390px`) collapse to a single-column **Fluid Grid** with `16px` page margins and `16px` card gutters. An `8px` base unit (with `4px` micro-steps) governs all padding and gaps.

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

Hierarchy relies on **Tonal Layers** and **Low-Contrast Outlines** rather than heavy drop shadows. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) over `surface` (`#FAF8FF`) with a `1px` `outline-variant` border. Sticky navigation bars use solid `surface-container-lowest` with a crisp bottom `outline-variant` hairline—no glassmorphism or backdrop blur.

## Shapes

A restrained, engineered corner radius system: `4px` (`sm`) for technical badges and inputs, `8px` (`DEFAULT`) for buttons and list rows, `12px` (`md`) for service and equipment cards, and `9999px` (`full`) for status pills.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and mechanical. Interactive controls respond within `120ms` (`state-change`), while drawers and modal overlays enter with a `220ms` decelerating curve (`surface-enter`) and exit in `150ms` (`surface-exit`). Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, authoritative, and reassuring—written in French for B2B industrial buyers (e.g., *"Solutions industrielles et maritimes certifiées à Pointe-Noire"* rather than vague marketing slogans).
- **Capitalisation:** Sentence case for headings, navigation items, and buttons; uppercase reserved strictly for technical acronyms (`QHSE`, `ATEX`, `DNV`, `HEB`, `IPE`).
- **Button and action labels:** Action-oriented verb phrases naming the outcome (*"Demander un devis"*, *"Explorer le catalogue"*, *"Télécharger la fiche"*).
- **Numbers & units:** Tabular numerals with French spacing and standard industrial units (`20 ft`, `40 ft`, `67 m³`, `1 200 HP`, `(+242) 05 696 6757`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
