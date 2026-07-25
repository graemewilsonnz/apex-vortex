import { GAME_CONFIG } from '../config';
import { polarToCartesian } from '../core/geometry';
import { GameState } from '../state';

import { renderEffects } from './effects';
import { renderHUD } from './hud';
import { VectorTunnelBackground } from './journey';

export class CanvasRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private background: VectorTunnelBackground;
  private dpr: number = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error("Could not acquire HTML5 Canvas 2D context");
    }
    this.ctx = context;
    this.background = new VectorTunnelBackground(90);
    this.resize();
  }

  public resize(): void {
    this.dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;

    this.canvas.width = width * this.dpr;
    this.canvas.height = height * this.dpr;

    this.canvas.style.width = `${width}px`;
    this.canvas.style.height = `${height}px`;
  }

  /**
   * Decoupled Read-Only Rendering Loop Execution
   */
  public render(state: GameState, dt: number): void {
    const ctx = this.ctx;
    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    // Clear Screen (Obsidian Void) - must be source-over
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = GAME_CONFIG.COLORS.BG_OBSIDIAN;
    ctx.fillRect(0, 0, width, height);

    // Center Vector Camera Scaling
    const scale = Math.min(width, height) / GAME_CONFIG.CANVAS_VIRTUAL_WIDTH;
    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-GAME_CONFIG.CENTER.x, -GAME_CONFIG.CENTER.y);

    // Render Tunnel Grid & Background Stars
    this.background.update(dt, state.isTransitioning);
    this.background.render(ctx);

    // Apply ADDITIVE BLENDING for intense neon glows
    ctx.globalCompositeOperation = 'lighter';

    // Render Central Singularity Portal
    this.renderSingularity(ctx);

    // Render Indestructible Debris Passages
    this.renderHazards(ctx, state);

    // Render Hostile Ships
    this.renderEnemies(ctx, state);

    // Render Boss Encounter Aperture Shields
    this.renderBoss(ctx, state);

    // Render Player Vessel
    this.renderPlayer(ctx, state);

    // Render Projectiles
    this.renderBullets(ctx, state);

    // Render Powerups
    this.renderPowerups(ctx, state);

    // Render Visual Effects & Particles
    renderEffects(ctx, state);

    ctx.restore(); // Restore virtual camera scale

    // Render Decoupled HUD Overlay (restore standard blending)
    ctx.globalCompositeOperation = 'source-over';
    renderHUD(ctx, state, width, height);

    ctx.restore();
  }

  private renderSingularity(ctx: CanvasRenderingContext2D): void {
    const center = GAME_CONFIG.CENTER;
    const time = performance.now() / 1000;

    // Glowing Inner Black Hole Void Gradient
    const gradient = ctx.createRadialGradient(
      center.x, center.y, 0,
      center.x, center.y, GAME_CONFIG.SINGULARITY_RADIUS * 1.5
    );
    gradient.addColorStop(0, '#000000');
    gradient.addColorStop(0.5, 'rgba(0, 240, 255, 0.1)');
    gradient.addColorStop(1, 'transparent');

    ctx.beginPath();
    ctx.fillStyle = gradient;
    ctx.arc(center.x, center.y, GAME_CONFIG.SINGULARITY_RADIUS * 1.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.fillStyle = '#000000';
    ctx.globalCompositeOperation = 'source-over'; // Make center truly black
    ctx.arc(center.x, center.y, GAME_CONFIG.SINGULARITY_RADIUS * 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'lighter'; // Restore additive

    // Pulsing Event Horizon Rings
    for (let i = 0; i < 3; i++) {
      const ringScale = 1 + Math.sin(time * 2 + i * 2) * 0.1;
      ctx.beginPath();
      ctx.strokeStyle = i === 0 ? GAME_CONFIG.COLORS.PLAYER_CYAN : GAME_CONFIG.COLORS.WEAKPOINT_GOLD;
      ctx.lineWidth = 2 + i;
      ctx.globalAlpha = 0.6 - i * 0.15;
      ctx.arc(center.x, center.y, GAME_CONFIG.SINGULARITY_RADIUS * ringScale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.globalAlpha = 1.0;
  }

  private renderPlayer(ctx: CanvasRenderingContext2D, state: GameState): void {
    const p = state.player;
    if (p.invulnerableTimer > 0 && Math.floor(p.invulnerableTimer * 20) % 2 === 0) {
      return; // Flicker effect on invulnerability
    }

    const pos = polarToCartesian(p.r, p.angle, GAME_CONFIG.CENTER);

    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(p.angle - Math.PI / 2);

    // Multi-pass neon render for Player
    const drawPlayerShape = () => {
      ctx.beginPath();
      ctx.moveTo(0, -14); // Nose
      ctx.lineTo(12, 10);
      ctx.lineTo(0, 4);
      ctx.lineTo(-12, 10);
      ctx.closePath();
    };

    // Neon Core
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    drawPlayerShape();
    ctx.stroke();

    // Neon Glow
    ctx.strokeStyle = GAME_CONFIG.COLORS.PLAYER_CYAN;
    ctx.lineWidth = 5;
    ctx.globalAlpha = 0.6;
    drawPlayerShape();
    ctx.stroke();
    ctx.globalAlpha = 1.0;

    // Engine Exhaust Trail
    ctx.beginPath();
    ctx.fillStyle = 'rgba(0, 240, 255, 0.8)';
    ctx.moveTo(-4, 6);
    ctx.lineTo(4, 6);
    ctx.lineTo(0, 16 + Math.random() * 8);
    ctx.closePath();
    ctx.fill();

    // Orbit Shield Barrier Glow
    if (p.hasShield) {
      ctx.beginPath();
      ctx.strokeStyle = GAME_CONFIG.COLORS.POWERUP_SHIELD;
      ctx.lineWidth = 3;
      ctx.shadowColor = GAME_CONFIG.COLORS.POWERUP_SHIELD;
      ctx.shadowBlur = 15;
      ctx.arc(0, 0, 22 + Math.random() * 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    ctx.restore();

    // Outer Perimeter Player Ring (Subtle Glow)
    ctx.beginPath();
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.shadowColor = GAME_CONFIG.COLORS.PLAYER_CYAN;
    ctx.shadowBlur = 5;
    ctx.arc(GAME_CONFIG.CENTER.x, GAME_CONFIG.CENTER.y, GAME_CONFIG.PERIMETER_RING_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  private renderEnemies(ctx: CanvasRenderingContext2D, state: GameState): void {
    const time = performance.now() / 1000;

    for (const enemy of state.enemies) {
      // Do not render enemies waiting for spawn delay
      if (enemy.pathProgress < 0) continue;

      ctx.save();
      ctx.translate(enemy.pos.x, enemy.pos.y);

      // Orientation angle facing direction of travel
      let rot = Math.atan2(enemy.velocity.y, enemy.velocity.x) + Math.PI / 2;
      if (enemy.velocity.x === 0 && enemy.velocity.y === 0) {
        rot = enemy.theta + Math.PI / 2;
      }

      ctx.rotate(rot);

      ctx.beginPath();
      ctx.lineWidth = 2;
      ctx.fillStyle = GAME_CONFIG.COLORS.BG_OBSIDIAN;

      if (enemy.type === 'VANGUARD_DRIFTER') {
        // Sleek Cyan Diamond
        ctx.strokeStyle = GAME_CONFIG.COLORS.PLAYER_CYAN;
        ctx.moveTo(0, -enemy.radius * 1.2);
        ctx.lineTo(enemy.radius, 0);
        ctx.lineTo(0, enemy.radius * 0.8);
        ctx.lineTo(-enemy.radius, 0);
        ctx.closePath();
      } else if (enemy.type === 'HELIX_DIVER') {
        // Spinning 3-Blade Pinwheel
        ctx.strokeStyle = GAME_CONFIG.COLORS.HOSTILE_ORANGE;
        const spin = time * 8;
        for (let i = 0; i < 3; i++) {
          const a = spin + (Math.PI * 2 * i) / 3;
          const rx = enemy.radius * Math.cos(a);
          const ry = enemy.radius * Math.sin(a);
          ctx.moveTo(0, 0);
          ctx.lineTo(rx, ry);
        }
        ctx.arc(0, 0, enemy.radius * 0.5, 0, Math.PI * 2);
      } else if (enemy.type === 'PULSE_SHOOTER') {
        // Hexagonal Turret
        ctx.strokeStyle = GAME_CONFIG.COLORS.HOSTILE_PINK;
        for (let i = 0; i < 6; i++) {
          const a = (Math.PI / 3) * i;
          const x = enemy.radius * Math.cos(a);
          const y = enemy.radius * Math.sin(a);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
      } else if (enemy.type === 'VECTOR_HUNTER') {
        // Crimson Arrowhead Lunge Ship
        ctx.strokeStyle = GAME_CONFIG.COLORS.HOSTILE_RED;
        ctx.moveTo(0, -enemy.radius * 1.3);
        ctx.lineTo(enemy.radius, enemy.radius);
        ctx.lineTo(0, enemy.radius * 0.4);
        ctx.lineTo(-enemy.radius, enemy.radius);
        ctx.closePath();
      } else if (enemy.type === 'VOID_MINE') {
        // Pulsing 8-Point Star
        ctx.strokeStyle = GAME_CONFIG.COLORS.HOSTILE_RED;
        const pulse = 1 + Math.sin(time * 6) * 0.15;
        for (let i = 0; i < 8; i++) {
          const a = (Math.PI / 4) * i;
          const r = i % 2 === 0 ? enemy.radius * pulse : enemy.radius * 0.5 * pulse;
          const x = r * Math.cos(a);
          const y = r * Math.sin(a);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
      } else {
        // Aegis Carrier & Default Hexagon
        ctx.strokeStyle = GAME_CONFIG.COLORS.WEAKPOINT_GOLD;
        ctx.arc(0, 0, enemy.radius, 0, Math.PI * 2);
      }

      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  private renderBoss(ctx: CanvasRenderingContext2D, state: GameState): void {
    if (!state.boss) return;
    const boss = state.boss;
    const center = boss.pos;

    ctx.save();
    ctx.translate(center.x, center.y);

    // Gold Core Weakpoint
    ctx.beginPath();
    ctx.fillStyle = GAME_CONFIG.COLORS.WEAKPOINT_GOLD;
    ctx.shadowColor = GAME_CONFIG.COLORS.WEAKPOINT_GOLD;
    ctx.shadowBlur = 15;
    ctx.arc(0, 0, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Shield Rings with Gold Aperture Openings
    const currentPhaseSpec = boss.phaseSpecs[boss.phase - 1];
    if (currentPhaseSpec && currentPhaseSpec.shieldLayers > 0) {
      const apertureHalf = currentPhaseSpec.apertureWidth / 2;
      const rot = boss.shieldAngle;

      ctx.beginPath();
      ctx.strokeStyle = GAME_CONFIG.COLORS.PLAYER_CYAN;
      ctx.lineWidth = 5;

      // Draw two shield arcs leaving apertures open
      ctx.arc(0, 0, boss.radius, rot + apertureHalf, rot + Math.PI - apertureHalf);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, boss.radius, rot + Math.PI + apertureHalf, rot + Math.PI * 2 - apertureHalf);
      ctx.stroke();
    }

    ctx.restore();
  }

  private renderBullets(ctx: CanvasRenderingContext2D, state: GameState): void {
    // Player Bullets
    for (const b of state.playerBullets) {
      ctx.beginPath();
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 2.5;
      ctx.moveTo(b.prevPos.x, b.prevPos.y);
      ctx.lineTo(b.pos.x, b.pos.y);
      ctx.stroke();
    }

    // Hostile Bullets
    for (const b of state.hostileBullets) {
      ctx.beginPath();
      ctx.fillStyle = b.color;
      ctx.arc(b.pos.x, b.pos.y, b.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  private renderHazards(ctx: CanvasRenderingContext2D, state: GameState): void {
    for (const h of state.hazards) {
      ctx.save();
      ctx.translate(h.pos.x, h.pos.y);
      ctx.beginPath();
      ctx.fillStyle = GAME_CONFIG.COLORS.DEBRIS_GRAPHITE;
      ctx.strokeStyle = GAME_CONFIG.COLORS.DEBRIS_HIGHLIGHT;
      ctx.lineWidth = 2;
      ctx.arc(0, 0, h.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  private renderPowerups(ctx: CanvasRenderingContext2D, state: GameState): void {
    for (const p of state.powerups) {
      ctx.save();
      ctx.translate(p.pos.x, p.pos.y);
      ctx.beginPath();
      ctx.fillStyle = p.type === 'TWIN_SHOT' ? GAME_CONFIG.COLORS.POWERUP_TWIN : p.type === 'SHIELD' ? GAME_CONFIG.COLORS.POWERUP_SHIELD : GAME_CONFIG.COLORS.POWERUP_BOMB;
      ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
