import { BossPhaseSpec } from '../state';

export interface BossSpec {
  id: string;
  name: string;
  maxHp: number;
  radius: number;
  phaseSpecs: BossPhaseSpec[];
}

export const BOSS_SPECS: Record<string, BossSpec> = {
  NEXUS_LATTICE: {
    id: 'NEXUS_LATTICE',
    name: 'The Nexus Lattice',
    maxHp: 120,
    radius: 70,
    phaseSpecs: [
      {
        phaseIndex: 1,
        name: 'Lattice Shield Lock',
        maxHp: 40,
        shieldLayers: 1,
        apertureWidth: Math.PI / 4, // 45° openings
        shieldRotationSpeed: 0.6,
        beamCount: 0,
        beamTelegraphTime: 0,
        beamDuration: 0,
      },
      {
        phaseIndex: 2,
        name: 'Crosscurrent Beams',
        maxHp: 30,
        shieldLayers: 1,
        apertureWidth: Math.PI / 4,
        shieldRotationSpeed: 0.8,
        beamCount: 2,
        beamTelegraphTime: 1.2, // 1.2s warning telegraph
        beamDuration: 2.0,
      },
      {
        phaseIndex: 3,
        name: 'Core Overdrive',
        maxHp: 20,
        shieldLayers: 1,
        apertureWidth: Math.PI / 6, // 30° narrowed apertures
        shieldRotationSpeed: 1.1,
        beamCount: 4,
        beamTelegraphTime: 0.8, // 0.8s warning window
        beamDuration: 2.0,
      },
    ],
  },

  PRISM_ARRAY: {
    id: 'PRISM_ARRAY',
    name: 'The Prism Array',
    maxHp: 180,
    radius: 80,
    phaseSpecs: [
      {
        phaseIndex: 1,
        name: 'Refracting Aperture',
        maxHp: 60,
        shieldLayers: 2,
        apertureWidth: Math.PI / 4,
        shieldRotationSpeed: 0.8,
        beamCount: 2,
        beamTelegraphTime: 1.0,
        beamDuration: 2.0,
      },
      {
        phaseIndex: 2,
        name: 'Prismatic Beam Array',
        maxHp: 40,
        shieldLayers: 2,
        apertureWidth: Math.PI / 5,
        shieldRotationSpeed: 1.0,
        beamCount: 4,
        beamTelegraphTime: 0.9,
        beamDuration: 2.5,
      },
    ],
  },

  APEX_OVERLORD: {
    id: 'APEX_OVERLORD',
    name: 'The Apex Overlord',
    maxHp: 300,
    radius: 95,
    phaseSpecs: [
      {
        phaseIndex: 1,
        name: 'Singularity Aperture',
        maxHp: 100,
        shieldLayers: 3,
        apertureWidth: Math.PI / 5,
        shieldRotationSpeed: 1.0,
        beamCount: 2,
        beamTelegraphTime: 1.0,
        beamDuration: 2.0,
      },
      {
        phaseIndex: 2,
        name: 'Radial Collapse',
        maxHp: 75,
        shieldLayers: 2,
        apertureWidth: Math.PI / 6,
        shieldRotationSpeed: 1.3,
        beamCount: 4,
        beamTelegraphTime: 0.8,
        beamDuration: 2.5,
      },
      {
        phaseIndex: 3,
        name: 'Event Horizon',
        maxHp: 50,
        shieldLayers: 0, // Exposed core permanently vulnerable
        apertureWidth: Math.PI * 2,
        shieldRotationSpeed: 0,
        beamCount: 6,
        beamTelegraphTime: 0.6,
        beamDuration: 2.0,
      },
    ],
  },
};
