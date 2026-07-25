import { Vector2D } from './core/geometry';
import { Mulberry32PRNG } from './core/rng';

export type GamePhase =
  | 'TITLE'
  | 'PLAYING'
  | 'WAVE_CLEAR'
  | 'SECTOR_CLEAR'
  | 'BONUS_STAGE'
  | 'BOSS_INTRO'
  | 'GAME_OVER'
  | 'VICTORY';

export type EnemyType =
  | 'VANGUARD_DRIFTER'
  | 'HELIX_DIVER'
  | 'PULSE_SHOOTER'
  | 'VOID_MINE'
  | 'VECTOR_HUNTER'
  | 'AEGIS_CARRIER'
  | 'RELAY_SATELLITE';

export type PowerupType = 'TWIN_SHOT' | 'SHIELD' | 'BOMB';

export interface PlayerState {
  angle: number; // Position on perimeter ring (radians)
  targetAngle: number;
  r: number; // Distance from center
  lives: number;
  bombs: number;
  score: number;
  multiplier: number;
  multiplierTimer: number;
  weaponLevel: 1 | 2 | 3;
  weaponLevelTimer: number;
  hasShield: boolean;
  isDashing: boolean;
  dashFramesLeft: number;
  dashCooldownTimer: number;
  invulnerableTimer: number;
  lastShotTime: number;
  shotsFired: number;
  shotsHit: number;
}

export interface EnemyEntity {
  id: string;
  type: EnemyType;
  pos: Vector2D;
  prevPos: Vector2D;
  r: number;
  theta: number;
  radius: number;
  hp: number;
  maxHp: number;
  points: number;
  formationId?: string;
  pathIndex: number;
  pathProgress: number;
  ingressComplete: boolean;
  shieldedByCarrierId?: string;
  attackTimer: number;
  telegraphTimer: number;
  isTelegraphing: boolean;
  velocity: Vector2D;
  customData: Record<string, number | boolean | string>;
}

export interface BulletEntity {
  id: string;
  isHostile: boolean;
  pos: Vector2D;
  prevPos: Vector2D;
  velocity: Vector2D;
  radius: number;
  damage: number;
  pierceRemaining: number;
  lifeTime: number;
  color: string;
}

export interface PowerupEntity {
  id: string;
  type: PowerupType;
  pos: Vector2D;
  prevPos: Vector2D;
  velocity: Vector2D;
  radius: number;
  spawnTime: number;
  magnetized: boolean;
  isUpgraded: boolean;
}

export interface HazardEntity {
  id: string;
  pos: Vector2D;
  prevPos: Vector2D;
  velocity: Vector2D;
  radius: number;
  rotation: number;
  rotationSpeed: number;
}

export interface BossPhaseSpec {
  phaseIndex: number;
  name: string;
  maxHp: number;
  shieldLayers: number;
  apertureWidth: number; // Angle width of safe openings in radians
  shieldRotationSpeed: number;
  beamCount: number;
  beamTelegraphTime: number;
  beamDuration: number;
}

export interface BossEntity {
  id: string;
  name: string;
  phase: number;
  maxPhases: number;
  hp: number;
  maxHp: number;
  pos: Vector2D;
  radius: number;
  shieldAngle: number;
  shieldRotationSpeed: number;
  phaseSpecs: BossPhaseSpec[];
  isBeamActive: boolean;
  beamTimer: number;
  beamTelegraphTimer: number;
  activeBeamAngles: number[];
  invulnerable: boolean;
}

export interface ParticleEntity {
  id: string;
  pos: Vector2D;
  velocity: Vector2D;
  radius: number;
  color: string;
  life: number;
  maxLife: number;
  alpha: number;
}

export interface ScoreAccount {
  baseKills: number;
  multiplierBonuses: number;
  centreKills: number;
  formationSweeps: number;
  perfectWaves: number;
  bossPhaseAwards: number;
  totalScore: number;
  chainMultiplier: number;
  chainTimer: number;
  totalShotsFired: number;
  totalShotsHit: number;
  damageTakenInWave: boolean;
  bombsUsedInWave: boolean;
  escapedEnemiesInWave: number;
}

export interface WaveDefinition {
  waveIndex: number; // 1 to 18
  sectorIndex: 1 | 2 | 3;
  name: string;
  formationIds: string[];
  hasRelayPod: boolean;
  hasDebris: boolean;
}

export interface GameState {
  phase: GamePhase;
  sector: 1 | 2 | 3;
  wave: number; // 1 to 18
  overdriveCircuit: number;
  isOverdrive: boolean;

  prng: Mulberry32PRNG;

  player: PlayerState;
  enemies: EnemyEntity[];
  playerBullets: BulletEntity[];
  hostileBullets: BulletEntity[];
  powerups: PowerupEntity[];
  hazards: HazardEntity[];
  boss: BossEntity | null;
  particles: ParticleEntity[];

  scoreAccount: ScoreAccount;

  // Wave Lifecycle Timers
  waveTimer: number;
  transitionTimer: number;
  isTransitioning: boolean;
  transitionMessage: string;

  // Trackers
  activeFormations: Map<string, { totalShips: number; destroyedShips: number; ingressCompleted: boolean }>;
}

/**
 * Creates a fresh, clean GameState instance with default initial values.
 */
export function createInitialGameState(seed: number = Date.now()): GameState {
  const prng = new Mulberry32PRNG(seed);
  return {
    phase: 'TITLE',
    sector: 1,
    wave: 1,
    overdriveCircuit: 0,
    isOverdrive: false,
    prng,
    player: {
      angle: -Math.PI / 2, // Start at top (12 o'clock)
      targetAngle: -Math.PI / 2,
      r: 380,
      lives: 3,
      bombs: 2,
      score: 0,
      multiplier: 1,
      multiplierTimer: 0,
      weaponLevel: 1,
      weaponLevelTimer: 0,
      hasShield: false,
      isDashing: false,
      dashFramesLeft: 0,
      dashCooldownTimer: 0,
      invulnerableTimer: 0,
      lastShotTime: 0,
      shotsFired: 0,
      shotsHit: 0,
    },
    enemies: [],
    playerBullets: [],
    hostileBullets: [],
    powerups: [],
    hazards: [],
    boss: null,
    particles: [],
    scoreAccount: {
      baseKills: 0,
      multiplierBonuses: 0,
      centreKills: 0,
      formationSweeps: 0,
      perfectWaves: 0,
      bossPhaseAwards: 0,
      totalScore: 0,
      chainMultiplier: 1,
      chainTimer: 0,
      totalShotsFired: 0,
      totalShotsHit: 0,
      damageTakenInWave: false,
      bombsUsedInWave: false,
      escapedEnemiesInWave: 0,
    },
    waveTimer: 0,
    transitionTimer: 0,
    isTransitioning: false,
    transitionMessage: '',
    activeFormations: new Map(),
  };
}
