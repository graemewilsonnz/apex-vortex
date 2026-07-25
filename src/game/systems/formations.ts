import { GAME_CONFIG } from '../config';
import { getPathPoint } from '../content/formationPaths';
import { getFormationLayout } from '../content/formations';
import { polarToCartesian } from '../core/geometry';
import { GameState } from '../state';

export function updateFormationsSystem(state: GameState, dt: number): void {
  for (const enemy of state.enemies) {
    if (!enemy.formationId) continue;

    const layout = getFormationLayout(enemy.formationId);
    if (!layout) continue;

    // Advance path progress
    enemy.pathProgress += dt / layout.duration;

    // Skip updating ships waiting for spawn delay
    if (enemy.pathProgress < 0) {
      continue;
    }

    const progress = enemy.pathProgress;

    // Ingress Phase (progress < 1.0)
    if (progress < 1.0) {
      // Ingress status check for Formation Sweep award
      if (progress >= (layout.ingressDuration / layout.duration)) {
        if (!enemy.ingressComplete) {
          enemy.ingressComplete = true;
          const tracker = state.activeFormations.get(enemy.formationId);
          if (tracker) {
            tracker.ingressCompleted = true; // Ingress passed
          }
        }
      }

      // Compute new polar & cartesian position from path geometry
      const baseAngle = (enemy.customData.startAngle as number) || enemy.theta;
      const polar = getPathPoint(
        layout.pathFamily,
        progress,
        baseAngle,
        GAME_CONFIG.PERIMETER_RING_RADIUS - 100, // max radius for formation (280px)
        GAME_CONFIG.SINGULARITY_RADIUS + 35       // min radius near core (80px)
      );

      enemy.r = polar.r;
      enemy.theta = polar.theta;
      const newPos = polarToCartesian(polar.r, polar.theta, GAME_CONFIG.CENTER);

      enemy.velocity = {
        x: (newPos.x - enemy.pos.x) / Math.max(0.001, dt),
        y: (newPos.y - enemy.pos.y) / Math.max(0.001, dt),
      };

      enemy.pos = newPos;
    } else {
      // Post-Ingress Combat Orbit (progress >= 1.0)
      if (!enemy.ingressComplete) {
        enemy.ingressComplete = true;
      }

      // Orbit/drift behavior keeping ships active in mid-arena combat zone
      const orbitSpeed = 0.35; // rad/s
      enemy.theta = (enemy.theta + orbitSpeed * dt) % (Math.PI * 2);
      
      const baseR = (enemy.customData['targetR'] as number) || 200;
      enemy.r = baseR + Math.sin(performance.now() / 1000 + enemy.theta * 2) * 20;

      const newPos = polarToCartesian(enemy.r, enemy.theta, GAME_CONFIG.CENTER);
      enemy.velocity = {
        x: (newPos.x - enemy.pos.x) / Math.max(0.001, dt),
        y: (newPos.y - enemy.pos.y) / Math.max(0.001, dt),
      };
      enemy.pos = newPos;
    }
  }
}
