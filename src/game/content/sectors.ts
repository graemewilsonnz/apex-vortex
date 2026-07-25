import { WaveDefinition } from '../state';

export interface SectorDefinition {
  sectorIndex: 1 | 2 | 3;
  name: string;
  startWave: number;
  endWave: number;
  bossId?: string;
}

export const SECTOR_DEFINITIONS: Record<1 | 2 | 3, SectorDefinition> = {
  1: {
    sectorIndex: 1,
    name: 'Sector 1: Outer Intercept',
    startWave: 1,
    endWave: 6,
    bossId: 'NEXUS_LATTICE',
  },
  2: {
    sectorIndex: 2,
    name: 'Sector 2: Defence Lattice',
    startWave: 7,
    endWave: 12,
    bossId: 'PRISM_ARRAY',
  },
  3: {
    sectorIndex: 3,
    name: 'Sector 3: Core Approach',
    startWave: 13,
    endWave: 18,
    bossId: 'APEX_OVERLORD',
  },
};

export const AUTHORED_WAVES: WaveDefinition[] = [
  // Sector 1: Outer Intercept (Waves 1-6)
  { waveIndex: 1, sectorIndex: 1, name: 'Wave 1: First Vector Contact', formationIds: ['SWEEP_SQUAD_ALPHA'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 2, sectorIndex: 1, name: 'Wave 2: Helix Ingress', formationIds: ['SWEEP_SQUAD_ALPHA', 'HELIX_DUO_BETA'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 3, sectorIndex: 1, name: 'Wave 3: Double Sweep', formationIds: ['SWEEP_SQUAD_ALPHA', 'SWEEP_SQUAD_ALPHA'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 4, sectorIndex: 1, name: 'Wave 4: Relay Pod Encounter I', formationIds: ['PULSE_TURRET_TRIO'], hasRelayPod: true, hasDebris: false },
  { waveIndex: 5, sectorIndex: 1, name: 'Wave 5: Pinwheel Crossfire', formationIds: ['HELIX_DUO_BETA', 'HELIX_DUO_BETA'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 6, sectorIndex: 1, name: 'Wave 6: Outer Perimeter Cleanse', formationIds: ['SWEEP_SQUAD_ALPHA', 'PULSE_TURRET_TRIO'], hasRelayPod: false, hasDebris: false },

  // Sector 2: Defence Lattice (Waves 7-12)
  { waveIndex: 7, sectorIndex: 2, name: 'Wave 7: Aegis Shield Line', formationIds: ['AEGIS_SHIELD_SQUAD'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 8, sectorIndex: 2, name: 'Wave 8: Hunter Lunges', formationIds: ['HUNTER_HUNTER_PAIR', 'HELIX_DUO_BETA'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 9, sectorIndex: 2, name: 'Wave 9: Void Mine Barrier', formationIds: ['VOID_MINEFIELD', 'PULSE_TURRET_TRIO'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 10, sectorIndex: 2, name: 'Wave 10: Relay Pod Encounter II', formationIds: ['AEGIS_SHIELD_SQUAD'], hasRelayPod: true, hasDebris: false },
  { waveIndex: 11, sectorIndex: 2, name: 'Wave 11: Multi-Axis Assault', formationIds: ['HUNTER_HUNTER_PAIR', 'AEGIS_SHIELD_SQUAD'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 12, sectorIndex: 2, name: 'Wave 12: Lattice Breach', formationIds: ['HELIX_DUO_BETA', 'VOID_MINEFIELD', 'PULSE_TURRET_TRIO'], hasRelayPod: false, hasDebris: false },

  // Sector 3: Core Approach (Waves 13-18)
  { waveIndex: 13, sectorIndex: 3, name: 'Wave 13: Singularity Convergence', formationIds: ['SWEEP_SQUAD_ALPHA', 'HUNTER_HUNTER_PAIR', 'AEGIS_SHIELD_SQUAD'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 14, sectorIndex: 3, name: 'Wave 14: Core Turret Array', formationIds: ['PULSE_TURRET_TRIO', 'PULSE_TURRET_TRIO'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 15, sectorIndex: 3, name: 'Wave 15: Vector Storm', formationIds: ['HELIX_DUO_BETA', 'HUNTER_HUNTER_PAIR', 'SWEEP_SQUAD_ALPHA'], hasRelayPod: false, hasDebris: false },
  { waveIndex: 16, sectorIndex: 3, name: 'Wave 16: Relay Pod Encounter III', formationIds: ['AEGIS_SHIELD_SQUAD', 'HUNTER_HUNTER_PAIR'], hasRelayPod: true, hasDebris: false },
  { waveIndex: 17, sectorIndex: 3, name: 'Wave 17: Indestructible Debris Passage', formationIds: ['VOID_MINEFIELD', 'HELIX_DUO_BETA'], hasRelayPod: false, hasDebris: true },
  { waveIndex: 18, sectorIndex: 3, name: 'Wave 18: Apex Gate Sentinel', formationIds: ['AEGIS_SHIELD_SQUAD', 'PULSE_TURRET_TRIO', 'HUNTER_HUNTER_PAIR'], hasRelayPod: false, hasDebris: true },
];
