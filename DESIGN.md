---
name: Cyber Tactile Brutalism
colors:
  surface: '#111319'
  surface-dim: '#111319'
  surface-bright: '#373940'
  surface-container-lowest: '#0c0e14'
  surface-container-low: '#191b22'
  surface-container: '#1e1f26'
  surface-container-high: '#282a30'
  surface-container-highest: '#33343b'
  on-surface: '#e2e2eb'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e2e2eb'
  inverse-on-surface: '#2e3037'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#ffe083'
  on-secondary: '#3c2f00'
  secondary-container: '#eec200'
  on-secondary-container: '#645000'
  tertiary: '#c1c5e1'
  on-tertiary: '#2a2f45'
  tertiary-container: '#8b8faa'
  on-tertiary-container: '#24293e'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#ffe083'
  secondary-fixed-dim: '#eec200'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#574500'
  tertiary-fixed: '#dde1fe'
  tertiary-fixed-dim: '#c1c5e1'
  on-tertiary-fixed: '#151a2f'
  on-tertiary-fixed-variant: '#41465d'
  background: '#111319'
  on-background: '#e2e2eb'
  surface-variant: '#33343b'
typography:
  headline-xl:
    fontFamily: Space Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Space Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Space Grotesk
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Space Grotesk
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Space Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Space Grotesk
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: 0em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Geist
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.02em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.05em
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system blends the deliberate, unapologetic structure of Neo-Brutalism with dark-mode tactile cyber aesthetics designed specifically for an elite developer portfolio. The brand personality is architectural, high-precision, utilitarian, and subtly playful. It honors raw terminal workflows, monospaced code blocks, and hardware interfaces while maintaining the structural clarity expected of an accomplished software engineer.

The design language uses deep layered obsidian tones, rigid high-contrast framing, 0px border radiuses, and hard-cast directional shadows that reject standard soft blurs in favor of tactile offset geometry. Accents mimic CRT phosphors and system warnings—electric cobalt signaling execution and interactive states, while neon cyber yellow operates as persistent signal beacons for status badges, sticky retrospectives, and pivotal achievements.

## Colors

The palette establishes high chromatic tension against an abyss of deep graphite and obsidian. The dark surface hierarchy builds upward to guide focus:
- **Base Canvas (`#0c0e14`)**: Root viewport tone, grounding all components.
- **Card / Surface Level 1 (`#12151f`)**: Primary structural panels and containers.
- **Elevated Canvas Level 2 (`#1a1e2e`)**: Active modules, code previews, and interactive cards.
- **Structural Stroke Default (`#2a2f45`)**: Structural panel dividers, resting state component borders.
- **Structural Stroke Highlight (`#3d4461`)**: Focused states, active borders, and grid coordinates.

### Accents & Typography
- **Primary Electric Blue (`#3b82f6`)**: Primary CTAs, active links, committed terminal logs, and system focus rings.
- **Secondary Cyber Neon Yellow (`#facc15`)**: Eyebrow alerts, tag badges, sticky post-it reflections, commit diff additions, and status indicators. Pairs with near-black (`#0c0e14`) for text on solid badge backgrounds.
- **Neutral Foregrounds**: Headings use `#f1f5f9` for maximum clarity; supportive copy, metadata, and syntax comments use `#94a3b8`.

## Typography

The typography system pairs mechanical precision with deliberate editorial impact:
- **Headlines (`Space Grotesk`)**: Technical yet expressive geometry with a brutalist rhythm. Tight negative letter spacing produces dense, authoritative headings that anchor card containers and project titles.
- **Body (`Geist`)**: Neutral, ultra-legible, modern sans-serif engineered for digital screens and deep reading across engineering writeups and architecture case studies.
- **Labels & Monospaced Specs (`JetBrains Mono`)**: Strict, functional monospace utilized for file structures, commit hashes, navigation badges, metadata labels, and terminal outputs.

All labels emphasize clarity over decorative styling and must always preserve monospace tabular figures for stats and performance metrics.

## Layout & Spacing

The layout is built upon a rigid, modular 12-column fluid grid on desktop (8 columns on tablet, 4 columns on mobile). Instead of floating elements into unbounded space, containers buttress against one another with deliberate grid outlines.

- **Breakpoints**: Mobile (<768px), Tablet (768px–1024px), Desktop (>1024px).
- **Structure**: Outer viewport sections apply a fixed outer frame margin (`2rem` desktop, `1rem` mobile) punctuated with corner registration marks or crosshairs (`+`) rendered via pseudo-elements.
- **Density**: Content padding stays tight and compact (`space-md` to `space-lg`) to mirror physical hardware consoles and IDE workspace splits. Gaps never collapse into ambiguous whitespace; they are visibly bounded by `1px` to `2px` structural strokes.

## Elevation & Depth

Neo-brutalist tactile depth strictly avoids smooth blur radii. All dimensional elevation is achieved through **hard-offset pixel drop shadows** and **high-contrast outer borders**:

1. **Resting Depth**: Containers feature a solid `2px solid #2a2f45` perimeter with an unblurred hard drop shadow: `4px 4px 0px #000000` or `4px 4px 0px #1a1e2e`.
2. **Elevated / Hover State**: The container translates diagonally by `-2px, -2px`, increasing the hard drop shadow to `6px 6px 0px #3b82f6` or `6px 6px 0px #000000` to simulate mechanical spring activation.
3. **Active / Pressed State**: The container translates `+2px, +2px` towards its origin, collapsing the shadow to `0px 0px 0px`, delivering an unmistakable physical switch feedback.
4. **Accent Depth (Cyber Yellow Sticky Modules)**: Rotated slightly (-0.5° to 1°) with a solid hard shadow of `4px 4px 0px #0c0e14`, emphasizing an ad-hoc pinned note layer on top of dark glass and steel.

## Shapes

The shape system enforces pure zero-radius geometry (`roundedness: 0`). 
- Every element—buttons, input fields, badges, sticky notes, modal dialogs, and image viewports—features razor-sharp `0px` corners.
- Subtle pixel notches (4px cutouts or stepped corners) may be introduced on primary display cards using CSS clip paths to enhance the 8-bit retro-hardware vernacular.
- Dividers are strictly rectilinear lines with no soft round caps.

## Components

### Buttons
- **Primary Action**: Sharp 0px corners, background `#3b82f6`, foreground `#f1f5f9`, border `2px solid #3b82f6`, font `JetBrains Mono` (semi-bold uppercase). Hard shadow `4px 4px 0px #0c0e14`. On hover, translate `-2px, -2px` with shadow expanding to `6px 6px 0px #2a2f45`.
- **Secondary Action**: Background `#12151f`, text `#f1f5f9`, border `2px solid #2a2f45`. On hover, border turns `#3d4461`, background `#1a1e2e`.
- **Destructive/Specialized Accent**: Background `#facc15`, text `#0c0e14`, border `2px solid #facc15`.

### Chips & Badges
- **Tech Stack Chips**: Background `#1a1e2e`, border `1px solid #2a2f45`, text `#94a3b8`, font `JetBrains Mono` (12px). Compact padding (`space-xs` vertical, `space-sm` horizontal).
- **Status / Warning Badges**: Solid `#facc15`, text `#0c0e14`, font `JetBrains Mono` bold uppercase with `2px 2px 0px #000000` hard shadow.

### Input Fields & Controls
- **Inputs**: Background `#0c0e14`, border `2px solid #2a2f45`, text `#f1f5f9`, placeholder `#3d4461`. Focus ring is absent in favor of an instant color swap to `border-color: #3b82f6` with a hard drop shadow `3px 3px 0px #3b82f6`.
- **Checkboxes & Radios**: Square `0px` boxes, `2px solid #2a2f45`. Selected state fills with `#3b82f6` showing a raw, un-curved white pixel checkmark or solid square fill.

### Cards & Sticky Modules
- **Project Cards**: Background `#12151f`, border `2px solid #2a2f45`, hard shadow `4px 4px 0px #000000`. Card header separated by a solid `1px solid #2a2f45` seam, resembling terminal window toolbars complete with synthetic `[X] [-] [O]` control indicators.
- **Sticky Retrospective Modules**: Background `#facc15`, text `#0c0e14`, sharp borders with `4px 4px 0px #000000` shadow, displaying raw engineering notes, testimonials, or hot-takes.

### Terminal & Code Blocks
- Preformatted containers in `#0c0e14` with a top header bar in `#1a1e2e` displaying file paths (`~/portfolio/src/...`). Left-aligned line numbers in `#3d4461`, syntax highlight accented in `#3b82f6` and `#facc15`.