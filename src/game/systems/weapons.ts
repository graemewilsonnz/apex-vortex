import { GAME_CONFIG } from '../config';
import { polarToCartesian, Vector2D } from '../core/geometry';
import { BulletEntity, GameState } from '../state';
import { InputState } from './input';
import { audioEngine } from '../audio/AudioEngine';

export function updateWeaponsSystem(state: GameState, input: InputState, dt: number): void {
  const p = state.player;
  const now = performance.now() / 1000;

  // Primary Firing Logic
  if (input.fire) {
    const fireInterval = 1 / (
      p.weaponLevel === 3
        ? GAME_CONFIG.WEAPON_LEVEL3_FIRE_RATE
        : p.weaponLevel === 2
        ? GAME_CONFIG.WEAPON_LEVEL2_FIRE_RATE
        : GAME_CONFIG.WEAPON_LEVEL1_FIRE_RATE
    );

    if (now - p.lastShotTime >= fireInterval) {
      p.lastShotTime = now;
      spawnPlayerBullets(state);
    }
  }

  // Update Active Player Bullets
  for (let i = state.playerBullets.length - 1; i >= 0; i--) {
    const b = state.playerBullets[i];
    if (!b) continue;

    b.prevPos = { x: b.pos.x, y: b.pos.y };
    b.pos.x += b.velocity.x * dt;
    b.pos.y += b.velocity.y * dt;
    b.lifeTime += dt;

    // Despawn if near central singularity or off-screen
    const distToCenter = Math.hypot(b.pos.x - GAME_CONFIG.CENTER.x, b.pos.y - GAME_CONFIG.CENTER.y);
    if (distToCenter <= GAME_CONFIG.SINGULARITY_RADIUS || b.lifeTime > 2.5) {
      state.playerBullets.splice(i, 1);
    }
  }
}

function spawnPlayerBullets(state: GameState): void {
  const p = state.player;
  const shipPos = polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER);

  // Inward vector toward center
  const inwardAngle = p.angle + Math.PI;

  const speed = p.weaponLevel === 3
    ? GAME_CONFIG.WEAPON_LEVEL3_SPEED
    : p.weaponLevel === 2
    ? GAME_CONFIG.WEAPON_LEVEL2_SPEED
    : GAME_CONFIG.WEAPON_LEVEL1_SPEED;

  const pierce = p.weaponLevel === 3 ? GAME_CONFIG.WEAPON_LEVEL3_PIERCE_COUNT : 0;

  if (p.weaponLevel === 1) {
    // Single inward bolt
    const vel: Vector2D = {
      x: speed * Math.cos(inwardAngle),
      y: speed * Math.sin(inwardAngle),
    };
    state.playerBullets.push(createBullet(shipPos, vel, false, pierce, '#ffffff'));
    state.player.shotsFired++;
  } else {
    // Dual parallel bolts offset by slight circumferential angle
    const offset = 0.08; // radians

    const pos1 = polarToCartesian(p.r, p.angle - offset, GAME_CONFIG.CENTER);
    const pos2 = polarToCartesian(p.r, p.angle + offset, GAME_CONFIG.CENTER);

    const vel1: Vector2D = {
      x: speed * Math.cos(p.angle - offset + Math.PI),
      y: speed * Math.sin(p.angle - offset + Math.PI),
    };
    const vel2: Vector2D = {
      x: speed * Math.cos(p.angle + offset + Math.PI),
      y: speed * Math.sin(p.angle + offset + Math.PI),
    };

    const color = p.weaponLevel === 3 ? GAME_CONFIG.COLORS.POWERUP_TWIN : GAME_CONFIG.COLORS.PLAYER_CYAN;

    state.playerBullets.push(createBullet(pos1, vel1, false, pierce, color));
    state.playerBullets.push(createBullet(pos2, vel2, false, pierce, color));
    state.player.shotsFired += 2;
  }

  audioEngine.playPlayerFire();
}

function createBullet(pos: Vector2D, velocity: Vector2D, isHostile: boolean, pierceCount: number, color: string): BulletEntity {
  return {
    id: 'b_' + Math.random().toString(36).substring(2, 9),
    isHostile,
    pos: { x: pos.x, y: pos.y },
    prevPos: { x: pos.x, y: pos.y },
    velocity,
    radius: 4,
    damage: 1,
    pierceRemaining: pierceCount,
    lifeTime: 0,
    color,
  };
}
