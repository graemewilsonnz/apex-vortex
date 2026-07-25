# 🌀 APEX VORTEX: Radial Vector Protocol

![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF.svg)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Build](https://img.shields.io/badge/Build-Passing-brightgreen.svg)

**APEX VORTEX** is a fast-paced, high-contrast radial vector arcade shooter built for HTML5 Canvas 2D. Inspired by circumferential classics like *Gyruss* and *Tempest*, the player controls a vector gunship navigating the perimeter ring of a deep-space tube, firing inward toward a central singularity.

---

## 🌟 Key Features

- 🔄 **Circumferential Vector Gameplay**: Control your ship along the outer perimeter ring while aiming inward at incoming threats and central boss structures.
- 🛸 **Choreographed Alien Formations**: High-speed squad patterns (Spiral, Figure-8, Corkscrew, Mirrored Loops) enter dynamically without artificial dead air.
- 🛡️ **Mothership Boss Battles**: Unique multi-phase sector bosses featuring rotating aperture shields, telegraphed laser sweeps, and exposed weakpoints.
- ⚡ **Zero-Gap Pacing**: Continuous momentum with tightly controlled wave transitions (≤ 1.2s arena vacuum limit).
- 🎵 **Adaptive Web Audio Synthesizer**: Procedural Web Audio synthesizer featuring a dynamic 5-note minor motif, adaptive tempo escalation across sectors (116 → 140 BPM), and threat audio ducking.
- 🎯 **Deterministic 60 Hz Physics**: Powered by a 32-bit Seeded PRNG (Mulberry32) and swept-circle collision detection to prevent projectile tunneling on high-refresh displays.
- 🏆 **Comprehensive Scoring Ledger**: Includes Chain Multipliers (up to 10x), Formation Sweeps, Centre Kills, Perfect Wave Bonuses, and a local High Score Ledger.

---

## 🎮 Controls

| Action | Keyboard | Mouse / Touch |
| :--- | :--- | :--- |
| **Rotate Clockwise / Counter-Clockwise** | `A` / `D` or `Left` / `Right` Arrow | Mouse Pointer / Cursor Orbit |
| **Primary Fire** | `Space` or `J` | Left Click |
| **Phase Dash** (Invulnerable Roll) | `Shift` or `K` | Middle Click / `Shift` |
| **Nova Bomb** (Screen Clear) | `B` / `C` | Right Click |

---

## 🚀 Campaign Structure

The main campaign features a structured score-attack run spanning 3 distinct sectors, culminating in a multi-phase boss fight, followed by an endless **Overdrive Mode**:

```
[ Title Screen ]
       │
[ Sector 1: Outer Intercept ] ──> Waves 1–3  ──> Relay Pod ──> Waves 4–6   ──> Sector Boss: The Nexus Lattice
       │
[ Sector 2: Defence Lattice ] ──> Waves 7–9  ──> Relay Pod ──> Waves 10–12 ──> Sector Boss: The Prism Array
       │
[ Sector 3: Core Approach ]   ──> Waves 13–15 ──> Relay Pod ──> Waves 16–18 ──> Campaign Boss: The Apex Overlord
       │
[ Mission Complete Summary ]
       │
       └──> [ Overdrive Mode ] (Endless Escalating 6-Wave Circuits)
```

### Sector Overview

1. **Sector 1: Outer Intercept** (Waves 1–6): Teaches formation reading, early interception (*Formation Sweeps*), and basic hostile fire. Boss: *The Nexus Lattice*.
2. **Sector 2: Defence Lattice** (Waves 7–12): Introduces *Aegis Carriers* (invulnerability tethers), *Vector Hunter* lunges, and crossfire paths. Boss: *The Prism Array*.
3. **Sector 3: Core Approach** (Waves 13–18): High-density formations, telegraphed indestructible space debris passages, and intense ranged pressure. Boss: *The Apex Overlord*.
4. **Endless Overdrive Mode**: Procedurally seeded 6-wave circuits with escalating difficulty and multiplier tiers for high-score chasers.

---

## 🔫 Arsenal, Power-Ups & Hazards

### Player Arsenal
- **Level 1 (Plasma Bolt)**: Fast single inward energy bolt (600 units/sec, 15 shots/sec).
- **Level 2 (Twin Plasma)**: Dual parallel bolts covering a wider circumferential arc.
- **Level 3 (Penetrating Twin)**: Dual bolts piercing up to 2 targets before dissipating.
- **Orbit Shield**: Absorbs a contact hit or bullet, triggering a radial counter-burst that destroys low-tier enemies.
- **Nova Bomb**: Erases 100% of hostile bullets, deals 500 damage to all enemies, and cancels boss beam attacks.
- **Phase Dash**: Circumferential teleport dash granting 12 frames of invulnerability (1.5s cooldown).

### Hazards
- **Indestructible Space Debris**: High-density graphite asteroids moving outward from the singularity. Bullets ricochet off them—players must dodge or Phase Dash through their paths.

---

## 🛠️ Technical Architecture

- **Renderer**: Pure HTML5 Canvas 2D scaled with native high-DPI support (`window.devicePixelRatio`).
- **Logic**: Strict TypeScript (`strict: true`, zero `any`).
- **Build System**: Vite.
- **Collision Engine**: Continuous Swept-Circle Intersect algorithms (`prevPos` → `currentPos`) guaranteeing no bullet tunneling at any framerate.
- **Audio Engine**: Native Web Audio API (`AudioContext.currentTime`) with custom sub-synthesizers for laser fire, explosions, deflection sparks, and dynamic synth pads.

---

## 💻 Local Development & Build

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/graemewilsonnz/apex-vortex.git
   cd apex-vortex
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.

4. **Run Tests**
   ```bash
   npm test
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```
   Outputs static assets to the `dist/` directory ready for deployment.

6. **Preview Production Build**
   ```bash
   npm run preview
   ```

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).
