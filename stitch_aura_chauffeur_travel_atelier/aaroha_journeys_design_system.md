---
name: "Aaroha Journeys"
description: "An editorial luxury travel and bespoke chauffeur-driven mobility design system pairing deep forest green, warm ivory, muted sand, charcoal, and subtle gold with Didone serif display typography."
---

## Overview

**Aaroha Journeys** is a luxury travel and bespoke chauffeur-driven mobility brand across South India and beyond. The visual language merges the unhurried storytelling of an editorial travel journal with the precision and poise of a flagship automotive house.

The experience evokes calm authority, tactile warmth, and anticipation for the open road. Editorial asymmetry, oversized serif headlines, generous ivory breathing room, and full-bleed photography replace cluttered agency templates.

## Colors

The palette is anchored in deep forest green (`primary`) and warm ivory (`surface`), layered with muted sand containers (`surface-container-low`, `secondary-container`) and deep charcoal (`charcoal`, `on-surface-variant`). Subtle brushed gold (`accent`) is reserved for fine hairlines, active indicators, and key calls to action.

```yaml
colors:
  accent: "#C59B43"
  on-accent: "#1C2120"
  charcoal: "#1C2120"
  on-charcoal: "#F7F4EE"
  light:
    primary: "#003630"
    on-primary: "#FFFFFF"
    primary-container: "#004F46"
    on-primary-container: "#80BFB3"
    secondary: "#6E5C35"
    on-secondary: "#FFFFFF"
    secondary-container: "#F8E0AE"
    on-secondary-container: "#74623A"
    tertiary: "#502113"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#6B3727"
    on-tertiary-container: "#EAA28C"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F2"
    on-background: "#251A00"
    surface: "#FFF8F2"
    surface-dim: "#F0D7A6"
    surface-bright: "#FFF8F2"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF2DD"
    surface-container: "#FFECC8"
    surface-container-high: "#FEE5B3"
    surface-container-highest: "#F8E0AE"
    on-surface: "#251A00"
    surface-variant: "#DBE5E1"
    on-surface-variant: "#3F4946"
    outline: "#6F7976"
    outline-variant: "#BFC9C5"
    inverse-surface: "#3C2E0B"
    inverse-on-surface: "#FFEFD2"
    inverse-primary: "#93D3C6"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#93D3C6"
    on-primary: "#003731"
    primary-container: "#004F46"
    on-primary-container: "#80BFB3"
    secondary: "#DBC494"
    on-secondary: "#3C2E0B"
    secondary-container: "#574722"
    on-secondary-container: "#CCB687"
    tertiary: "#FFB59F"
    on-tertiary: "#512314"
    tertiary-container: "#6B3727"
    on-tertiary-container: "#EAA28C"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1B1200"
    on-background: "#F8E0AE"
    surface: "#1B1200"
    surface-dim: "#1B1200"
    surface-bright: "#463713"
    surface-container-lowest: "#150D00"
    surface-container-low: "#251A00"
    surface-container: "#2A1E00"
    surface-container-high: "#352806"
    surface-container-highest: "#41330F"
    on-surface: "#F8E0AE"
    surface-variant: "#3F4946"
    on-surface-variant: "#BFC9C5"
    outline: "#899390"
    outline-variant: "#3F4946"
    inverse-surface: "#F8E0AE"
    inverse-on-surface: "#3C2E0B"
    inverse-primary: "#27685F"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

Editorial hierarchy pairs **Bodoni Moda** for high-contrast, expressive display and section headlines with **Raleway** for crisp geometric navigation, specifications, and body copy. **Source Code Pro** is used for route codes, seating specs, and tabular figures. Every level above 32px defines a `-mobile` counterpart.

```yaml
typography:
  display-xl:
    fontFamily: "Bodoni Moda"
    fontSize: 72px
    fontWeight: 500
    lineHeight: 76px
    letterSpacing: -1.5px
  display-xl-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 56px
    fontWeight: 500
    lineHeight: 62px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Bodoni Moda"
    fontSize: 40px
    fontWeight: 500
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Bodoni Moda"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Bodoni Moda"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Bodoni Moda"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Raleway"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.15px
  body-sm:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 1.2px
  label-md:
    fontFamily: "Raleway"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.4px
  label-sm:
    fontFamily: "Source Code Pro"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.8px
```

## Layout & Spacing

Desktop uses an editorial 12-column grid with a `1360px` max-width container and generous vertical section rhythm (`96px` to `120px` between major chapters). Tablet collapses to 8 columns, and mobile collapses to a 4-column fluid grid with `20px` side margins. Asymmetric 7/5 and 8/4 splits are preferred over uniform card grids.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-container-low` → `surface-container`), crisp hairline dividers (`outline-variant`), and dark charcoal editorial bands (`charcoal`) rather than heavy drop shadows. Glassmorphism (`backdrop-blur`), neon glows, and excessive gradients are strictly avoided.

## Shapes

Architectural, tailored corners reinforce the editorial and automotive aesthetic: sharp `2px`–`4px` corners on photographic frames and cards, and pill-shaped (`full`) or crisp rectangular (`sm`) triggers for primary actions.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 8px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried and weighted, like a grand tourer door closing. Hover transitions on vehicle and destination imagery use slow scale reveals (`350ms`), while interactive controls respond crisply (`150ms`). Only `transform`, `opacity`, and color are animated; `prefers-reduced-motion` is respected.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  image-reveal:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  surface-enter:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Poised, warm, and evocative without hype. Write like a seasoned concierge and travel editor—never use generic agency buzzwords ("elevate", "seamlessly", "unforgettable memories").
- **Capitalisation:** Display headlines use title case or editorial sentence case; navigation and micro-labels use uppercase tracked sans (`label-md`).
- **Terminology:** Use *Journeys* (not "deals"), *Chauffeurs* (not "drivers" in hero copy), *Fleet* (not "cabs"), and *Enquire* / *Reserve* (not "Submit").
- **Numbers & specs:** Format passenger counts, luggage capacities, and distances in tabular monospace (`4 Guests · 3 Suitcases · 2,400 km`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
