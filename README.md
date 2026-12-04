# Inversion: Echoes of Two Worlds

A 2D atmospheric pixel-art puzzle-platformer across two intertwined dimensions — **Forgotten** and **Awakening** — playable on desktop and mobile browsers (and installable as an offline-ready PWA).

**Play Online:** [https://inversion-sand.vercel.app/](https://inversion-sand.vercel.app/)

---

## About the Game

In **Inversion**, you navigate a fractured world that exists in two parallel states at once:

- **Forgotten** (deep navy & slate): Quiet, shadowed ruins where Watchers cannot harm you.
- **Awakening** (purple & cyan energy): Restores energy bridges and hidden platforms, while awakening patrolling **Watchers**.

Switch dimensions at any time — even mid-jump — to phase through walls, cross energy bridges, evade Watchers, solve crystal sequence locks, and collect all **3 Echo Fragments** in each chapter to unlock the exit portal.

### Key Features

- **5 Hand-Crafted Chapters**:
  1. *The Forgotten Gate* — Learn dimension-switching and basic platforming.
  2. *Alternating Stairs* — Mid-air dimension swaps and your first Watcher.
  3. *The Watcher* — Crumbling platforms, spike pits, energy bridges, and patrolling Watchers.
  4. *The Echo Sequence* — Crystal sequence puzzles combined with platforming hazards.
  5. *The Collapse* — High-stakes escape across collapsing terrain.
- **3-Lives System & Checkpoints**: Start each run with 3 lives, respawn at lit checkpoints, and earn a bonus life when collecting all 3 Echo Fragments in a chapter.
- **Procedural Pixel Art & Audio**: All sprites, tiles, parallax backgrounds, particles, and Web Audio synth music/SFX are generated in-engine.
- **Desktop & Mobile Support**: Keyboard controls on desktop, responsive touch controls in landscape mode on mobile, and **Install App** PWA support with offline caching.

---

## Screenshots

| Chapter 1 — The Forgotten Gate | Chapter 3 — Awakening Dimension |
| :---: | :---: |
| ![Chapter 1: The Forgotten Gate](docs/screenshots/chapter1-forgotten-gate.png) | ![Chapter 3: Awakening](docs/screenshots/chapter3-awakening.png) |

| Chapter 3 — Forgotten & Crumbling Stones | Chapter 4 — The Echo Sequence |
| :---: | :---: |
| ![Chapter 3: Forgotten](docs/screenshots/chapter3-forgotten.png) | ![Chapter 4: The Echo Sequence](docs/screenshots/chapter4-echo-sequence.png) |

---

## Controls

| Action | Desktop | Mobile (Touch) |
| :--- | :--- | :--- |
| **Move** | `A` / `D` or `Left` / `Right` | `<` / `>` buttons (tap or slide) |
| **Jump** | `W` / `Z` / `Up` (tap for hop, hold for high jump) | `JUMP` button |
| **Switch Dimension** | `Space` | `INVERT` button |
| **Pause** | `Esc` | Top-left Pause icon |

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19
- **Game Engine**: Phaser 3.90 (Arcade Physics, WebGL/Canvas)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4
- **Audio**: Web Audio API procedural synthesis (`src/game/systems/AudioEngine.ts`)
- **PWA & Persistence**: Service Worker (`public/sw.js`), Web App Manifest (`public/manifest.json`), and `localStorage`

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check
npm run typecheck

# Build and start production server
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
