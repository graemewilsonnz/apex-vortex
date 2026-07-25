import { GAME_CONFIG } from '../config';
import { angleDiff, normalizeAngle } from '../core/geometry';
import { GameState } from '../state';
import { InputState } from './input';
import { audioEngine } from '../audio/AudioEngine';

export function updatePlayerSystem(state: GameState, input: InputState, dt: number): void {
  const p = state.player;

  // Invulnerability & Timers
  if (p.invulnerableTimer > 0) {
    p.invulnerableTimer = Math.max(0, p.invulnerableTimer - dt);
  }

  if (p.dashCooldownTimer > 0) {
    p.dashCooldownTimer = Math.max(0, p.dashCooldownTimer - dt);
  }

  // Phase Dash Execution
  if (p.isDashing) {
    p.dashFramesLeft--;
    if (p.dashFramesLeft <= 0) {
      p.isDashing = false;
    }
  } else if (input.dashRequested && p.dashCooldownTimer <= 0) {
    // Initiate Phase Dash
    p.isDashing = true;
    p.dashFramesLeft = GAME_CONFIG.PHASE_DASH_DURATION_FRAMES; // 12 frames
    p.dashCooldownTimer = GAME_CONFIG.PHASE_DASH_COOLDOWN; // 1.5s

    // Dash movement burst in direction of input or current facing
    let dir = 0;
    if (input.moveRight) dir = 1;
    else if (input.moveLeft) dir = -1;
    else dir = 1;

    p.angle = normalizeAngle(p.angle + dir * GAME_CONFIG.PHASE_DASH_DISTANCE);
    audioEngine.playPhaseDash();
  }

  // Normal Ring Movement
  if (!p.isDashing) {
    if (input.pointerAngle !== null) {
      // Smoothly rotate toward mouse/touch angle
      const diff = angleDiff(p.angle, input.pointerAngle);
      const step = GAME_CONFIG.PLAYER_ANGULAR_SPEED * 1.5 * dt;
      if (Math.abs(diff) <= step) {
        p.angle = input.pointerAngle;
      } else {
        p.angle = normalizeAngle(p.angle + Math.sign(diff) * step);
      }
    } else {
      let moveDir = 0;
      if (input.moveRight) moveDir += 1;
      if (input.moveLeft) moveDir -= 1;

      if (moveDir !== 0) {
        p.angle = normalizeAngle(p.angle + moveDir * GAME_CONFIG.PLAYER_ANGULAR_SPEED * dt);
      }
    }
  }

  // Pure Ring Radius Guarantee
  p.r = GAME_CONFIG.PERIMETER_RING_RADIUS;

  // Weapon Upgrade Timer Expiration
  if (p.weaponLevelTimer > 0) {
    p.weaponLevelTimer = Math.max(0, p.weaponLevelTimer - dt);
    if (p.weaponLevelTimer <= 0) {
      p.weaponLevel = 1; // Revert to Level 1
    }
  }
}
