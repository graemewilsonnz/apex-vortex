import { GAME_CONFIG } from '../config';
import { BOSS_SPECS } from '../content/boss';
import { ENEMY_SPECS } from '../content/enemies';
import { getFormationLayout } from '../content/formations';
import { AUTHORED_WAVES, SECTOR_DEFINITIONS } from '../content/sectors';
import { polarToCartesian } from '../core/geometry';
import { BossEntity, BossPhaseSpec, EnemyEntity, GameState, HazardEntity, PowerupEntity } from '../state';
import { generateOverdriveWave } from '../content/overdrive';

export function spawnWaveContent(state: GameState): void {
  // Clear lingering entities from previous wave
  state.enemies = [];
  state.playerBullets = [];
  state.hostileBullets = [];
  state.hazards = [];
  state.activeFormations.clear();

  let waveDef = AUTHORED_WAVES.find(w => w.waveIndex === state.wave);
  if (!waveDef && state.isOverdrive) {
    waveDef = generateOverdriveWave(state.overdriveCircuit, (state.wave - 18) % 6);
  }

  if (!waveDef) return;

  const baseAngle = state.prng.nextAngle();

  // Spawn Formations
  for (let fIdx = 0; fIdx < waveDef.formationIds.length; fIdx++) {
    const fId = waveDef.formationIds[fIdx];
    if (!fId) continue;
    const layout = getFormationLayout(fId);

    const formationKey = `${fId}_${fIdx}_${state.wave}`;
    state.activeFormations.set(formationKey, {
      totalShips: layout.slots.length,
      destroyedShips: 0,
      ingressCompleted: false,
    });

    const angleSpread = (Math.PI * 2 * fIdx) / waveDef.formationIds.length;

    for (let sIdx = 0; sIdx < layout.slots.length; sIdx++) {
      const slot = layout.slots[sIdx];
      if (!slot) continue;
      const spec = ENEMY_SPECS[slot.enemyType];
      const startAngle = baseAngle + angleSpread + slot.angleOffset;
      const startPos = polarToCartesian(GAME_CONFIG.SINGULARITY_RADIUS + 20, startAngle, GAME_CONFIG.CENTER);

      const enemy: EnemyEntity = {
        id: `e_${state.wave}_${fIdx}_${sIdx}`,
        type: slot.enemyType,
        pos: startPos,
        prevPos: startPos,
        r: GAME_CONFIG.SINGULARITY_RADIUS + 20,
        theta: startAngle,
        radius: spec.radius,
        hp: spec.maxHp,
        maxHp: spec.maxHp,
        points: spec.points,
        formationId: fId,
        pathIndex: 0,
        pathProgress: -slot.delay / layout.duration, // Staggered spawn delay
        ingressComplete: false,
        attackTimer: 0,
        telegraphTimer: 0,
        isTelegraphing: false,
        velocity: { x: 0, y: 0 },
        customData: { angleOffset: slot.angleOffset, startAngle },
      };

      state.enemies.push(enemy);
    }
  }

  // Spawn Relay Carrier Pods (Waves 4, 10, 16)
  if (waveDef.hasRelayPod) {
    spawnRelayPodFormation(state, baseAngle);
  }

  // Spawn Indestructible Debris Passages (Wave 17 & Overdrive)
  if (waveDef.hasDebris) {
    spawnDebrisPassage(state);
  }

  // Check Boss Encounter (Waves 6, 12, 18)
  if (state.wave === 6 || state.wave === 12 || state.wave === 18) {
    const sectorDef = SECTOR_DEFINITIONS[state.sector];
    if (sectorDef && sectorDef.bossId) {
      state.boss = createBossInstance(sectorDef.bossId);
      state.phase = 'BOSS_INTRO';
    }
  }
}

function spawnRelayPodFormation(state: GameState, baseAngle: number): void {
  const escortCount = 2;
  for (let i = 0; i < escortCount; i++) {
    const angle = baseAngle + (i - 0.5) * 0.4;
    const pos = polarToCartesian(GAME_CONFIG.PERIMETER_RING_RADIUS * 0.5, angle, GAME_CONFIG.CENTER);
    const escort: EnemyEntity = {
      id: `relay_escort_${i}`,
      type: 'RELAY_SATELLITE',
      pos,
      prevPos: pos,
      r: GAME_CONFIG.PERIMETER_RING_RADIUS * 0.5,
      theta: angle,
      radius: ENEMY_SPECS.RELAY_SATELLITE.radius,
      hp: ENEMY_SPECS.RELAY_SATELLITE.maxHp,
      maxHp: ENEMY_SPECS.RELAY_SATELLITE.maxHp,
      points: ENEMY_SPECS.RELAY_SATELLITE.points,
      pathIndex: 0,
      pathProgress: 0,
      ingressComplete: false,
      attackTimer: 0,
      telegraphTimer: 0,
      isTelegraphing: false,
      velocity: { x: 0, y: 0 },
      customData: {},
    };
    state.enemies.push(escort);
  }

  // Central Node Carrying Visible Power-Up Icon
  const podPos = polarToCartesian(GAME_CONFIG.PERIMETER_RING_RADIUS * 0.5, baseAngle, GAME_CONFIG.CENTER);
  const pTypes: PowerupEntity['type'][] = ['TWIN_SHOT', 'SHIELD', 'BOMB'];
  const pType = state.prng.choice(pTypes);

  state.powerups.push({
    id: `pod_${Date.now()}`,
    type: pType,
    pos: podPos,
    prevPos: podPos,
    velocity: { x: 0, y: 0 },
    radius: 14,
    spawnTime: performance.now() / 1000,
    magnetized: false,
    isUpgraded: false,
  });
}

function spawnDebrisPassage(state: GameState): void {
  const debrisCount = 6;
  for (let i = 0; i < debrisCount; i++) {
    const angle = (Math.PI * 2 * i) / debrisCount + state.prng.nextFloat() * 0.2;
    const r = GAME_CONFIG.SINGULARITY_RADIUS + 40 + i * 40;
    const pos = polarToCartesian(r, angle, GAME_CONFIG.CENTER);
    const speed = 70 + i * 15;

    const hazard: HazardEntity = {
      id: `debris_${i}`,
      pos,
      prevPos: pos,
      velocity: {
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
      },
      radius: 18 + (i % 3) * 4,
      rotation: state.prng.nextAngle(),
      rotationSpeed: state.prng.nextFloat() * 2 - 1,
    };
    state.hazards.push(hazard);
  }
}

function createBossInstance(bossId: string): BossEntity {
  const spec = BOSS_SPECS[bossId] || BOSS_SPECS['NEXUS_LATTICE']!;
  const firstPhase: BossPhaseSpec = spec.phaseSpecs[0] || {
    phaseIndex: 1,
    name: 'Default Phase',
    maxHp: spec.maxHp,
    shieldLayers: 1,
    apertureWidth: Math.PI / 4,
    shieldRotationSpeed: 0.8,
    beamCount: 2,
    beamTelegraphTime: 1.0,
    beamDuration: 2.0,
  };

  return {
    id: spec.id,
    name: spec.name,
    phase: 1,
    maxPhases: spec.phaseSpecs.length,
    hp: firstPhase.maxHp,
    maxHp: firstPhase.maxHp,
    pos: { x: GAME_CONFIG.CENTER.x, y: GAME_CONFIG.CENTER.y },
    radius: spec.radius,
    shieldAngle: 0,
    shieldRotationSpeed: firstPhase.shieldRotationSpeed,
    phaseSpecs: spec.phaseSpecs,
    isBeamActive: false,
    beamTimer: 0,
    beamTelegraphTimer: 0,
    activeBeamAngles: [],
    invulnerable: false,
  };
}
