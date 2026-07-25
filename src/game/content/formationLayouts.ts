import { EnemyType } from '../state';
import { PathFamilyType } from './formationPaths';

export interface FormationShipSlot {
  enemyType: EnemyType;
  delay: number; // Staggered spawn delay in seconds
  angleOffset: number; // Radial offset
}

export interface FormationLayout {
  id: string;
  name: string;
  pathFamily: PathFamilyType;
  duration: number; // Total lifecycle duration in seconds
  ingressDuration: number; // Ingress window duration for formation sweep award
  slots: FormationShipSlot[];
}

export const FORMATION_LAYOUTS: Record<string, FormationLayout> = {
  SWEEP_SQUAD_ALPHA: {
    id: 'SWEEP_SQUAD_ALPHA',
    name: 'Vanguard Spiral Sweep',
    pathFamily: 'SPIRAL_SWEEP',
    duration: 6.0,
    ingressDuration: 2.2,
    slots: [
      { enemyType: 'VANGUARD_DRIFTER', delay: 0.0, angleOffset: 0 },
      { enemyType: 'VANGUARD_DRIFTER', delay: 0.25, angleOffset: 0.2 },
      { enemyType: 'VANGUARD_DRIFTER', delay: 0.50, angleOffset: 0.4 },
      { enemyType: 'VANGUARD_DRIFTER', delay: 0.75, angleOffset: 0.6 },
    ],
  },
  HELIX_DUO_BETA: {
    id: 'HELIX_DUO_BETA',
    name: 'Helix Corkscrew Duo',
    pathFamily: 'CORKSCREW',
    duration: 7.0,
    ingressDuration: 2.5,
    slots: [
      { enemyType: 'HELIX_DIVER', delay: 0.0, angleOffset: 0 },
      { enemyType: 'HELIX_DIVER', delay: 0.4, angleOffset: Math.PI },
      { enemyType: 'VANGUARD_DRIFTER', delay: 0.8, angleOffset: Math.PI * 0.5 },
    ],
  },
  PULSE_TURRET_TRIO: {
    id: 'PULSE_TURRET_TRIO',
    name: 'Pulse Defence Node',
    pathFamily: 'ORBIT_AND_BREAK',
    duration: 8.0,
    ingressDuration: 2.8,
    slots: [
      { enemyType: 'PULSE_SHOOTER', delay: 0.0, angleOffset: 0 },
      { enemyType: 'PULSE_SHOOTER', delay: 0.3, angleOffset: (Math.PI * 2) / 3 },
      { enemyType: 'PULSE_SHOOTER', delay: 0.6, angleOffset: (Math.PI * 4) / 3 },
    ],
  },
  AEGIS_SHIELD_SQUAD: {
    id: 'AEGIS_SHIELD_SQUAD',
    name: 'Aegis Escort Mesh',
    pathFamily: 'CONVERGING_ARCS',
    duration: 9.0,
    ingressDuration: 3.0,
    slots: [
      { enemyType: 'AEGIS_CARRIER', delay: 0.0, angleOffset: 0 },
      { enemyType: 'VANGUARD_DRIFTER', delay: 0.3, angleOffset: 0.3 },
      { enemyType: 'HELIX_DIVER', delay: 0.6, angleOffset: -0.3 },
    ],
  },
  HUNTER_HUNTER_PAIR: {
    id: 'HUNTER_HUNTER_PAIR',
    name: 'Vector Hunter Strike',
    pathFamily: 'MIRRORED_LOOP',
    duration: 6.5,
    ingressDuration: 2.0,
    slots: [
      { enemyType: 'VECTOR_HUNTER', delay: 0.0, angleOffset: 0 },
      { enemyType: 'VECTOR_HUNTER', delay: 0.4, angleOffset: Math.PI },
    ],
  },
  VOID_MINEFIELD: {
    id: 'VOID_MINEFIELD',
    name: 'Void Mine Barrier',
    pathFamily: 'FIGURE_EIGHT',
    duration: 10.0,
    ingressDuration: 3.5,
    slots: [
      { enemyType: 'VOID_MINE', delay: 0.0, angleOffset: 0 },
      { enemyType: 'VOID_MINE', delay: 0.3, angleOffset: Math.PI * 0.5 },
      { enemyType: 'VOID_MINE', delay: 0.6, angleOffset: Math.PI },
      { enemyType: 'VOID_MINE', delay: 0.9, angleOffset: Math.PI * 1.5 },
    ],
  },
};
