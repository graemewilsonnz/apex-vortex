import { GAME_CONFIG } from '../config';
import { polarToCartesian } from '../core/geometry';
import { GameState } from '../state';
import { InputState } from './input';
import { audioEngine } from '../audio/AudioEngine';

export function updateLifecycleSystem(state: GameState, input: InputState, dt: number): void {
  // Nova Bomb (Panic Bomb) Detonation
  if (input.bombRequested && state.player.bombs > 0 && state.phase === 'PLAYING') {
    state.player.bombs--;
    state.scoreAccount.bombsUsedInWave = true;
    audioEngine.playNovaBomb();

    // 1. Erase 100% active hostile bullets
    state.hostileBullets = [];

    // 2. Deal 500 damage to all active enemies
    for (let i = state.enemies.length - 1; i >= 0; i--) {
      const enemy = state.enemies[i];
      if (!enemy) continue;

      enemy.hp -= 500;
      if (enemy.hp <= 0) {
        state.scoreAccount.baseKills += enemy.points;
        state.enemies.splice(i, 1);
      }
    }

    // 3. Boss Bomb Cap: 10% health damage cap to boss
    if (state.boss) {
      const boss = state.boss;
      const bombDmg = Math.floor(boss.maxHp * 0.1);
      boss.hp -= bombDmg;
      boss.isBeamActive = false; // Cancel active boss beam
      boss.beamTimer = 0;
    }
  }

  // Pickup Magnetization Logic (0.7s delay rule)
  const now = performance.now() / 1000;
  const playerPos = polarToCartesian(state.player.r, state.player.angle, GAME_CONFIG.CENTER);

  for (const item of state.powerups) {
    if (now - item.spawnTime >= GAME_CONFIG.MAGNETIZATION_DELAY) {
      item.magnetized = true;
    }

    if (item.magnetized) {
      // Pull toward player ring position
      const dx = playerPos.x - item.pos.x;
      const dy = playerPos.y - item.pos.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0) {
        const magnetSpeed = 350;
        item.pos.x += (dx / dist) * magnetSpeed * dt;
        item.pos.y += (dy / dist) * magnetSpeed * dt;
      }
    }
  }

  // Update Particles
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    if (!pt) continue;

    pt.pos.x += pt.velocity.x * dt;
    pt.pos.y += pt.velocity.y * dt;
    pt.life -= dt;
    pt.alpha = Math.max(0, pt.life / pt.maxLife);

    if (pt.life <= 0) {
      state.particles.splice(i, 1);
    }
  }
}
