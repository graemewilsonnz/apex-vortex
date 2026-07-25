import { GameState } from '../state';

export function resetWaveScoreAccount(state: GameState): void {
  const sa = state.scoreAccount;
  sa.damageTakenInWave = false;
  sa.bombsUsedInWave = false;
  sa.escapedEnemiesInWave = 0;
}
