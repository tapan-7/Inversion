<div align="center">
  <img src="public/favicon.svg" alt="Inversion Logo" width="64" height="64" />
  <h1>Inversion: Echoes of Two Worlds</h1>
  <p><strong>A 2D atmospheric pixel-art puzzle-platformer across two intertwined dimensions.</strong></p>

  <p>
    <a href="https://inversion-sand.vercel.app/">
      <img src="https://img.shields.io/badge/Play%20Online-inversion--sand.vercel.app-4fe3e8?style=for-the-badge&logo=vercel&logoColor=101a32" alt="Play Online" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-101a32?style=flat-square&logo=next.js" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/Phaser-3.90-673e9b?style=flat-square" alt="Phaser 3.90" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-263c61?style=flat-square&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-4fe3e8?style=flat-square&logo=tailwindcss&logoColor=101a32" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/PWA-Offline%20Ready-c27aff?style=flat-square" alt="PWA" />
  </p>

  <br />
  <img src="docs/screenshots/chapter1-forgotten-gate.png" alt="Inversion Gameplay" width="760" />
</div>

---

## Two Worlds, One Reality

In **Inversion**, you navigate a fractured world existing in two parallel states at once. Switch dimensions at any time — even mid-jump — to phase through walls, cross energy bridges, evade patrolling **Watchers**, and collect all **3 Echo Fragments** in each chapter to unlock the exit portal.

| Forgotten Dimension | Awakening Dimension |
| :---: | :---: |
| ![Forgotten Dimension](docs/screenshots/chapter3-awakening.png) | ![Awakening Dimension](docs/screenshots/chapter1-forgotten-gate.png) |
| Deep navy ruins where **Watchers** cannot harm you. | Restores energy bridges and platforms, while awakening **Watchers**. |

---

## Inside the Chapters

- **5 Hand-Crafted Chapters** — Progress from basic dimension-switching (*The Forgotten Gate*) to Watchers & spike pits (*The Watcher*), crystal sequence puzzles (*The Echo Sequence*), and collapsing terrain (*The Collapse*).
- **3-Lives System & Checkpoints** — Start each run with 3 lives, respawn at lit checkpoints, and earn a bonus life when collecting all 3 Echo Fragments in a chapter.
- **100% Procedural Pixel Art & Audio** — All sprites, tiles, parallax mountains, particles, and Web Audio synth music/SFX are generated in-engine.
- **Cross-Platform & Installable** — Keyboard controls on desktop, responsive touch controls in landscape mode on mobile, and **Install App** PWA support with offline caching.

| Hazards & Watchers | Crystal Sequence Puzzles |
| :---: | :---: |
| ![Chapter 03: The Watcher](docs/screenshots/chapter3-forgotten.png) | ![Chapter 04: The Echo Sequence](docs/screenshots/chapter4-echo-sequence.png) |

---

## Controls

| Action | Desktop | Mobile (Touch) |
| :--- | :--- | :--- |
| **Move** | `A` / `D` or `Left` / `Right` | `<` / `>` buttons (tap or slide) |
| **Jump** | `W` / `Z` / `Up` *(tap for hop, hold for high jump)* | `JUMP` button |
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

## Local Development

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
