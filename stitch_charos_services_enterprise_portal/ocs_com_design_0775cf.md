---
version: alpha
name: Ocs
description: |
  OCS's design system projects professional authority and industrial confidence
  through a bold, strategically restrained palette anchored by a vivid orange
  primary accent (#F15F22). The system balances enterprise formality with modern
  clarity: deep navy and slate grounding text hierarchy; generous whitespace and
  soft radii on interactive elements creating approachability; photography-led
  hero sections overlaid with gradient and geometric accents suggesting
  infrastructure, connectivity, and precision. The design avoids ornamentation,
  instead letting content and strategic colour-blocking drive visual hierarchy.
  Interactions favour subtle lift and colour shifts over elaborate animations.
  The overall impression is of a facilities management leader speaking to
  complex, mission-critical operations with calm competence.
source:
  url: "https://ocs.com"
  pagesAnalyzed: 6
  extractedAt: 2026-12-08
  tokensMeasured: true
colors:
  primary: "#F15F22"
  accent: "#FE5000"
  canvas: "#FFFFFF"
  on-primary: "#FFFFFF"
  ink: "#2A3547"
  body: "#4D4D4F"
  accent-1: "#181924"
  accent-2: "#697483"
  neutral-1: "#E5E7EB"
  neutral-2: "#000000"
typography:
  display-lg:
    fontFamily: "Open Sans"
    fontSize: 52px
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Open Sans"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.23
    letterSpacing: 0px
  display-md-tight:
    fontFamily: "Open Sans"
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.23
    letterSpacing: -0.5px
  heading-xl:
    fontFamily: "Open Sans"
    fontSize: 38px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: 0px
  heading-lg:
    fontFamily: "Open Sans"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 1.11
    letterSpacing: -0.5px
  heading-md:
    fontFamily: "Open Sans"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 1.36
    letterSpacing: -0.5px
  heading-md-strong:
    fontFamily: "Open Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 1.36
    letterSpacing: 0px
  heading-sm:
    fontFamily: "Open Sans"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.17
    letterSpacing: 0px
  heading-xs:
    fontFamily: "Open Sans"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0px
  body-xl:
    fontFamily: "Open Sans"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.36
    letterSpacing: -0.5px
  body-lg:
    fontFamily: "Open Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-lg-strong:
    fontFamily: "Open Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  body-lg-uppercase:
    fontFamily: "Open Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 2
    letterSpacing: 0px
    textTransform: uppercase
  body-md:
    fontFamily: "Open Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.43
    letterSpacing: 0px
  body-md-strong:
    fontFamily: "Open Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: 0px
    textTransform: capitalize
  nav:
    fontFamily: "Open Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: 0px
  button-sm:
    fontFamily: Metropolis
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.14
    letterSpacing: -0.06px
  button-xs:
    fontFamily: "Open Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 2.67
    letterSpacing: 0px
  caption:
    fontFamily: "Open Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: 0px
rounded:
  none: 0px
  xs: 8px
  sm: 12px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 20px
  xl: 24px
  xxl: 28px
  xxxl: 32px
  section: 40px
  band: 64px
borderWidths:
  thin: 1px
  medium: 2px
shadows:
  sm: "rgba(0, 56, 255, 0.22) 0px 0px 0px 4px"
  md: "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px"
elevationStrategy: layered-micro
themes:
  derived: dark   # the other theme is the site's measured palette
  light:
    bg: "#FFFFFF"
    surface: "#F7F7F7"
    surfaceRaised: "#EFEFF0"
    text: "#2A3547"
    textMuted: "#4D4D4F"
    border: "#E5E7E9"
    accent: "#F15F22"
    accentFg: "#000000"
    focusRing: "#F15F22"
    elevation: shadow
  dark:
    bg: "#140D0A"
    surface: "#221C19"
    surfaceRaised: "#2E2825"
    text: "#FEF9F6"
    textMuted: "#A59F9C"
    border: "#3A3431"
    accent: "#F15F22"
    accentFg: "#0B0B0C"
    focusRing: "#F15F22"
    elevation: "border+surface"
gradients:
  - context: section
    kind: linear
    value: "linear-gradient(90deg, rgb(241, 95, 34), rgb(185, 28, 42))"
components:
  button-primary:
    typography: "{typography.body-lg-strong}"
    textColor: "{colors.on-primary}"
    height: 48px
    padding: "12px 20px 12px 20px"
    rounded: "{rounded.full}"
    backgroundColor: "{colors.primary}"
  button-filled:
    textColor: "{colors.neutral-2}"
    height: 17.7188px
    padding: "0px 10px 0px 10px"
    fontSize: 16px
    fontFamily: "Open Sans"
    fontWeight: 400
    lineHeight: 1
    backgroundColor: "rgb(253, 249, 248)"
  button-icon:
    textColor: "{colors.neutral-2}"
    height: 44px
    fontSize: 16px
    fontFamily: "Times New Roman"
    fontWeight: 400
    rounded: "50%"
    backgroundColor: "{colors.accent}"
  button-icon-lg:
    typography: "{typography.body-lg}"
    textColor: "{colors.neutral-2}"
    border: "1px solid color(srgb 0.986274 0.843137 0.783333)"
    height: 58px
    padding: "16px 16px 16px 16px"
    rounded: "{rounded.full}"
    backgroundColor: "{colors.canvas}"
  button-text:
    typography: "{typography.button-xs}"
    textColor: "{colors.accent-2}"
    height: 32px
  navigation:
    typography: "{typography.body-lg}"
    textColor: "{colors.neutral-2}"
    height: 26px
  footer:
    typography: "{typography.body-lg}"
    textColor: "{colors.neutral-2}"
    padding: "56px 0px 0px 0px"
    backgroundColor: "rgb(251, 251, 252)"
  link:
    typography: "{typography.body-lg}"
    textColor: "{colors.neutral-2}"
  link-sm:
    typography: "{typography.body-lg}"
    textColor: "{colors.neutral-2}"
    padding: "32px 32px 32px 32px"
    rounded: 24px
states:
  other-hover:
    target: other
    state: hover
    textDecoration: underline
  link-hover:
    target: link
    state: hover
    textColor: "{colors.on-primary}"
  button-hover:
    target: button
    state: hover
    opacity: 1
  button-focus-visible:
    target: button
    state: focus-visible
    outline: "-webkit-focus-ring-color auto 3px"
    outlineColor: -webkit-focus-ring-color
    outlineWidth: 3px
  button-focus:
    target: button
    state: focus
    opacity: 1
  other-active:
    target: other
    state: active
    textDecoration: underline
  link-active:
    target: link
    state: active
    textDecoration: none
  other-focus:
    target: other
    state: focus
    outline: none
  input-focus:
    target: input
    state: focus
    outline: "transparent solid 2px"
    borderColor: "rgb(37, 99, 235)"
    outlineColor: transparent
    outlineWidth: 2px
  input-hover:
    target: input
    state: hover
    borderColor: transparent
    backgroundColor: currentcolor
  card-hover:
    target: card
    state: hover
    transform: "translateY(-6px)"
  nav-disabled:
    target: nav
    state: disabled
    opacity: 0.4
  other-disabled:
    target: other
    state: disabled
    opacity: 0.4
  other-focus-visible:
    target: other
    state: focus-visible
    outline: "currentcolor solid 2px"
    outlineColor: currentcolor
    outlineWidth: 2px
breakpoints:
  - width: 375
    containerWidth: 1920
    gridColumns: 0
    navLinksVisible: 6
    menuToggleVisible: true
    headingPx: 40
    bodyPx: 16
    sectionPaddingX: 16
  - width: 768
    containerWidth: 1920
    gridColumns: 0
    navLinksVisible: 6
    menuToggleVisible: true
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 16
  - width: 1024
    containerWidth: 1920
    gridColumns: 6
    navLinksVisible: 34
    menuToggleVisible: true
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 16
  - width: 1280
    containerWidth: 1920
    gridColumns: 6
    navLinksVisible: 34
    menuToggleVisible: true
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 16
  - width: 1440
    containerWidth: 1920
    gridColumns: 6
    navLinksVisible: 34
    menuToggleVisible: true
    headingPx: 52
    bodyPx: 16
    sectionPaddingX: 16
coverage:
  statesFound: 61
  gradientsFound: 1
  rolesUnassigned: 4
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: true
  semanticRampDeclared: false
---

# Design System Inspired by OCS

## 1. Visual Theme & Atmosphere

OCS's design system projects professional authority and industrial confidence through a bold, strategically restrained palette anchored by a vivid orange primary accent (`{colors.primary}` — `#F15F22`). The system balances enterprise formality with modern clarity: deep navy and slate grounding text hierarchy; generous whitespace and soft radii on interactive elements creating approachability; photography-led hero sections overlaid with gradient and geometric accents suggesting infrastructure, connectivity, and precision. The design avoids ornamentation, instead letting content and strategic colour-blocking drive visual hierarchy. Interactions favour subtle lift and colour shifts over elaborate animations. The overall impression is of a facilities management leader speaking to complex, mission-critical operations with calm competence.

**Key Characteristics**

- **Bold primary accent** in saturated orange (`#F15F22`) used exclusively for CTAs, brand touchpoints, and active states
- **Deep, sophisticated neutrals** — charcoal and slate for text, off-white canvases for content
- **Pill-shaped interactive elements** — buttons and form inputs render with full border-radius (`{rounded.full}`)
- **Micro-layered shadows** — barely-there elevation via stacked near-transparent layers rather than bold drop shadows
- **Typography contrast** — large, negative-tracked display faces paired with measured body copy in a single sans-serif family
- **Colour-blocking depth** — surfaces differentiate through background colour and carefully modulated opacity, not embellishment
- **Industrial photography** — hero bands feature infrastructure imagery overlaid with gradient and accent line treatments
- **Generous padding and breathing room** — section-level spacing (`{spacing.band}` — `64px`) establishes hierarchy and calm

## 2. Color Palette & Roles

### Primary & Brand

- **Primary CTA & Brand Accent** (`{colors.primary}` — `#F15F22`): Dominant orange used for all primary call-to-action buttons, brand mark highlights, hero band accents, and active/focus states. The defining colour of the OCS identity.
- **Secondary Accent** (`{colors.accent}` — `#FE5000`): Near-match bright orange deployed in hero bands and graduated fills; provides tonal variation within the primary family.

### Interactive

- **Canvas / On Primary** (`{colors.canvas}` — `#FFFFFF`): Default page background and label/text colour on brand-coloured surfaces (buttons, overlays).

### Neutral Scale

- **Ink / Headings** (`{colors.ink}` — `#2A3547`): Deep charcoal for primary headings and navigation text; establishes strong visual weight.
- **Body Text** (`{colors.body}` — `#4D4D4F`): Warm grey for body copy and secondary text; slightly warmer than pure neutral to soften industrial aesthetic.
- **Neutral Border / Light Surface** (`{colors.neutral-1}` — `#E5E7EB`): Very pale grey used for subtle borders and light surface accents.

### Decorative & Unassigned

- **Accent / Decorative** (`{colors.accent-1}` — `#181924`): Very dark slate; used as decorative element but no primary role measured.
- **Accent / Decorative** (`{colors.accent-2}` — `#697483`): Mid-tone slate; measured as decorative accent, not primary semantic role.
- **Fallback Neutral** (`{colors.neutral-2}` — `#000000`): Pure black; measured but no specific semantic role in extracted data.

## 3. Typography Rules

### Font Family

**Primary**: Open Sans (https://fonts.googleapis.com/) — robust, highly legible sans-serif serving nearly all text roles.  
Fallback stack: `Open Sans, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

**Secondary**: Metropolis (https://fonts.googleapis.com/) — geometric sans used sparingly for buttons.  
Fallback stack: `Metropolis, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Display Large | Open Sans | 52px | 500 | 1.12 | -0.5px | Hero headlines; strong negative tracking |
| Display Medium | Open Sans | 44px | 500 | 1.23 | 0px | Major section headings |
| Heading Large | Open Sans | 36px | 500 | 1.11 | -0.5px | — |
| Heading Medium | Open Sans | 28px | 500 | 1.36 | -0.5px | Card & section titles |
| Heading Medium (Strong) | Open Sans | 28px | 600 | 1.36 | 0px | Emphasized headings |
| Heading Small | Open Sans | 24px | 500 | 1.17 | 0px | Subsection headers |
| Heading Extra Small | Open Sans | 20px | 500 | 1.4 | 0px | — |
| Body Large | Open Sans | 16px | 400 | 1.5 | 0px | Main body text; default reading size |
| Body Large (Strong) | Open Sans | 16px | 500 | 1.5 | 0px | Emphasized body; button text default |
| Body Large (Uppercase) | Open Sans | 16px | 700 | 2 | 0px | Uppercase labels; strong emphasis |
| Body Medium | Open Sans | 14px | 500 | 1.43 | 0px | Secondary labels, metadata |
| Body Medium (Strong) | Open Sans | 14px | 600 | 1.43 | 0px | Capitalized strong labels |
| Body Extra Large | Open Sans | 22px | 400 | 1.36 | -0.5px | Large body emphasis |
| Button (Small) | Metropolis | 14px | 500 | 1.14 | -0.06px | Secondary button text |
| Button (Extra Small) | Open Sans | 12px | 400 | 2.67 | 0px | Tertiary button text |
| Navigation | Open Sans | 14px | 500 | 1.5 | 0px | Menu links and nav text |
| Caption | Open Sans | 12px | 400 | 1.33 | 0px | Auxiliary text, metadata |

### Principles

- **Negative letter-spacing on display faces** — Display and large heading sizes employ `-0.5px` tracking to tighten word shapes and reinforce authority; this is a defining trait and must not be rounded away.
- **Single typeface family for body** — Open Sans carries nearly all text to ensure consistency; Metropolis reserved for buttons only.
- **Weight separation** — 500 / 600 weights establish hierarchy; 400 for body reading. No use of lighter weights.
- **Generous line-height on display** — 1.12–1.23 on largest sizes maintains readability despite tight tracking.
- **Text transform on labels** — Uppercase and capitalize applied sparingly on body-medium and button roles to signal affordance and importance.

## 4. Component Stylings

### Buttons

#### Primary Button
- **Background**: `{colors.primary}` (`#F15F22`)
- **Text Color**: `{colors.canvas}` (`#FFFFFF`)
- **Typography**: `{typography.body-lg-strong}` (16px, 500 weight, 1.5 line-height)
- **Padding**: `12px 20px`
- **Border Radius**: `{rounded.full}` (9999px — pill shape)
- **Height**: 48px
- **Border**: None
- **Box Shadow**: None
- **Hover State**: `background-color: rgb(217, 65, 0)` (darker orange); `opacity: 1`
- **Focus State**: `outline: -webkit-focus-ring-color auto 3px`

#### Secondary Button (Icon)
- **Background**: `{colors.accent}` (`#FE5000`)
- **Text Color**: `{colors.ink}` (`#2A3547`)
- **Typography**: `{typography.body-lg}` (16px, 400 weight)
- **Padding**: `0px`
- **Border Radius**: `50%` (circular)
- **Width / Height**: 44px
- **Border**: None
- **Box Shadow**: None
- **Hover State**: `opacity: 1`

#### Icon Button (Large)
- **Background**: `{colors.canvas}` (`#FFFFFF`)
- **Text Color**: `{colors.ink}` (`#2A3547`)
- **Typography**: `{typography.body-lg}` (16px, 400 weight)
- **Padding**: `16px`
- **Border Radius**: `{rounded.full}` (9999px)
- **Width / Height**: 58px
- **Border**: `1px solid rgb(253, 217, 198)` (light orange-beige border)
- **Box Shadow**: None

#### Text Button
- **Background**: Transparent
- **Text Color**: `{colors.accent-2}` (`#697483`)
- **Typography**: `{typography.caption}` (12px, 400 weight, 1.33 line-height)
- **Padding**: `0px`
- **Border**: None
- **Border Radius**: `0px`
- **Height**: 32px
- **Hover State**: `color: var(--theme-color, #FE5000)`; `text-decoration: underline`

### Cards & Containers

#### Link Card (Standard)
- **Background**: Transparent
- **Typography**: `{typography.body-lg}` (16px, 400 weight)
- **Padding**: `0px`
- **Border Radius**: `0px`
- **Hover State**: `transform: scale(1.1)` (subtle scale up); may show color shift to `{colors.primary}`

#### Link Card (Small / Rounded)
- **Background**: Transparent
- **Typography**: `{typography.body-lg}` (16px, 400 weight)
- **Padding**: `32px`
- **Border Radius**: `24px` (soft corner)
- **Hover State**: `transform: translateY(-6px)` (lift); `box-shadow: var(--gc-shadow)`

### Inputs & Forms

#### Text Input
- **Background**: `{colors.canvas}` (`#FFFFFF`)
- **Text Color**: `{colors.ink}` (`#2A3547`)
- **Typography**: `{typography.body-lg-strong}` (16px, 500 weight, 1.5 line-height)
- **Padding**: Not explicitly extracted; typically `12px 16px` for consistency with button padding scale
- **Border**: `1px solid rgb(229, 231, 235)` (light grey)
- **Border Radius**: `{rounded.sm}` (12px)
- **Focus State**: `border-color: rgb(241, 95, 34)` (brand orange); `outline: transparent solid 2px`; `box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)`
- **Hover State**: `border-color: transparent`; `color: var(--theme-color, #FE5000)`

#### Search Input
- **Background**: `{colors.canvas}` (`#FFFFFF`)
- **Text Color**: `{colors.body}` (`#4D4D4F`)
- **Typography**: `{typography.body-lg}` (16px, 400 weight)
- **Placeholder Color**: Light grey (inferred from UX)
- **Border**: `1px solid rgb(229, 231, 235)`
- **Border Radius**: `{rounded.sm}` (12px)
- **Padding**: Consistent with text input
- **Icon**: Search icon in `{colors.primary}` to the right of input

### Navigation

#### Main Navigation Link
- **Background**: Transparent
- **Text Color**: `{colors.ink}` (`#2A3547`)
- **Typography**: `{typography.nav}` (14px, 500 weight, 1.5 line-height)
- **Padding**: `0px`
- **Border**: None
- **Border Radius**: `0px`
- **Height**: 26px
- **Hover State**: `color: var(--gc-heading)`; `border-color: var(--gc-accent, #FE5000)`; `background-color: var(--gc-nav-hover-bg)`
- **Focus State**: `outline: 2px solid var(--gc-accent, #FE5000)`
- **Disabled State**: `opacity: 0.4`

## 5. Layout Principles

### Spacing System

Base unit: `{spacing.xs}` (8px). All spacing derives from multiples of 4px.

**Spacing Scale & Context**:
- `{spacing.xxs}` (4px): Micro adjustments, internal padding on tiny components
- `{spacing.xs}` (8px): Tight margins between adjacent elements
- `{spacing.sm}` (12px): Standard spacing within cards and form groups
- `{spacing.md}` (16px): Default padding on buttons, inputs, standard sections
- `{spacing.lg}` (20px): Medium gaps between logical sections
- `{spacing.xl}` (24px): Larger section spacing
- `{spacing.xxl}` (28px): Major spacing between subsections
- `{spacing.xxxl}` (32px): Large padding on containers and cards
- `{spacing.section}` (40px): Vertical rhythm between major sections
- `{spacing.band}` (64px): Full-width band sections (hero, feature blocks); establishes visual breathing room

### Grid & Container

- **Max Content Width**: 1920px (measured across all breakpoints)
- **Column Count**: 6 columns (measured at 1024px+ breakpoints)
- **Section Horizontal Padding**: `{spacing.md}` (16px) on all viewport sizes
- **Strategy**: Fluid container with consistent side margins; content centralizes within max-width constraint

### Whitespace Philosophy

Whitespace is generous and intentional. The design uses `{spacing.band}` (64px) between full-width sections to establish clear visual hierarchy and prevent cognitive overload. Hero imagery and gradient overlays occupy substantial vertical real estate. Within sections, `{spacing.md}` to `{spacing.section}` (16–40px) separate logical groups. The brand prefers breathing room over density: white backgrounds, ample padding, and clear separation of concerns.

### Border Radius Scale

- `{rounded.none}` (0px): Images, some card surfaces, text buttons
- `{rounded.xs}` (8px): Decorative accent elements, subtle roundedness
- `{rounded.sm}` (12px): Form inputs, soft-cornered surfaces
- `{rounded.full}` (9999px): Buttons, circular icons, pill-shaped interactive elements

No intermediate radii (e.g. 4px, 6px, 16px, 20px) are used; the system employs only the four defined values for consistency.

### Border Widths

- **Thin** (1px): Default borders on inputs and secondary elements
- **Medium** (2px): Emphasis borders, focus states, button outline states

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow; flat fill or border only | Text buttons, decorative badges, links |
| Micro | `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px` | Custom components, card lifts, subtle surface separation |
| Focus | `rgba(0, 56, 255, 0.22) 0px 0px 0px 4px` | Button focus ring; blue glow indicating keyboard focus |

**Shadow Philosophy**: OCS employs a **micro-layered** elevation strategy. Surfaces differentiate primarily through colour-blocking (white on light grey, orange on white) rather than aggressive shadows. When shadows appear, they stack multiple near-transparent layers for barely-there depth, suggesting subtle lift rather than dramatic separation. The focus shadow is the exception — a vivid blue glow at `rgba(0, 56, 255, 0.22)` signals keyboard navigation clearly.

### Opacity Levels

The system defines opacity at these points:
- **0%** (0.00): Fully transparent; invisible
- **10%** (0.10): Near-invisible; used for minimal shadow tints
- **56%** (0.56): Light overlay or muted fill
- **60%** (0.60): Medium transparency; visible but recessed
- **63%** (0.63): Medium-high opacity
- **66%** (0.66): Nearly opaque; subtle reduction in prominence
- **Full** (1.00): Opaque; default

### Z-index / Layering

- **Base** (z-index: 1): Standard page content
- **Dropdown** (z-index: 10, 20, 30, 40, 50): Layered dropdowns and contextual menus
- **Sticky** (z-index: 998): Sticky navigation / persistent UI elements
- **Sticky** (z-index: 999): Topmost persistent element (e.g. accessibility widget)

Modals and overlays typically sit between sticky levels; toasts above all standard content.

## 7. Do's and Don'ts

### Do

- **Use the primary orange** (`{colors.primary}` — `#F15F22`) for all primary call-to-action buttons, links that lead to key conversions, and active states. It is the brand's visual anchor.
- **Employ negative letter-spacing** (`-0.5px`) on all display and large heading sizes. This tightens word shapes and projects authority; do not round it away or omit it.
- **Apply `{rounded.full}` (9999px)** to interactive elements (buttons, icon buttons, pill-shaped containers). This softness contrasts with the brand's professional tone and signals approachability.
- **Stack spacing in multiples of 4px** using the defined scale (`{spacing.xs}` through `{spacing.band}`). Do not use arbitrary pixel values.
- **Colour-block surfaces** — use fill colours and opacity shifts to establish depth, not shadows alone.
- **Keep whitespace generous.** Use `{spacing.band}` (64px) between major sections. Avoid dense layouts.
- **Nest form inputs with `{rounded.sm}` (12px)** and 1px borders. Focus states should shift to orange border and show transparent outline.
- **Layer typography roles precisely** — do not mix heading sizes or swap weights on body text without explicit reason.
- **Test keyboard navigation.** The brand uses a vivid blue focus ring; ensure all interactive elements receive it.

### Don't

- **Do not repurpose the primary orange** for warnings, errors, or non-critical actions. Reserve it for brand moments and primary CTAs only.
- **Do not flatten display text** — preserve letter-spacing and line-height ratios as defined in the hierarchy. Tight tracking is intentional.
- **Do not use sharp corners** on buttons or interactive elements. Pill-shaped (`{rounded.full}`) is the system standard; sharp corners (0px) are for text, images, and passive elements only.
- **Do not layer multiple shadow systems.** Stick to the micro-layered approach (barely-there stacked shadows) or flat fill. Avoid heavy drop shadows or multiple bloom effects.
- **Do not introduce new spacing values.** The scale is exhaustive; arbitrary padding breaks rhythm.
- **Do not mix font families within a single text element.** Open Sans carries all roles except buttons (Metropolis).
- **Do not reduce opacity below 0.56** for important text or interactive elements; it becomes hard to read.
- **Do not omit focus states.** Keyboard users depend on the blue focus ring; it must appear on all interactive elements.
- **Do not use semantic status colours (error red, success green, warning yellow) without explicit extraction data.** The brand does not publish these; invent none.

## 8. Responsive Behavior

### Breakpoints

| Viewport | Content Width | Grid Cols | Nav Links Visible | Menu Toggle | Display Size | Body Size | Section H-Padding |
|---|---|---|---|---|---|---|---|
| 375px | 1920px | n/a | 6 | yes | 40px | 16px | 16px |
| 768px | 1920px | n/a | 6 | yes | 52px | 16px | 16px |
| 1024px | 1920px | 6 | 34 | yes | 52px | 16px | 16px |
| 1280px | 1920px | 6 | 34 | yes | 52px | 16px | 16px |
| 1440px | 1920px | 6 | 34 | yes | 52px | 16px | 16px |

**Breakpoint Transition Points**:
- **Mobile (375–768px)**: Single column layout; nav links remain visible (6 chars); display heading scales to 40px.
- **Tablet / Desktop (768px+)**: Display heading scales to 52px; at 1024px+, 6-column grid activates; nav link count increases to 34 visible characters.
- **No collapse to hamburger menu** observed in extracted data at standard breakpoints; menu toggle always present in source, so responsive menu pattern may exist but was not fully captured.

### Touch Targets

- **Minimum interactive height**: 44px (button primary, icon button secondary)
- **Minimum interactive width**: 44px (circular icons)
- **Button padding**: `12px 20px` ensures comfortable touch surface
- **Link hit zones**: Extend beyond visible text; at least 44px × 44px recommended

### Collapsing Strategy

- **Typography**: Display heading steps from 40px (mobile) to 52px (768px+); no further scaling observed.
- **Spacing**: Section padding-x remains constant at `{spacing.md}` (16px) across all breakpoints; vertical rhythm maintained via `{spacing.band}` (64px).
- **Grid**: Transitions from no columns (mobile) to 6 columns (1024px+). No explicit mobile-to-tablet grid shift observed; layouts likely reflow within single-column or flexible containers below 1024px.
- **Navigation**: Menu toggle visible at all breakpoints; link count changes suggest overflow menu or responsive collapse, but exact behaviour not fully captured in extraction.

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA & Brand**: `{colors.primary}` (`#F15F22`) — all primary buttons, active states, brand highlights
- **Page Background / Canvas**: `{colors.canvas}` (`#FFFFFF`)
- **Heading & Primary Text**: `{colors.ink}` (`#2A3547`)
- **Body Copy**: `{colors.body}` (`#4D4D4F`)
- **Light Border / Accent Surface**: `{colors.neutral-1}` (`#E5E7EB`)
- **Secondary Accent** (decorative hero bands): `{colors.accent}` (`#FE5000`)
- **Decorative Accents**: `{colors.accent-1}` (`#181924`), `{colors.accent-2}` (`#697483`)

### Iteration Guide

1. **All primary buttons must use `{colors.primary}` with white text, `{rounded.full}` radius, `12px 20px` padding, and shift to `rgb(217, 65, 0)` on hover.** No exceptions.

2. **Display and heading text above 24px must include negative letter-spacing** (`-0.5px`). This tightens word shapes and is a defining brand trait.

3. **Form inputs render with `{rounded.sm}` (12px) radius, 1px light grey border, and shift to orange border on focus.** No thick borders or sharp corners.

4. **Whitespace between major sections is `{spacing.band}` (64px).** Smaller gaps within sections use `{spacing.md}` to `{spacing.section}` (16–40px).

5. **Interactive elements (buttons, icons, links) receive a blue focus ring** (`rgba(0, 56, 255, 0.22) 0px 0px 0px 4px`) for keyboard navigation. Test with Tab key.

6. **Colour-block surfaces using fill and opacity, not shadows.** Shadows, when used, stack micro-layers: `rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px`.

7. **Never invent semantic colours.** The site publishes no error/success/warning palette. Use only extracted colors.

8. **Typography hierarchy is strict**: display roles use Open Sans 52px (display-lg), headings cascade through 44px / 36px / 28px / 24px / 20px. Body is 16px default. Do not arbitrarily mix sizes.

9. **Buttons are always `{typography.body-lg-strong}` (16px, 500 weight)** unless explicitly a text button (`{typography.caption}`, 12px).

10. **Grid max-width is 1920px; section horizontal padding is `{spacing.md}` (16px) on all breakpoints.** Layout reflows flexibly within these bounds; no hard breakpoint grid changes below 1024px.

## 10. Known Gaps

- **Interaction states not fully captured**: The extraction includes many hover/focus/active selectors, but only those explicitly present in source stylesheets were logged. Undeclared states (e.g., error field styling, success feedback animations) are absent and should not be invented.

- **No semantic status colour ramp**: The site declares no error, success, warning, or info states in measured data. Do not invent red / green / yellow / blue semantic palette; the brand does not publish one.

- **Four extracted colours have no measured semantic role**: `{colors.accent-1}` (`#181924`), `{colors.accent-2}` (`#697483`), `{colors.neutral-2}` (`#000000`), and `{colors.accent}` (`#FE5000`) all lack clear primary use cases in the extraction. They are described as decorative or secondary only. Future audit may clarify their intent.

- **Dark mode / theme switching not observed**: The extraction covered the live site's light theme only. No derived dark mode palette was captured, and none should be inferred from the light palette.

- **Responsive menu collapse behaviour incomplete**: The extraction logs a menu toggle presence at all breakpoints but does not fully specify the mobile navigation pattern (slide-out drawer, accordion, etc.). Implement per standard UX convention or audit the live site at 375px.

- **Animation / transition timing not extracted**: The design system likely includes motion (card hover lift, button transitions, carousel, etc.), but CSS animation properties were not captured. Refer to live site or design tool for motion specs.

- **Surfaces behind authentication gates not visited**: The analysis covered public pages only. Logged-in dashboard, user account pages, and admin surfaces may employ different component patterns.

- **Third-party form libraries not fully decomposed**: Some form components may delegate to external packages (e.g., date picker, autocomplete) with their own style hooks. Extracted input data covers standard text fields only.

- **Print and high-contrast mode not measured**: The design system may declare print styles or accessibility overrides that fall outside the extraction scope.