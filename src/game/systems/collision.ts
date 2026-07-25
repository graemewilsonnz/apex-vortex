import { GAME_CONFIG } from '../config';
import { angleDiff, cartesianToPolar, polarToCartesian, sweptCircleIntersect, Vector2D } from '../core/geometry';
import { GameState, PowerupEntity } from '../state';
import { audioEngine } from '../audio/AudioEngine';
import { processKillScoring } from './scoring';

export function updateCollisionSystem(state: GameState): void {
  const p = state.player;
  const playerPos = polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER);
  const playerInvulnerable = p.isDashing || p.invulnerableTimer > 0;

  // 1. Player Bullets vs Indestructible Debris
  for (let bIdx = state.playerBullets.length - 1; bIdx >= 0; bIdx--) {
    const bullet = state.playerBullets[bIdx];
    if (!bullet) continue;

    for (const hazard of state.hazards) {
      if (sweptCircleIntersect(bullet.prevPos, bullet.pos, bullet.radius, hazard.pos, hazard.radius)) {
        // Ricochet off indestructible debris!
        spawnRicochetParticles(state, bullet.pos);
        audioEngine.playShieldHit();
        state.playerBullets.splice(bIdx, 1);
        break;
      }
    }
  }

  // 2. Player Bullets vs Enemy Ships
  for (let bIdx = state.playerBullets.length - 1; bIdx >= 0; bIdx--) {
    const bullet = state.playerBullets[bIdx];
    if (!bullet) continue;

    for (let eIdx = state.enemies.length - 1; eIdx >= 0; eIdx--) {
      const enemy = state.enemies[eIdx];
      if (!enemy || enemy.pathProgress < 0) continue;

      if (sweptCircleIntersect(bullet.prevPos, bullet.pos, bullet.radius, enemy.pos, enemy.radius)) {
        state.player.shotsHit++;

        // Aegis Carrier Invulnerability Tether Rule
        if (enemy.shieldedByCarrierId) {
          spawnShieldSparkParticles(state, enemy.pos, '#00f0ff');
          audioEngine.playShieldHit();
          if (bullet.pierceRemaining <= 0) {
            state.playerBullets.splice(bIdx, 1);
          }
          break;
        }

        // Deal Damage to Enemy
        enemy.hp -= bullet.damage;
        spawnHitParticles(state, enemy.pos, bullet.color);

        if (enemy.hp <= 0) {
          // Enemy Destroyed!
          processKillScoring(state, enemy);
          spawnExplosionParticles(state, enemy.pos, enemy.radius * 1.5, enemy.type === 'VOID_MINE' ? '#ff2a55' : '#00f0ff');
          audioEngine.playExplosion();
          state.enemies.splice(eIdx, 1);
        }

        if (bullet.pierceRemaining > 0) {
          bullet.pierceRemaining--;
        } else {
          state.playerBullets.splice(bIdx, 1);
          break;
        }
      }
    }
  }

  // 3. Player Bullets vs Boss Aperture Shield
  if (state.boss) {
    const boss = state.boss;
    for (let bIdx = state.playerBullets.length - 1; bIdx >= 0; bIdx--) {
      const bullet = state.playerBullets[bIdx];
      if (!bullet) continue;

      if (sweptCircleIntersect(bullet.prevPos, bullet.pos, bullet.radius, boss.pos, boss.radius)) {
        const bulletPolar = cartesianToPolar(bullet.pos, boss.pos);
        const currentPhaseSpec = boss.phaseSpecs[boss.phase - 1];

        if (currentPhaseSpec && currentPhaseSpec.shieldLayers > 0) {
          // Check Aperture Openings
          const relAngle = angleDiff(boss.shieldAngle, bulletPolar.theta);
          const inAperture = Math.abs(relAngle) <= currentPhaseSpec.apertureWidth / 2 ||
                             Math.abs(angleDiff(boss.shieldAngle + Math.PI, bulletPolar.theta)) <= currentPhaseSpec.apertureWidth / 2;

          if (inAperture) {
            // Core Hit! Through Gold Aperture
            boss.hp -= bullet.damage;
            spawnHitParticles(state, bullet.pos, GAME_CONFIG.COLORS.WEAKPOINT_GOLD);
            if (boss.hp <= 0) {
              advanceBossPhase(state);
            }
          } else {
            // Deflected by Shield Ring!
            spawnShieldSparkParticles(state, bullet.pos, '#00f0ff');
            audioEngine.playShieldHit();
          }
        } else {
          // Exposed Core Phase
          boss.hp -= bullet.damage;
          spawnHitParticles(state, bullet.pos, GAME_CONFIG.COLORS.WEAKPOINT_GOLD);
          if (boss.hp <= 0) {
            advanceBossPhase(state);
          }
        }

        state.playerBullets.splice(bIdx, 1);
      }
    }
  }

  // 4. Hostile Projectiles vs Player Ring Position
  if (!playerInvulnerable) {
    for (let bIdx = state.hostileBullets.length - 1; bIdx >= 0; bIdx--) {
      const bullet = state.hostileBullets[bIdx];
      if (!bullet) continue;

      if (sweptCircleIntersect(bullet.prevPos, bullet.pos, bullet.radius, playerPos, GAME_CONFIG.PLAYER_HIT_RADIUS)) {
        handlePlayerDamage(state);
        state.hostileBullets.splice(bIdx, 1);
        break;
      }
    }
  }

  // 5. Enemy Contact / Debris vs Player
  if (!playerInvulnerable) {
    for (const enemy of state.enemies) {
      if (enemy.pathProgress < 0) continue;
      const d = Math.hypot(enemy.pos.x - playerPos.x, enemy.pos.y - playerPos.y);
      if (d <= enemy.radius + GAME_CONFIG.PLAYER_HIT_RADIUS) {
        handlePlayerDamage(state);
        break;
      }
    }

    for (const hazard of state.hazards) {
      const d = Math.hypot(hazard.pos.x - playerPos.x, hazard.pos.y - playerPos.y);
      if (d <= hazard.radius + GAME_CONFIG.PLAYER_HIT_RADIUS) {
        handlePlayerDamage(state);
        break;
      }
    }
  }

  // 6. Powerup Collect Collision
  for (let pIdx = state.powerups.length - 1; pIdx >= 0; pIdx--) {
    const item = state.powerups[pIdx];
    if (!item) continue;

    const d = Math.hypot(item.pos.x - playerPos.x, item.pos.y - playerPos.y);
    if (d <= item.radius + GAME_CONFIG.PLAYER_HIT_RADIUS + 10) {
      collectPowerup(state, item);
      state.powerups.splice(pIdx, 1);
    }
  }
}

function handlePlayerDamage(state: GameState): void {
  const p = state.player;
  state.scoreAccount.damageTakenInWave = true;
  state.scoreAccount.chainMultiplier = 1;

  if (p.hasShield) {
    // Orbit Shield Absorbs Hit!
    p.hasShield = false;
    p.invulnerableTimer = 0.5;
    spawnExplosionParticles(state, polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER), 40, GAME_CONFIG.COLORS.PLAYER_CYAN);
    audioEngine.playShieldHit();
    return;
  }

  // Life Loss
  p.lives--;
  p.weaponLevel = 1; // Revert to base weapon
  p.invulnerableTimer = 2.0; // 2s invulnerability post hit

  const shipPos = polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER);
  spawnExplosionParticles(state, shipPos, 50, GAME_CONFIG.COLORS.HOSTILE_RED);
  audioEngine.playExplosion();

  if (p.lives <= 0) {
    state.phase = 'GAME_OVER';
  }
}

function collectPowerup(state: GameState, item: PowerupEntity): void {
  const p = state.player;
  audioEngine.playShieldHit();

  if (item.type === 'TWIN_SHOT') {
    p.weaponLevel = 3;
    p.weaponLevelTimer = GAME_CONFIG.WEAPON_LEVEL3_DURATION; // 12s
  } else if (item.type === 'SHIELD') {
    p.hasShield = true;
  } else if (item.type === 'BOMB') {
    if (p.bombs < GAME_CONFIG.PLAYER_MAX_BOMBS) {
      p.bombs++;
    } else {
      p.score += 1000; // Bonus points if max bomb storage reached
    }
  }
}

function advanceBossPhase(state: GameState): void {
  if (!state.boss) return;
  const boss = state.boss;
  audioEngine.playExplosion();
  spawnExplosionParticles(state, boss.pos, 100, GAME_CONFIG.COLORS.WEAKPOINT_GOLD);

  // Clear active hostile bullets on phase transition (Idempotent transition rule)
  state.hostileBullets = [];

  if (boss.phase < boss.maxPhases) {
    boss.phase++;
    const nextPhaseSpec = boss.phaseSpecs[boss.phase - 1];
    if (nextPhaseSpec) {
      boss.hp = nextPhaseSpec.maxHp;
      boss.maxHp = nextPhaseSpec.maxHp;
      boss.shieldRotationSpeed = nextPhaseSpec.shieldRotationSpeed;
    }
    state.scoreAccount.bossPhaseAwards += 2000;
  } else {
    // Boss Destroyed!
    state.boss = null;
    state.scoreAccount.bossPhaseAwards += 10000;
    state.phase = 'VICTORY';
  }
}

function spawnHitParticles(state: GameState, pos: Vector2D, color: string): void {
  for (let i = 0; i < 4; i++) {
    state.particles.push({
      id: 'pt_' + Math.random(),
      pos: { x: pos.x, y: pos.y },
      velocity: {
        x: (Math.random() - 0.5) * 120,
        y: (Math.random() - 0.5) * 120,
      },
      radius: 2 + Math.random() * 2,
      color,
      life: 0.3,
      maxLife: 0.3,
      alpha: 1.0,
    });
  }
}

function spawnShieldSparkParticles(state: GameState, pos: Vector2D, color: string): void {
  for (let i = 0; i < 6; i++) {
    state.particles.push({
      id: 'pt_' + Math.random(),
      pos: { x: pos.x, y: pos.y },
      velocity: {
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
      },
      radius: 3,
      color,
      life: 0.2,
      maxLife: 0.2,
      alpha: 1.0,
    });
  }
}

function spawnRicochetParticles(state: GameState, pos: Vector2D): void {
  for (let i = 0; i < 5; i++) {
    state.particles.push({
      id: 'pt_' + Math.random(),
      pos: { x: pos.x, y: pos.y },
      velocity: {
        x: (Math.random() - 0.5) * 160,
        y: (Math.random() - 0.5) * 160,
      },
      radius: 2,
      color: '#ffffff',
      life: 0.25,
      maxLife: 0.25,
      alpha: 1.0,
    });
  }
}

function spawnExplosionParticles(state: GameState, pos: Vector2D, count: number, color: string): void {
  for (let i = 0; i < count; i++) {
    const speed = 50 + Math.random() * 250;
    const angle = Math.random() * Math.PI * 2;
    state.particles.push({
      id: 'pt_' + Math.random(),
      pos: { x: pos.x, y: pos.y },
      velocity: {
        x: Math.cos(angle) * speed,
        y: Math.sin(angle) * speed,
      },
      radius: 2 + Math.random() * 4,
      color,
      life: 0.4 + Math.random() * 0.4,
      maxLife: 0.8,
      alpha: 1.0,
    });
  }
}
