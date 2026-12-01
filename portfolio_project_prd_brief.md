# Project Requirements Document (PRD) & Product Brief
## Project: Senior Developer Interactive Pixel Portfolio ("System Disturber™")

---

### 1. Executive Summary & Vision
A single-page, tactile portfolio website created for a Senior Software Engineer specializing in high-throughput backend architecture (.NET, Java, Rust) and modern reactive frontends (Angular, React). The platform combines a retro 16-bit / neo-brutalist aesthetic with physical desktop metaphors, tactile interactions, procedural Web Audio chiptune sound effects, and hidden developer easter eggs.

The objective is to depart from sterile corporate templates and present technical seniority through playfulness, craft, and distinct personality.

---

### 2. Core Personas & Target Audience
1. **Engineering Leaders & Staff/Principal Recruiters**: Looking for deep systems competency (.NET microservices, Java Spring, Rust native tooling, SQL tuning), proven track record, and engineering maturity.
2. **Founders & Product Builders**: Seeking a versatile technical lead capable of turning complex business requirements into resilient, clean software with polished UI/UX.
3. **Peer Engineers & Tech Community**: Appreciating the playful easter eggs, Konami code, chiptune sound synthesis, and indie hacker attitude.

---

### 3. Design System & Visual Language
* **Design Philosophy**: Tactile Pixel / Neo-Brutalist Playground.
* **Color Palette**:
  - `Canvas / Background`: Clean White (`#FFFFFF` / `#FCF9F8`) for Light Mode; Deep Cyber Charcoal (`#111319` / `#0C0E14`) for Dark Mode.
  - `Ink / Borders`: Solid Black (`#000000`) with 2px–3px crisp neo-brutalist strokes and hard offset drop shadows (`4px 4px 0px #000`).
  - `Accent Electric Blue`: `#1D63FF` / `#3B82F6` (primary buttons, pixel gear, focal highlights).
  - `Note Canary Yellow`: `#FDE047` / `#FACC15` (Post-it note stickies, status pill badges).
  - `Status Emerald`: `#22C55E` ("Online / Ready" badges).
* **Typography Hierarchy**:
  - `Display / Header`: Monospace Pixel / IBM Plex Serif / Chunky 8-bit glyphs.
  - `System / Code Accents`: Space Grotesk / Monospace (`01 // ABOUT_ME.TXT`, `status="online"`).
  - `Sticky Note Script`: Caveat / Architectural handwritten casual script.
  - `Body Copy`: Clean legible sans-serif for reading dense engineering experience.

---

### 4. Information Architecture & Key Sections

#### 4.1. Navigation Chrome (Top Bar)
* **Brand Wordmark**: `MY PORTFOLIO` with 3D isometric cube glyph.
* **Anchor Links**:
  - `01. ABOUT`
  - `02. CAREER`
  - `03. ARSENAL`
  - `04. WORK`
  - `05. CONTACT`
* **Utility Badges**:
  - Pill tags highlighting core competencies (`.NET`, `Java`, `Rust`, `React`).
  - **SFX Toggle**: `[ 🔊 SFX ON / 🔇 SFX OFF ]` giving users complete auditory control.
  - **Theme Toggle**: Light / Dark mode switcher.

#### 4.2. Hero Playground ("The Desk Metaphor")
* **Chunky 8-Bit Typography**: Oversized `PORT / FOLIO` title.
* **Interactive Blue Pixel Gear**: Integrated inside the "O"; rotates continuously and accelerates upon hover/click.
* **Profile Avatar & Pixel Heart Sticker**:
  - 16-bit custom pixel-art avatar based on personal likeness (suit, neat beard, curly hair).
  - Animated pixel heart badge with floating pulse effect.
* **Interactive 3D Headphones**: Photorealistic desk object with drop shadow, toggleable lo-fi pulse wave.
* **Screaming Pixel Cat**: Perched atop the typography, triggering 8-bit meows and dev quotes on click.
* **Yellow Post-It Note**: Fixed with a pixel mail clip, displaying the witty engineering summary in script handwriting.
* **Primary CTAs**:
  - Tactile bordered button: `[ Enter in my world ↓ ]` (triggers smooth scroll to Section 01).
  - Accent badge: `[ Send Good Ideas Here ]` (smooth scroll to Contact).
  - Quick-link pill buttons: GitHub, Telegram, Instagram, Letterboxd.

#### 4.3. Section 01: `// ABOUT_ME.TXT`
* Terminal / Card container with neo-brutalist border and hard shadow.
* Badge: `"Professional System Disturber™"` + `STATUS: ONLINE`.
* Profile card with `LVL 99 ENGINEER` badge and avatar.
* Bio emphasizing backend-heavy systems, clean architecture, and snappy frontend execution.
* Metrics chips: `Primary Focus: BACKEND & SYSTEMS`, `Frontend Craft: ANGULAR / REACT`, `Coffee Intake: ∞ CUPS / DAY`.

#### 4.4. Section 02: `// CAREER_LOG` (Experience)
* Structured two-column chronological cards (`experience.json` style):
  1. **Sepidz Software Solutions** (`CURRENT` | Senior Software Developer): High-throughput APIs, database query optimization, clean architecture mentoring (.NET, Angular, SQL, MongoDB).
  2. **IraniExpert** (`PREVIOUS` | Software Developer): Scalable web applications, RESTful APIs, relational schema design (.NET, Angular, SQL).

#### 4.5. Section 03: `// ARSENAL` (Tech Stack Matrix)
* Categorized modular cards with official technology badges:
  - **Backend & Systems (09)**: C#, .NET, Java, Spring, Spring Boot, JDBC / JPA, Hibernate, Rust, Tauri.
  - **Frontend (06)**: Angular, React, Next.js, Vite, JavaScript, TypeScript.
  - **Databases (02)**: SQL (Relational modeling & query tuning), MongoDB (Document store & aggregation).

#### 4.6. Section 04: `// SELECTED_WORK` (Featured Projects)
* Modular project cards with tech tag footer and direct GitHub source code links:
  - **PulseOps Enterprise Core**: High-availability microservice orchestrator (.NET 8, SQL Server, Angular).
  - **ForgeDesk Telemetry**: Lightweight cross-platform native desktop system monitor (Rust, Tauri, React).
  - **LedgerFlow Mesh**: Event-driven financial ledger engine with fault-tolerant transactions (Java, Spring Boot, MongoDB).

#### 4.7. Section 05: `// INITIATE_HANDSHAKE` (Contact & Footer)
* Big display statement: `LET'S WORK TOGETHER`.
* Sub-copy inviting discussion on backend architecture, distributed systems, or cinema/Rust.
* Contact CTA button and interactive social pills.
* Footer with copyright notice and subtle `Press ↑↑↓↓←→←→BA ★` hint for the Konami code.

---

### 5. Interaction & Audio Specification

#### 5.1. Web Audio API Chiptune Synthesizer
* **Zero external audio dependencies**: Procedurally generated waveforms via HTML5 Web Audio API (`AudioContext`).
* **Sound Effects Matrix**:
  - `Hover Chime`: 0.05s high-frequency sine pip (880Hz → 1320Hz).
  - `Click / Button Press`: Crisp square wave blip (220Hz → 440Hz).
  - `Cat Meow / Easter Egg`: Modulated triangle waveform slide.
  - `Konami Code Fanfare`: Ascending 8-bit arpeggio fanfare (C-E-G-C).
* **Mute Control**: Persistent global audio mute state stored in `localStorage`.

#### 5.2. Physics & Motion Behaviors
* **Organic Floating**: Smooth `@keyframes` drift applied asynchronously to desk objects (headphones, sticky note, avatar badge).
* **Gear Physics**: Continuous 20s CSS rotational spin, accelerating to 1.5s on hover/click.
* **Tactile Button Press**: `-2px -2px` offset translation with drop shadow contraction (`box-shadow: 2px 2px 0px #000`) on `:active`.
* **Smooth Scrolling**: Lenis-like smooth scroll triggered by in-page navigation anchors with active-state scrollspy.

---

### 6. Technical Stack & Deployment Constraints
* **Frontend**: Semantic HTML5, CSS3 / Tailwind CSS, Modern Vanilla JavaScript (ES2022+).
* **Rendering**: Zero heavy runtime frameworks required for static presentation; instant First Contentful Paint (<0.8s).
* **Audio**: Native Web Audio API (`AudioContext`, `OscillatorNode`, `GainNode`).
* **Responsive Breakpoints**: Desktop (1440px+ primary canvas, 1024px tablet fallback, 390px mobile single-column stacked view).
* **Accessibility (a11y)**:
  - High contrast text conforming to WCAG AA.
  - Sound effects disabled by default or easily toggled via prominent navigation switch.
  - Keyboard navigable tab indexes across all interactive buttons and cards.

---

### 7. Future Roadmap & Iterations
* **Phase 2**: Mobile-optimized responsive layout and bottom navigation drawer.
* **Phase 3**: Live GitHub API integration to showcase commit activity and real-time repo stats.
* **Phase 4**: Interactive terminal modal (`CLI mode`) allowing developers to type commands (`cat about.txt`, `skills --all`, `contact --send`).
