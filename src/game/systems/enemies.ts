import { GAME_CONFIG } from '../config';
import { cartesianToPolar, polarToCartesian, Vector2D } from '../core/geometry';
import { BulletEntity, EnemyEntity, GameState } from '../state';
import { ENEMY_SPECS } from '../content/enemies';
import { audioEngine } from '../audio/AudioEngine';

export function updateEnemiesSystem(state: GameState, dt: number): void {
  // Update Aegis Carrier Tethers
  const carrierMap = new Map<string, Vector2D>();
  for (const enemy of state.enemies) {
    if (enemy.type === 'AEGIS_CARRIER') {
      carrierMap.set(enemy.id, enemy.pos);
    }
  }

  // Assign/clear shield tethers for nearby non-carrier ships
  for (const enemy of state.enemies) {
    if (enemy.type !== 'AEGIS_CARRIER') {
      let closestCarrierId: string | undefined = undefined;
      let minDist = 140; // Tether max range

      for (const [cId, cPos] of carrierMap.entries()) {
        const d = Math.hypot(enemy.pos.x - cPos.x, enemy.pos.y - cPos.y);
        if (d < minDist) {
          minDist = d;
          closestCarrierId = cId;
        }
      }
      enemy.shieldedByCarrierId = closestCarrierId;
    }
  }

  // Update Individual Enemy Ships
  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const enemy = state.enemies[i];
    if (!enemy || enemy.pathProgress < 0) continue;

    enemy.prevPos = { x: enemy.pos.x, y: enemy.pos.y };

    // Firing Logic (Wave 2+ Hostile Aimed & Tangential Firing Rule)
    if (state.wave >= 2 && ENEMY_SPECS[enemy.type].canFire) {
      enemy.attackTimer += dt;
      const fireRate = ENEMY_SPECS[enemy.type].fireRate;

      if (enemy.type === 'PULSE_SHOOTER') {
        // Beam telegraph warning
        if (enemy.attackTimer >= fireRate - ENEMY_SPECS[enemy.type].telegraphTime && !enemy.isTelegraphing) {
          enemy.isTelegraphing = true;
          audioEngine.setDucking(true);
        }

        if (enemy.attackTimer >= fireRate) {
          enemy.attackTimer = 0;
          enemy.isTelegraphing = false;
          audioEngine.setDucking(false);
          fireHostileLinearBurst(state, enemy);
        }
      } else if (enemy.attackTimer >= fireRate) {
        enemy.attackTimer = 0;
        if (enemy.type === 'VANGUARD_DRIFTER') {
          fireHostileAimedShot(state, enemy);
        } else if (enemy.type === 'HELIX_DIVER') {
          fireHostileTangentialShot(state, enemy);
        }
      }
    }

    // Vector Hunter High-Speed Lunge Logic
    if (enemy.type === 'VECTOR_HUNTER') {
      const polar = cartesianToPolar(enemy.pos, GAME_CONFIG.CENTER);
      if (polar.r >= GAME_CONFIG.PERIMETER_RING_RADIUS - 15) {
        // Target line lock & outward lunge
        const lungeSpeed = ENEMY_SPECS.VECTOR_HUNTER.baseSpeed;
        enemy.pos.x += Math.cos(polar.theta) * lungeSpeed * dt;
        enemy.pos.y += Math.sin(polar.theta) * lungeSpeed * dt;
      }
    }
  }

  // Update Hostile Projectiles
  for (let i = state.hostileBullets.length - 1; i >= 0; i--) {
    const b = state.hostileBullets[i];
    if (!b) continue;

    b.prevPos = { x: b.pos.x, y: b.pos.y };
    b.pos.x += b.velocity.x * dt;
    b.pos.y += b.velocity.y * dt;
    b.lifeTime += dt;

    // Despawn if out of arena boundary
    const distToCenter = Math.hypot(b.pos.x - GAME_CONFIG.CENTER.x, b.pos.y - GAME_CONFIG.CENTER.y);
    if (distToCenter > GAME_CONFIG.PERIMETER_RING_RADIUS + 60 || b.lifeTime > 4.0) {
      state.hostileBullets.splice(i, 1);
    }
  }
}

function fireHostileAimedShot(state: GameState, enemy: EnemyEntity): void {
  const p = state.player;
  const playerPos = polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER);

  const dx = playerPos.x - enemy.pos.x;
  const dy = playerPos.y - enemy.pos.y;
  const dist = Math.hypot(dx, dy);

  if (dist === 0) return;

  const speed = 280;
  const vel: Vector2D = {
    x: (dx / dist) * speed,
    y: (dy / dist) * speed,
  };

  state.hostileBullets.push(createHostileBullet(enemy.pos, vel, GAME_CONFIG.COLORS.HOSTILE_RED));
  audioEngine.playHostileFire();
}

function fireHostileTangentialShot(state: GameState, enemy: EnemyEntity): void {
  const polar = cartesianToPolar(enemy.pos, GAME_CONFIG.CENTER);
  // Tangential 90 degree offset shot
  const tangAngle = polar.theta + Math.PI / 2;

  const speed = 250;
  const vel: Vector2D = {
    x: Math.cos(tangAngle) * speed,
    y: Math.sin(tangAngle) * speed,
  };

  state.hostileBullets.push(createHostileBullet(enemy.pos, vel, GAME_CONFIG.COLORS.HOSTILE_ORANGE));
  audioEngine.playHostileFire();
}

function fireHostileLinearBurst(state: GameState, enemy: EnemyEntity): void {
  const p = state.player;
  const playerPos = polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER);

  const dx = playerPos.x - enemy.pos.x;
  const dy = playerPos.y - enemy.pos.y;
  const dist = Math.hypot(dx, dy);

  if (dist === 0) return;

  const speed = 340; // High-speed linear burst
  const vel: Vector2D = {
    x: (dx / dist) * speed,
    y: (dy / dist) * speed,
  };

  state.hostileBullets.push(createHostileBullet(enemy.pos, vel, GAME_CONFIG.COLORS.HOSTILE_PINK));
  audioEngine.playHostileFire();
}

function createHostileBullet(pos: Vector2D, velocity: Vector2D, color: string): BulletEntity {
  return {
    id: 'hb_' + Math.random().toString(36).substring(2, 9),
    isHostile: true,
    pos: { x: pos.x, y: pos.y },
    prevPos: { x: pos.x, y: pos.y },
    velocity,
    radius: 5,
    damage: 1,
    pierceRemaining: 0,
    lifeTime: 0,
    color,
  };
}
