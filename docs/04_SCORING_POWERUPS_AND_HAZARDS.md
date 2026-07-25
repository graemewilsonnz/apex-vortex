# APEX VORTEX: Radial Vector Protocol
## Document 04: Arsenal, Hazards, & Scoring Systems

### 1. Player Arsenal & Power-Ups

The player vessel controls movement along the perimeter ring with inward precision firing.

Base Weapon & Upgrades:
- Level 1 (Default Plasma): Single inward energy bolt (600 units/sec speed, 15 shots/sec fire rate).
- Level 2 (Twin Plasma): Dual parallel bolts covering a wider circumferential arc.
- Level 3 (Penetrating Twin): Dual bolts that pierce through up to 2 enemy targets before dissipating (Duration: 12 seconds).

Defensive & Tactical Power-Ups:
- Orbit Shield: Generates a glowing cyan barrier around the ship. Absorbs 1 contact hit or hostile bullet, instantly triggering an outward radial counter-burst that destroys nearby low-tier enemies.
- Nova Shockwave (Panic Bomb): Player starts with 2 bombs (max storage: 3). Pressing B / C / Right-Click detonates a screen-clearing pulse:
  * Erases 100% of active hostile bullets.
  * Deals 500 damage to all active enemies.
  * Cancels active boss beam attacks.
- Phase Dash (Core Movement Ability): Short-distance circumferential tele-dash with 12 frames of invulnerability (Cooldown: 1.5 seconds). Used to pass through Void Mines, Vector Hunter lunges, and debris.

---

### 2. Non-Negotiable Hazard: Indestructible Space Debris
To force active circumferential movement and dash utilization, APEX VORTEX includes authored Indestructible Debris Passages (e.g., Wave 17 & Overdrive):

Debris Flow Topology:
     [ Core Singularity ]
          /        \
     ( Debris A )  ( Debris B )  <-- Moving Outward
        /            \
  [ Player Ring - Dash / Dodge Required ]

Hazard Rules & Behavior:
* Visual Design: Dense, metallic obsidian asteroids with high-contrast glowing white edges.
* Movement: Move outward from the central singularity along telegraphed linear paths at moderate speed.
* Collision Rules:
  - Player shots visibly ricochet off debris with a distinct metallic clinking audio cue and NO EFFECT text notice.
  - Player contact results in immediate life loss or shield depletion.
  - Player must utilize circumferential rotation or time a Phase Dash through the debris path.

---

### 3. Scoring Architecture & High Score Ledger

Scoring rewards early interception, aggressive placement, and wave mastery.

Scoring Ledger Rules:
- Total Score = Base Kills + Multiplier Bonus + Centre Kills + Formation Sweeps + Perfect Waves + Boss Phase Awards

Category Breakdown:
- Base Enemy Kills: 100–500 pts depending on ship class.
- Chain Multiplier: Increments by +1x for every kill within 1.0s of the last (Caps at 10x). Reset on taking damage.
- Centre Kill Bonus (+50%): Awarded when an enemy is destroyed inside the inner radial core zone (radius < 80px).
- Formation Sweep Bonus (600–1,500 pts): Awarded for destroying an entire squad prior to deployment ingress completion.
- Perfect Wave Bonus (2,500 pts): Awarded for clearing a wave with:
  1. Zero player damage taken.
  2. 100% required enemies destroyed (no escapes).
  3. Zero Panic Bombs used.

Top 5 Local High Score Table:
Persisted locally via localStorage, storing:
1. Final Score
2. Sector / Wave Reached
3. Total Formation Sweeps
4. Shot Accuracy %
5. Run Duration
6. Player Initials (3 letters)