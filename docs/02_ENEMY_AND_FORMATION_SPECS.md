# APEX VORTEX: Radial Vector Protocol
## Document 02: Enemy & Formation Specifications

### 1. Enemy Ship Typology

Each enemy possesses a distinct visual silhouette, movement signature, attack audio cue, and strategic role.

Ship Typology Table:
- Vanguard Drifter
  Silhouette: Small Cyan/Orange Diamond
  Motion & Behavior: Enters in fast formation sweeps. Settles near core or drifts outward.
  Firing & Attack Mechanics: Fires 1 slow, aimed linear bullet post-deployment (Wave 2+).
  Strategic Priority: Low individually; High during formation entry (Formation Sweep target).

- Helix Diver
  Silhouette: Spinning 3-Blade Pinwheel
  Motion & Behavior: Corkscrews through arena depth in smooth curved arcs.
  Firing & Attack Mechanics: Fires 1 curved/tangential shot during committed attack run.
  Strategic Priority: Medium; movement curve obscures bullet trajectory.

- Pulse Shooter
  Silhouette: Hexagonal Stationary Turret
  Motion & Behavior: Halts at mid-radius ring and rotates to track player.
  Firing & Attack Mechanics: Fires repeated high-speed linear bursts after a 0.6s beam telegraph.
  Strategic Priority: HIGH; must be eliminated to prevent arena saturation.

- Void Mine
  Silhouette: Pulsing 8-Point Star
  Motion & Behavior: Deploys to a specific ring sector and remains stationary.
  Firing & Attack Mechanics: Non-firing. Detonates on contact or when shot, clearing a 30° arc.
  Strategic Priority: Environmental hazard; denies circumferential safe movement.

- Vector Hunter
  Silhouette: Sleek Forward Arrowhead
  Motion & Behavior: Orbits slowly, then locks target line and executes a high-speed lunge.
  Firing & Attack Mechanics: Non-firing lunge. Charges directly outward through player ring.
  Strategic Priority: CRITICAL; forces precise circumferential movement or Phase Dash.

- Aegis Carrier
  Silhouette: Shielded Heavy Hexagon
  Motion & Behavior: Slow radial ingress. Emits tether beams to up to 3 nearby ships.
  Firing & Attack Mechanics: Protected ships are completely immune to player shots until Carrier is destroyed.
  Strategic Priority: MAXIMUM; target priority #1 to break invulnerability tethers.

---

### 2. Special Tactical Encounter: Relay Carrier Pods
Replacing standard random power-up drops, Waves 4, 10, and 16 feature a Relay Pod Formation:
* Structure: A linked group of 3 satellites entering in a tight arc.
* Mechanic: The central node carries a visible Power-Up Icon (Twin Shot, Shield, or Bomb).
* Interception Window: The formation orbits for 3.5 seconds before accelerating outward to escape.
* Tactical Reward: Destroying the escorts first grants an upgraded version of the reward (e.g., Extended Twin Penetration Duration or +1,000 Bonus Points).

---

### 3. Formation Lifecycle & Geometry

Formations follow a strict, choreographed 6-stage lifecycle:

Formation Lifecycle Sequence:
[ Telegraph Phase ] ---> [ Ingress Phase ] ---> [ Assembly / Core Pressure ] ---> [ Breakaway / Attack Run ] ---> [ Escape / Retreat ] ---> [ Resolved ]
  (0.3s visual line)      (High speed)         (Interception Window)            (Hostile Firing / Lunges)       (Outward Exit)

Path Families:
1. Spiral Sweep: Ingress from center, spiraling outward across 1.5 rotations. Excellent for chain-kill scoring.
2. Figure-Eight (Lemniscate): Smooth looping choreography across the core axis.
3. Mirrored Loop: Two twin formations entering from opposing quadrants simultaneously, converging on the center.
4. Corkscrew: Oscillating radial and angular depth, creating dynamic target leading requirements.
5. Converging Arcs: Three groups entering from separate 120° angles, creating a tight central bottleneck.
6. Orbit-and-Break: Formations enter, establish a 1.0-second central orbit hold, and then execute simultaneous outward attack lunges.

---

### 4. Formation Sweep Mechanics
* Formation Sweep Award: Destroying 100% of an authored formation's required ships BEFORE they complete their deployment ingress awards a FORMATION SWEEP bonus (600–1,500 pts).
* Panic Bomb Invalidation: Using a Panic Bomb clears the wave but invalidates the Formation Sweep award for affected squads.

