import { GAME_CONFIG } from '../config';
import { GameState } from '../state';

export function renderHUD(ctx: CanvasRenderingContext2D, state: GameState, width: number, height: number): void {
  ctx.save();

  // Top Left: Score & Multiplier
  ctx.font = 'bold 20px "Orbitron", sans-serif';
  ctx.fillStyle = GAME_CONFIG.COLORS.PLAYER_CYAN;
  ctx.textAlign = 'left';
  ctx.fillText(`SCORE: ${state.player.score.toLocaleString()}`, 30, 45);

  if (state.player.multiplier > 1) {
    ctx.font = '16px "Share Tech Mono", monospace';
    ctx.fillStyle = GAME_CONFIG.COLORS.SOLAR_GOLD;
    ctx.fillText(`MULTIPLIER: ${state.player.multiplier}x`, 30, 70);

    // Multiplier Timer Bar
    const barWidth = 100 * (state.player.multiplierTimer / GAME_CONFIG.CHAIN_MULTIPLIER_WINDOW);
    ctx.fillStyle = GAME_CONFIG.COLORS.SOLAR_GOLD;
    ctx.fillRect(30, 78, Math.max(0, barWidth), 4);
  }

  // Top Right: Sector & Wave Indicator
  ctx.font = 'bold 18px "Orbitron", sans-serif';
  ctx.fillStyle = GAME_CONFIG.COLORS.PLAYER_CYAN;
  ctx.textAlign = 'right';
  ctx.fillText(`SECTOR ${state.sector} - WAVE ${state.wave}`, width - 30, 45);

  // Bottom Left: Lives
  ctx.textAlign = 'left';
  ctx.font = '16px "Orbitron", sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.fillText('SHIPS:', 30, height - 40);

  for (let i = 0; i < GAME_CONFIG.PLAYER_MAX_LIVES; i++) {
    const x = 100 + i * 28;
    const y = height - 45;
    ctx.beginPath();
    ctx.strokeStyle = i < state.player.lives ? GAME_CONFIG.COLORS.PLAYER_CYAN : 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Bottom Right: Panic Bombs
  ctx.textAlign = 'right';
  ctx.font = '16px "Orbitron", sans-serif';
  ctx.fillStyle = GAME_CONFIG.COLORS.POWERUP_BOMB;
  ctx.fillText('NOVA BOMBS:', width - 120, height - 40);

  for (let i = 0; i < GAME_CONFIG.PLAYER_MAX_BOMBS; i++) {
    const x = width - 100 + i * 28;
    const y = height - 45;
    ctx.beginPath();
    ctx.fillStyle = i < state.player.bombs ? GAME_CONFIG.COLORS.POWERUP_BOMB : 'rgba(255, 0, 205, 0.2)';
    ctx.arc(x, y, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Boss Health Bar (if active)
  if (state.boss) {
    const boss = state.boss;
    const barW = 400;
    const barH = 14;
    const barX = (width - barW) / 2;
    const barY = 30;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(barX - 2, barY - 2, barW + 4, barH + 4);
    ctx.strokeStyle = GAME_CONFIG.COLORS.WEAKPOINT_GOLD;
    ctx.strokeRect(barX - 2, barY - 2, barW + 4, barH + 4);

    const hpPct = Math.max(0, boss.hp / boss.maxHp);
    ctx.fillStyle = GAME_CONFIG.COLORS.HOSTILE_RED;
    ctx.fillRect(barX, barY, barW * hpPct, barH);

    ctx.font = '14px "Orbitron", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(`${boss.name} [PHASE ${boss.phase}/${boss.maxPhases}]`, width / 2, barY - 8);
  }

  // Center Message overlay during wave transitions
  if (state.isTransitioning && state.transitionMessage) {
    ctx.font = '900 28px "Orbitron", sans-serif';
    ctx.fillStyle = GAME_CONFIG.COLORS.SOLAR_GOLD;
    ctx.textAlign = 'center';
    ctx.shadowColor = GAME_CONFIG.COLORS.SOLAR_GOLD;
    ctx.shadowBlur = 15;
    ctx.fillText(state.transitionMessage, width / 2, height / 2 - 100);
    ctx.shadowBlur = 0;
  }

  ctx.restore();
}
