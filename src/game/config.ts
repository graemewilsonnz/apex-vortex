export const GAME_CONFIG = {
  // Arena Geometry
  CANVAS_VIRTUAL_WIDTH: 1000,
  CANVAS_VIRTUAL_HEIGHT: 1000,
  CENTER: { x: 500, y: 500 },
  PERIMETER_RING_RADIUS: 380, // Radius of outer player ring
  SINGULARITY_RADIUS: 45,     // Core singularity radius
  CORE_BONUS_ZONE_RADIUS: 80, // Centre Kill bonus zone (< 80px)

  // Timing & Pacing
  FIXED_DT: 1 / 60,
  WAVE_CLEAR_HOLD_TIME: 0.5,    // 0.5s clear hold
  MAX_ARENA_VACUUM_TIME: 1.2,   // Max wave dead air: strictly <= 1.2s
  MAGNETIZATION_DELAY: 0.7,     // Pickups magnetize after 0.7s

  // Player Specs
  PLAYER_ANGULAR_SPEED: Math.PI * 1.35, // Radians per sec
  PLAYER_HIT_RADIUS: 14,
  PLAYER_MAX_LIVES: 3,
  PLAYER_START_LIVES: 3,
  PLAYER_START_BOMBS: 2,
  PLAYER_MAX_BOMBS: 3,
  PHASE_DASH_DURATION_FRAMES: 12, // 12 frames invulnerability
  PHASE_DASH_COOLDOWN: 1.5,      // 1.5 seconds cooldown
  PHASE_DASH_DISTANCE: Math.PI * 0.45, // Arc distance covered by dash

  // Primary Weapon Specs
  WEAPON_LEVEL1_FIRE_RATE: 15,   // Shots per sec
  WEAPON_LEVEL1_SPEED: 650,       // Inward units per sec
  WEAPON_LEVEL2_FIRE_RATE: 16,
  WEAPON_LEVEL2_SPEED: 700,
  WEAPON_LEVEL3_FIRE_RATE: 18,
  WEAPON_LEVEL3_SPEED: 750,
  WEAPON_LEVEL3_PIERCE_COUNT: 2,  // Pierces up to 2 targets
  WEAPON_LEVEL3_DURATION: 12,    // 12 seconds duration

  // Scoring Rules
  CHAIN_MULTIPLIER_WINDOW: 1.0,  // 1.0s window to extend chain
  CHAIN_MULTIPLIER_MAX: 10,
  CENTRE_KILL_BONUS_PERCENT: 0.5, // +50% points
  PERFECT_WAVE_BONUS: 2500,
  SECTOR_CLEAR_BONUS: 1500,

  // Colors Palette
  COLORS: {
    BG_OBSIDIAN: '#030508',
    PLAYER_CYAN: '#00f0ff',
    PLAYER_BULLET: '#ffffff',
    HOSTILE_RED: '#ff2a55',
    HOSTILE_ORANGE: '#ff6600',
    HOSTILE_PINK: '#ff00cd',
    SOLAR_GOLD: '#ffb700',
    WEAKPOINT_GOLD: '#ffb700',
    DEBRIS_GRAPHITE: '#1a2332',
    DEBRIS_HIGHLIGHT: '#ffffff',
    POWERUP_TWIN: '#00ff88',
    POWERUP_SHIELD: '#00f0ff',
    POWERUP_BOMB: '#ff00cd',
    GRID_CYAN: 'rgba(0, 240, 255, 0.12)',
    BEAM_WARN: 'rgba(0, 240, 255, 0.35)',
  }
} as const;
