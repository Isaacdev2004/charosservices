---
name: "Charos Services Limited"
description: "Enterprise multidisciplinary consultancy and integrated facilities management design system anchored in Charos Burgundy (#701831), Black (#000000), Pale Sage (#EAF2E7), White (#FFFFFF), and Neutral Grey (#64748B)."
---

## Overview

Charos Services Limited is a multidisciplinary consultancy and operational services provider delivering integrated solutions across IT & Digital Transformation, Health, Safety & CDM, Facilities Management Consultancy, Full-Service Facilities Management, and Manufacturing Start-Up & Engineering.

The design system combines the architectural clarity, generous breathing room, and photography-led authority of international engineering and FM leaders with the official **Charos Services Limited** brand identity. The visual language is strictly **light-mode**, structured around crisp white canvases, calming pale sage section bands (`#EAF2E7`), commanding black typography (`#000000`), and decisive burgundy (`#701831`) calls to action.

### Do's and Don'ts
- **Do** use Burgundy (`#701831`) for primary buttons, active navigation indicators, key icons, and primary links.
- **Do** use Black (`#000000`) for major headings and high-contrast typography, paired with deep charcoal (`#414941`) for body copy and Neutral Grey (`#64748B`) for metadata.
- **Do** alternate White (`#FFFFFF`) and Pale Sage (`#EAF2E7`) section bands to create clear visual hierarchy without heavy borders.
- **Do** use pill-shaped (`9999px`) interactive buttons and negative letter-spacing (`-0.5px`) on display headings.
- **Don't** introduce navy blue, teal, or orange as brand or accent colours.
- **Don't** invent client testimonials, performance statistics, or verified certification badges.
- **Don't** use `backdrop-blur` or neon gradients.

## Colors

The official Charos Services Limited palette balances corporate authority with technical clarity.

- **Primary Burgundy (`#701831`)**: Primary actions, brand highlights, active states, and key structural accents.
- **Pale Sage (`#EAF2E7`)**: Signature secondary surface for alternating feature bands, division callouts, and subtle visual transitions.
- **White (`#FFFFFF`)**: Primary page canvas, card surfaces, and text on burgundy/black backgrounds.
- **Black (`#000000`)**: Primary display headings, logo harmony, and high-contrast dark footer/hero bands.
- **Neutral Grey (`#64748B`)**: Supporting captions, secondary labels, and subtle UI metadata.

```yaml
colors:
  primary: "#701831"
  on-primary: "#FFFFFF"
  primary-hover: "#5A1226"
  primary-tint: "#FFECEE"
  on-primary-tint: "#400014"
  sage-surface: "#EAF2E7"
  on-sage-surface: "#000000"
  surface: "#FFFFFF"
  on-surface: "#000000"
  surface-subtle: "#F7F8F7"
  on-surface-subtle: "#161D17"
  body-ink: "#414941"
  neutral-grey: "#64748B"
  border-subtle: "#DDE5DA"
  dark-band: "#141614"
  on-dark-band: "#FFFFFF"
```

## Typography

A refined two-family sans-serif system: **Plus Jakarta Sans** delivers geometric authority and tight negative tracking for display and section headings, while **Inter** provides exceptional legibility across dense technical specifications, body paragraphs, and navigation.

```yaml
typography:
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  headline-xs:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-xl:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  caption:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

The layout uses full-width colour-blocked bands (`#FFFFFF`, `#EAF2E7`, `#141614`) containing a centred 12-column responsive grid capped at `1280px`–`1440px` with generous horizontal gutters. Spacing derives strictly from a `4px` / `8px` base unit.

```yaml
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 28px
  xxxl: 32px
  section: 48px
  band: 72px
```

## Elevation & Depth

Charos uses a **micro-layered colour-blocking** elevation strategy rather than heavy drop shadows. Hierarchy is established primarily through surface contrast (White cards on Pale Sage bands, or subtle `#F7F8F7` cards on White) paired with crisp `1px` `#DDE5DA` hairline borders. Interactive cards lift slightly (`translateY(-4px)`) with a soft ambient shadow on hover.

## Shapes

Interactive controls favour approachable pill silhouettes (`9999px`) that soften the authority of engineering and industrial content, while containers and media use measured geometric corners.

```yaml
rounded:
  none: 0px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is understated, crisp, and purposeful. Interactive state transitions respond within `150ms`, while card lifts and menu reveals decelerate smoothly over `220ms`. All transitions respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color properties.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-lift:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice**: Confident, technically informed, plain-spoken British English. Avoid exaggerated marketing buzzwords ("revolutionise", "seamlessly", "elevate").
- **Capitalisation**: Sentence case for body copy and UI labels; Title Case for major navigation items, division names, and primary CTAs.
- **Credibility**: Clearly distinguish advisory, management, and physical delivery services. Label sample case studies as demonstration placeholders and distinguish between standards held, standards in progress, and client-supported frameworks.
- **Action labels**: Verb-led, outcome-oriented CTAs (`Explore Our Services`, `Request a Consultation`, `Speak to a Specialist`, `Explore IT Services`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
