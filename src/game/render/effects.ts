import { GameState } from '../state';

export function renderEffects(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.save();

  // Render Aegis Carrier Invulnerability Tethers
  for (const enemy of state.enemies) {
    if (enemy.shieldedByCarrierId) {
      const carrier = state.enemies.find(e => e.id === enemy.shieldedByCarrierId);
      if (carrier) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.moveTo(carrier.pos.x, carrier.pos.y);
        ctx.lineTo(enemy.pos.x, enemy.pos.y);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  }

  // Render Boss Beams
  if (state.boss && state.boss.isBeamActive) {
    const boss = state.boss;
    for (const angle of boss.activeBeamAngles) {
      if (boss.beamTelegraphTimer > 0) {
        // Telegraph Line
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 0, 205, 0.4)';
        ctx.lineWidth = 6;
        ctx.setLineDash([10, 10]);
        ctx.moveTo(boss.pos.x, boss.pos.y);
        ctx.lineTo(boss.pos.x + Math.cos(angle) * 1000, boss.pos.y + Math.sin(angle) * 1000);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        // Active Lethal Beam
        ctx.beginPath();
        ctx.strokeStyle = '#ff00cd';
        ctx.lineWidth = 30 + Math.random() * 10;
        ctx.moveTo(boss.pos.x, boss.pos.y);
        ctx.lineTo(boss.pos.x + Math.cos(angle) * 1000, boss.pos.y + Math.sin(angle) * 1000);
        ctx.stroke();
        
        ctx.beginPath();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 15;
        ctx.moveTo(boss.pos.x, boss.pos.y);
        ctx.lineTo(boss.pos.x + Math.cos(angle) * 1000, boss.pos.y + Math.sin(angle) * 1000);
        ctx.stroke();
      }
    }
  }

  // Render Pulse Shooter Beam Telegraphs (0.6s beam telegraph rule)
  for (const enemy of state.enemies) {
    if (enemy.isTelegraphing) {
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(255, 0, 205, 0.5)';
      ctx.lineWidth = 15;
      ctx.moveTo(enemy.pos.x, enemy.pos.y);
      ctx.lineTo(enemy.pos.x + Math.cos(enemy.theta) * 400, enemy.pos.y + Math.sin(enemy.theta) * 400);
      ctx.stroke();
    }
  }

  // Render Particles with intense neon bloom
  for (const pt of state.particles) {
    ctx.globalAlpha = pt.alpha;

    // Glowing Halo
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.pos.x, pt.pos.y, pt.radius * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Hot Core
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(pt.pos.x, pt.pos.y, pt.radius * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
