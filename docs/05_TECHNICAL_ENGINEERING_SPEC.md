# APEX VORTEX: Radial Vector Protocol
## Document 05: Technical Architecture & Engineering Specification

### 1. Engine & Stack Architectural Principles
* Renderer: HTML5 Canvas 2D with high-DPI device pixel ratio scaling (window.devicePixelRatio).
* Language: TypeScript strictly configured (strict mode enabled, zero explicit 'any').
* Build System: Vite for sub-second hot updates and optimized static production builds.
* Testing: Vitest for deterministic scenario and math testing; Playwright for headless browser E2E smoke tests.
* Backend Dependency: NONE. 100% static client-side bundle.

---

### 2. Fixed 60 Hz Clock & Seeded PRNG
To ensure 100% deterministic replays and identical behavior across 30 Hz, 60 Hz, 120 Hz, and 144 Hz displays:
* Simulation state updates strictly on a fixed 60 Hz step (dt = 1/60s = 0.01666s).
* Rendering runs on requestAnimationFrame() with state interpolation.
* All random gameplay rolls (spawn angles, power-up drop weighting) use a Seeded PRNG (Mulberry32).

Seeded PRNG Logic Structure:
- Accepts a 32-bit integer seed.
- Transforms internal state via bitwise multiplication and XOR shift operations.
- Returns normalized floating-point numbers between 0.0 and 1.0.
- Guarantees identical random sequences across platforms for any given seed.

---

### 3. Bullet Tunneling Prevention (Swept Collision Checks)
Fast player projectiles (600 units/sec) and high-speed Vector Hunter lunges use swept-circle overlap checks rather than static point distance checks to prevent frame tunneling.

Swept Overlap Algorithm:
1. Construct line segment S from Entity PrevPosition to Entity CurrentPosition.
2. Calculate the closest point C on segment S to Target Center.
3. Measure distance D between point C and Target Center.
4. If distance D is less than or equal to (Entity Radius + Target Radius), register a collision.

---

### 4. Audio Engine & Adaptive Music Motif
Built on Web Audio API utilizing native audio-clock scheduling (AudioContext.currentTime) rather than JavaScript setTimeout to prevent timer drift under main-thread load.

Core Melodic Motif Specifications:
* Features a distinct 5-note melodic theme (Scale degrees: 1–2–5–4–1 in a minor key).
* Title Screen: Ambient, spacious synth pad motif.
* Sectors 1–3: Dynamic tempo escalation (116 BPM -> 128 BPM -> 140 BPM) with a synth bassline pulse layer driven by active wave pressure budget.
* Boss Encounter: Heavy syncopated bass displacement of the 5-note motif.
* Victory: Bright major-key resolution of the full theme.
* Threat Audio Priority: Critical hostile warnings duck background music by 3–6 dB automatically to preserve clear audio telegraphs.