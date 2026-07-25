import { GameState } from '../state';
import { angleDiff } from '../core/geometry';
import { audioEngine } from '../audio/AudioEngine';

export function updateBossSystem(state: GameState, dt: number): void {
  const boss = state.boss;
  if (!boss) return;

  const currentPhaseSpec = boss.phaseSpecs[boss.phase - 1];
  if (!currentPhaseSpec) return;

  // 1. Rotate Shield Aperture
  boss.shieldAngle = (boss.shieldAngle + boss.shieldRotationSpeed * dt) % (Math.PI * 2);

  // 2. Beam Attack Logic
  if (currentPhaseSpec.beamCount > 0) {
    if (!boss.isBeamActive) {
      // Cooldown phase
      boss.beamTimer += dt;
      const cooldownTime = 4.0; // 4 seconds between beam attacks
      
      if (boss.beamTimer >= cooldownTime) {
        // Initiate Beam Attack
        boss.isBeamActive = true;
        boss.beamTelegraphTimer = currentPhaseSpec.beamTelegraphTime;
        
        // Target player and some random angles
        boss.activeBeamAngles = [];
        const playerAngle = state.player.angle;
        
        // One beam always targets near player
        boss.activeBeamAngles.push(playerAngle + (Math.random() * 0.4 - 0.2));
        
        for (let i = 1; i < currentPhaseSpec.beamCount; i++) {
          boss.activeBeamAngles.push(Math.random() * Math.PI * 2);
        }
      }
    } else {
      // Active Beam Phase
      if (boss.beamTelegraphTimer > 0) {
        boss.beamTelegraphTimer -= dt;
        if (boss.beamTelegraphTimer <= 0) {
          // Telegraph finished, start firing
          boss.beamTimer = currentPhaseSpec.beamDuration;
          audioEngine.playHostileFire(); // Use hostile fire for beam start
        }
      } else {
        // Beams are firing!
        boss.beamTimer -= dt;
        
        // Collision with player
        if (state.player.invulnerableTimer <= 0 && !state.player.isDashing) {
          const playerAngle = state.player.angle;
          const beamHitWidth = 0.15; // roughly 8 degrees width
          
          for (const angle of boss.activeBeamAngles) {
            if (Math.abs(angleDiff(angle, playerAngle)) <= beamHitWidth) {
              // Player hit by beam!
              handleBossBeamDamage(state);
              break;
            }
          }
        }
        
        if (boss.beamTimer <= 0) {
          // Beam attack finished, reset to cooldown
          boss.isBeamActive = false;
          boss.beamTimer = 0;
          boss.activeBeamAngles = [];
        }
      }
    }
  }
}

function handleBossBeamDamage(state: GameState): void {
  const p = state.player;
  state.scoreAccount.damageTakenInWave = true;
  state.scoreAccount.chainMultiplier = 1;

  if (p.hasShield) {
    p.hasShield = false;
    p.invulnerableTimer = 0.5;
    audioEngine.playShieldHit();
    return;
  }

  p.lives--;
  p.weaponLevel = 1;
  p.invulnerableTimer = 2.0;
  audioEngine.playExplosion();

  if (p.lives <= 0) {
    state.phase = 'GAME_OVER';
  }
}
