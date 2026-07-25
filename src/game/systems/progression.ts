import { GAME_CONFIG } from '../config';
import { GameState } from '../state';
import { resetWaveScoreAccount } from './scoreAccount';
import { evaluatePerfectWave } from './scoring';
import { spawnWaveContent } from './spawning';

export function updateProgressionSystem(state: GameState, dt: number): void {
  // Wave Transition Countdown
  if (state.isTransitioning) {
    state.transitionTimer -= dt;
    if (state.transitionTimer <= 0) {
      state.isTransitioning = false;
      advanceToNextWave(state);
    }
    return;
  }

  // Active Wave Resolution Check
  if (state.phase === 'PLAYING' && state.enemies.length === 0 && (!state.boss || state.boss.hp <= 0)) {
    initiateWaveClear(state);
  }
}

function initiateWaveClear(state: GameState): void {
  state.isTransitioning = true;
  // Non-negotiable pacing: capped at 1.2 seconds max
  state.transitionTimer = GAME_CONFIG.MAX_ARENA_VACUUM_TIME; // 1.2s

  evaluatePerfectWave(state);

  const isSectorClearWave = state.wave === 6 || state.wave === 12;
  if (isSectorClearWave) {
    state.transitionMessage = `SECTOR ${state.sector} CLEAR! BONUS +1,500 PTS`;
    applySectorRecovery(state);
  } else {
    state.transitionMessage = `WAVE ${state.wave} CLEARED`;
  }
}

function applySectorRecovery(state: GameState): void {
  // Sector Clear Award
  state.scoreAccount.totalScore += GAME_CONFIG.SECTOR_CLEAR_BONUS;

  // Life Repair: Restore +1 life ONLY if below max (3 lives max)
  if (state.player.lives < GAME_CONFIG.PLAYER_MAX_LIVES) {
    state.player.lives++;
  }
}

function advanceToNextWave(state: GameState): void {
  resetWaveScoreAccount(state);

  if (state.wave === 6) {
    state.sector = 2;
  } else if (state.wave === 12) {
    state.sector = 3;
  }

  state.wave++;

  if (state.wave > 18) {
    state.isOverdrive = true;
    state.overdriveCircuit = Math.floor((state.wave - 19) / 6);
  }

  spawnWaveContent(state);
}
