import { EnemyType } from '../state';

export interface EnemySpec {
  type: EnemyType;
  name: string;
  maxHp: number;
  radius: number;
  points: number;
  baseSpeed: number;
  canFire: boolean;
  fireRate: number; // Seconds between shots
  telegraphTime: number; // Seconds
  color: string;
}

export const ENEMY_SPECS: Record<EnemyType, EnemySpec> = {
  VANGUARD_DRIFTER: {
    type: 'VANGUARD_DRIFTER',
    name: 'Vanguard Drifter',
    maxHp: 1,
    radius: 12,
    points: 100,
    baseSpeed: 220,
    canFire: true,
    fireRate: 2.2,
    telegraphTime: 0.3,
    color: '#00f0ff',
  },
  HELIX_DIVER: {
    type: 'HELIX_DIVER',
    name: 'Helix Diver',
    maxHp: 2,
    radius: 14,
    points: 200,
    baseSpeed: 260,
    canFire: true,
    fireRate: 1.8,
    telegraphTime: 0.4,
    color: '#ff6600',
  },
  PULSE_SHOOTER: {
    type: 'PULSE_SHOOTER',
    name: 'Pulse Shooter',
    maxHp: 3,
    radius: 16,
    points: 350,
    baseSpeed: 180,
    canFire: true,
    fireRate: 1.5,
    telegraphTime: 0.6, // 0.6s beam telegraph rule
    color: '#ff00cd',
  },
  VOID_MINE: {
    type: 'VOID_MINE',
    name: 'Void Mine',
    maxHp: 1,
    radius: 15,
    points: 50,
    baseSpeed: 100,
    canFire: false,
    fireRate: 0,
    telegraphTime: 0,
    color: '#ff2a55',
  },
  VECTOR_HUNTER: {
    type: 'VECTOR_HUNTER',
    name: 'Vector Hunter',
    maxHp: 2,
    radius: 14,
    points: 300,
    baseSpeed: 380, // High-speed lunge
    canFire: false,
    fireRate: 0,
    telegraphTime: 0.5,
    color: '#ff2a55',
  },
  AEGIS_CARRIER: {
    type: 'AEGIS_CARRIER',
    name: 'Aegis Carrier',
    maxHp: 6,
    radius: 22,
    points: 500,
    baseSpeed: 120,
    canFire: false,
    fireRate: 0,
    telegraphTime: 0,
    color: '#ffb700',
  },
  RELAY_SATELLITE: {
    type: 'RELAY_SATELLITE',
    name: 'Relay Escort',
    maxHp: 2,
    radius: 13,
    points: 150,
    baseSpeed: 200,
    canFire: false,
    fireRate: 0,
    telegraphTime: 0,
    color: '#00ff88',
  },
};
