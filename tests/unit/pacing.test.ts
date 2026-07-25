import { describe, expect, it } from 'vitest';
import { GAME_CONFIG } from '../../src/game/config';
import { createInitialGameState } from '../../src/game/state';

describe('Pacing & Directives Verification', () => {
  it('Enforces non-negotiable wave transition limit (<= 1.2s dead air)', () => {
    expect(GAME_CONFIG.MAX_ARENA_VACUUM_TIME).toBeLessThanOrEqual(1.2);
  });

  it('Player perimeter ring radius is fixed at 380px', () => {
    const state = createInitialGameState();
    expect(state.player.r).toBe(380);
    expect(GAME_CONFIG.PERIMETER_RING_RADIUS).toBe(380);
  });

  it('Chain multiplier max is 10x with 1.0s window', () => {
    expect(GAME_CONFIG.CHAIN_MULTIPLIER_MAX).toBe(10);
    expect(GAME_CONFIG.CHAIN_MULTIPLIER_WINDOW).toBe(1.0);
  });
});
