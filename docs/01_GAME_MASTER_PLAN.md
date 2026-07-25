# APEX VORTEX: Radial Vector Protocol
## Document 01: Game Master Plan

### 1. Executive Summary
APEX VORTEX is a fast-paced, high-contrast radial arcade shooter designed for Canvas 2D execution. Inspired by circumferential classics like Gyruss and Tempest, the player controls a vector gunship navigating the perimeter ring of a deep-space tube, firing inward toward a central singularity.

The core design philosophy is "Quick to learn, hard to master." Controls are immediate and crisp, threats are telegraphed with absolute visual clarity, enemy formations move dynamically, and waves flow continuously with zero artificial dead air.

---

### 2. Strict Design Non-Negotiables
This design guarantees four fundamental baseline requirements:

1. Faster Moving Alien Formations: Enemies enter in high-speed, choreographed squad patterns (Spiral, Figure-8, Corkscrew, Mirrored Loops) rather than slow, static, or random individual spawns.
2. Multiple Motherships: The campaign features distinct sector bosses, culminating in a three-phase final confrontation before Overdrive.
3. Alien Ships That Fire Back Early: Hostile ships introduce aimed linear and tangential projectiles as early as Wave 2, establishing immediate ranged threat awareness.
4. Zero-Gap Wave Transitions: The pause between waves is strictly capped at 1.0–2.0 seconds maximum. As the last enemy resolves, the next formation's entrance telegraph is already active.

---

### 3. Campaign Structure & Game Loop
The main campaign is a structured 11–15 minute score-attack run containing 3 distinct Sectors, 18 authored combat waves, 3 non-lethal bonus stages, 3 tactical Relay Pod encounters, and 1 multi-phase Mothership Boss fight, followed by an optional endless Overdrive Mode.

Campaign Flow Topology:
[ Title Screen ]
       |
[ Sector 1: Outer Intercept ] ---> Waves 1–3  ---> Bonus Stage 1 ---> Waves 4–6   ---> Sector Clear
       |
[ Sector 2: Defence Lattice ] ---> Waves 7–9  ---> Bonus Stage 2 ---> Waves 10–12 ---> Sector Clear
       |
[ Sector 3: Core Approach ]   ---> Waves 13–15 ---> Bonus Stage 3 ---> Waves 16–18 ---> Mothership Boss
       |
[ Mission Complete Summary ]
       |
       +---> [ Finish Run ] (Log High Score)
       |
       +---> [ Enter Overdrive Mode ] (Endless 6-Wave Circuits)

Sector Overview Table:
- Sector 1: Outer Intercept | Waves 1–6 | Target Duration: 2.5–3.5 min
  Focus: Teaches formation reading, early interception (Formation Sweep), and basic hostile fire.
- Sector 2: Defence Lattice | Waves 7–12 | Target Duration: 3.0–4.0 min
  Focus: Introduces Aegis Carriers (shields), Vector Hunter lunges, and crossfire paths.
- Sector 3: Core Approach | Waves 13–18 | Target Duration: 3.5–4.5 min
  Focus: High-density formations, telegraphed indestructible debris passages, and heavy ranged pressure.
- Mothership Boss | Post-Wave 18 | Target Duration: 1.5–2.0 min
  Focus: Multi-phase radial aperture confrontation (The Apex Overlord).
- Overdrive Circuits | Endless 6-Wave Loops | Target Duration: ~3.5 min / loop
  Focus: Seeded, escalating difficulty circuits with discrete tier multipliers for high-score pursuit.

---

### 4. Pacing & Transition Contract
To maintain intense momentum, the engine enforces strict time boundaries between wave events:

* Wave Clear Resolution Hold: Exactly 0.5 seconds.
* Next Wave Telegraph Onset: 0.3 seconds after the last active enemy resolves.
* Maximum Arena Vacuum Time: Strictly capped at 1.2 seconds.
* Pickup Magnetization: Inter-wave power-up drops automatically pull toward the player ring after 0.7 seconds if uncollected, ensuring fast wave transitions never deny earned pickups.
* Temporary Power-Up Suspension: Timers for Twin Shot penetration and temporary shields freeze during non-combat sector transitions.

---

### 5. Sector Recovery Mechanics
At the end of Sector 1 and Sector 2:
* A fixed Sector Clear Bonus of +1,500 points is awarded.
* Life Repair: Restores +1 lost life only if the player is below the default starting life count (3 lives max). Clean runs do not stockpile excess lives.
* Bomb Capacity: Panic Bombs do not auto-replenish on sector transition (must be earned via Relay Pods or drop logic).

---

### 6. Visual & Aesthetic Identity
* Color Palette: High-contrast retro-neon cybernetic vector style against a deep obsidian space void.
* Color Hierarchy:
  - Player Ship & Bullets: Electric Cyan / Crisp Pure White.
  - Hostile Enemies & Bullets: Crimson Red / Neon Pink / Bright Orange.
  - Weak Points & Apertures: Radiant Solar Gold.
  - Indestructible Debris: High-density Graphite with Bright White Deflection Highlights.
  - Power-Ups & Relays: Vibrant Emerald Green (Twin Shot), Cyan (Shield), Magenta (Bomb).
* Depth & Motion Cues: A concentric radial tunnel grid contracts inward toward the singularity, accompanied by dynamic background star streaks that accelerate during sector transitions.