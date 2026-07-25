# APEX VORTEX: Radial Vector Protocol
## Document 03: Boss Designs & Encounter Mechanics

### 1. Boss Architecture Overview
Boss fights in APEX VORTEX test circular positioning, timing, and aperture aiming rather than acting as static bullet sponges. The campaign features Multiple Motherships:

1. The Nexus Lattice (Sector 1 Boss - Introductory / Teaches Aperture Aiming)
2. The Prism Array (Sector 2 Boss - Refracting Beam Splitters)
3. The Apex Overlord (Sector 3 Main Campaign Boss - 3-Phase Climax)

---

### 2. Sector 1 Boss: The Nexus Lattice (Detailed Design)
Designed to be relatively weak but engaging, introducing the player to aperture timing and beam dodging without overwhelming speed.

Boss Visual Topology:
       [ Outer Player Ring ]
              |
      ( Rotating Shield Ring )  <-- 2 Open Apertures
              |
       [ GOLD CORE WEAKPOINT ]

Phase Breakdown:

Phase 1: Lattice Shield Lock (Health: 100% -> 66%)
* Mechanics: The boss core is shielded by an orbiting barrier with two 45° openings (Gold Apertures). Player shots deal damage ONLY when hitting the core through these openings. Shots hitting the shield produce a distinct blue deflection spark and audio block cue.
* Attacks: None. Pure target-practice phase teaching circular positioning and lead aiming.

Phase 2: Crosscurrent Beams (Health: 66% -> 33%)
* Mechanics: The shield continues rotating. The core begins charging two radial cyan beams.
* Telegraph: Broad cyan warning safe arcs light up 1.2 seconds prior to activation.
* Attacks: Dual radial beams fire for 2.0 seconds. Safe arcs remain open on opposing sides of the arena.
* Adds: Spawns 2 Vanguard Drifter adds during shield downtime to create minor movement pressure.

Phase 3: Core Overdrive (Health: 33% -> 0%)
* Mechanics: Shield rotation speed increases by 20%. Aperture width narrows to 30°.
* Attacks: Fires 4 radial beams simultaneously with a shorter 0.8-second telegraph window.
* Adds: Caps at 4 total adds (2 Drifters, 2 Helix Divers).
* Target Duration: 60–75 seconds for a baseline player.

---

### 3. Sector 3 Final Boss: The Apex Overlord
The ultimate campaign encounter featuring 3 intense, health-bounded phases:

Phase 1: Singularity Aperture
* Triple-layer counter-rotating shield rings with staggered gold apertures.
* Requires timing shots through aligned triple apertures.

Phase 2: Radial Collapse
* Fires 4 expanding radial laser sweeps while generating localized gravitational pulls that tug player movement speed.
* Adds capped at 4 (Mix of Helix Divers and Pulse Shooters).

Phase 3: Event Horizon
* All shield rings shatter. Core becomes permanently vulnerable but fires rapid 6-beam pulsing volleys with 0.6s safe arc windows.
* Requires constant circumferential movement and Phase Dash usage.

---

### 4. Boss Rules & Safeguards
* Idempotent Transitions: Phase transitions immediately clear all active hostile bullets and adds, granting a 1.5s breather window.
* Bomb Cap: Panic Bombs deal a fixed 10% health damage cap to boss phases and cannot bypass phase transition boundaries.