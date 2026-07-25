import { BONUS_STAGES, BonusStageSpec } from '../content/bonusStages';
import { GameState } from '../state';

export function checkAndTriggerBonusStage(state: GameState): boolean {
  const stageSpec = Object.values(BONUS_STAGES).find(b => b.afterWave === state.wave);
  if (stageSpec) {
    state.phase = 'BONUS_STAGE';
    state.transitionTimer = stageSpec.durationSeconds;
    spawnBonusTargets(state, stageSpec);
    return true;
  }
  return false;
}

function spawnBonusTargets(state: GameState, spec: BonusStageSpec): void {
  state.enemies = [];
  for (let i = 0; i < spec.targetCount; i++) {
    const angle = (Math.PI * 2 * i) / spec.targetCount;
    const r = 120 + (i % 3) * 70;
    state.enemies.push({
      id: `bonus_target_${i}`,
      type: 'VANGUARD_DRIFTER',
      pos: { x: 500 + r * Math.cos(angle), y: 500 + r * Math.sin(angle) },
      prevPos: { x: 500 + r * Math.cos(angle), y: 500 + r * Math.sin(angle) },
      r,
      theta: angle,
      radius: 12,
      hp: 1,
      maxHp: 1,
      points: spec.bonusPointsPerHit,
      pathIndex: 0,
      pathProgress: 0,
      ingressComplete: true,
      attackTimer: 0,
      telegraphTimer: 0,
      isTelegraphing: false,
      velocity: { x: 0, y: 0 },
      customData: {},
    });
  }
}
