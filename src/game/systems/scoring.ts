import { GAME_CONFIG } from '../config';
import { EnemyEntity, GameState } from '../state';

export function updateScoringSystem(state: GameState, dt: number): void {
  const sa = state.scoreAccount;

  // Update Chain Multiplier Timer
  if (sa.chainTimer > 0) {
    sa.chainTimer -= dt;
    if (sa.chainTimer <= 0) {
      sa.chainMultiplier = 1; // Chain expired
    }
  }

  // Synchronize player score display
  state.player.score = sa.totalScore;
  state.player.multiplier = sa.chainMultiplier;
  state.player.multiplierTimer = sa.chainTimer;
}

export function processKillScoring(state: GameState, enemy: EnemyEntity): void {
  const sa = state.scoreAccount;

  // 1. Base Kill Points
  const basePts = enemy.points;
  sa.baseKills += basePts;

  // 2. Chain Multiplier Update (1.0s window, max 10x)
  sa.chainTimer = GAME_CONFIG.CHAIN_MULTIPLIER_WINDOW; // 1.0s
  if (sa.chainMultiplier < GAME_CONFIG.CHAIN_MULTIPLIER_MAX) {
    sa.chainMultiplier++;
  }
  const multBonus = basePts * (sa.chainMultiplier - 1);
  sa.multiplierBonuses += multBonus;

  // 3. Centre Kill Bonus (+50% for radius < 80px)
  let centerBonus = 0;
  if (enemy.r < GAME_CONFIG.CORE_BONUS_ZONE_RADIUS) {
    centerBonus = Math.floor(basePts * GAME_CONFIG.CENTRE_KILL_BONUS_PERCENT);
    sa.centreKills += centerBonus;
  }

  // 4. Formation Sweep Tracking
  if (enemy.formationId) {
    const key = Array.from(state.activeFormations.keys()).find(k => k.startsWith(enemy.formationId!));
    if (key) {
      const tracker = state.activeFormations.get(key);
      if (tracker) {
        tracker.destroyedShips++;
        if (tracker.destroyedShips >= tracker.totalShips && !tracker.ingressCompleted && !sa.bombsUsedInWave) {
          // Formation Sweep Awarded!
          const sweepBonus = 1000;
          sa.formationSweeps += sweepBonus;
          sa.totalScore += sweepBonus;
        }
      }
    }
  }

  // Total Score Accumulation
  const killTotal = basePts + multBonus + centerBonus;
  sa.totalScore += killTotal;
}

export function evaluatePerfectWave(state: GameState): boolean {
  const sa = state.scoreAccount;

  const isPerfect =
    !sa.damageTakenInWave &&
    !sa.bombsUsedInWave &&
    sa.escapedEnemiesInWave === 0;

  if (isPerfect) {
    sa.perfectWaves += GAME_CONFIG.PERFECT_WAVE_BONUS; // +2500 pts
    sa.totalScore += GAME_CONFIG.PERFECT_WAVE_BONUS;
    return true;
  }

  return false;
}
