import { GAME_CONFIG } from '../config';

export class VectorTunnelBackground {
  private starAngles: number[] = [];
  private starDistances: number[] = [];
  private starSpeeds: number[] = [];

  constructor(count: number = 80) {
    for (let i = 0; i < count; i++) {
      this.starAngles.push(Math.random() * Math.PI * 2);
      this.starDistances.push(GAME_CONFIG.SINGULARITY_RADIUS + Math.random() * (GAME_CONFIG.PERIMETER_RING_RADIUS - GAME_CONFIG.SINGULARITY_RADIUS));
      this.starSpeeds.push(30 + Math.random() * 90);
    }
  }

  public update(dt: number, isWarping: boolean = false): void {
    const speedMult = isWarping ? 4.0 : 1.0;
    for (let i = 0; i < this.starDistances.length; i++) {
      const spd = this.starSpeeds[i] ?? 50;
      let d = (this.starDistances[i] ?? 200) - spd * speedMult * dt;
      if (d < GAME_CONFIG.SINGULARITY_RADIUS) {
        d = GAME_CONFIG.PERIMETER_RING_RADIUS;
      }
      this.starDistances[i] = d;
    }
  }

  public render(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    const center = GAME_CONFIG.CENTER;

    // Concentric Tunnel Grid Rings
    const ringCount = 8;
    for (let i = 1; i <= ringCount; i++) {
      const r = GAME_CONFIG.SINGULARITY_RADIUS + (i / ringCount) * (GAME_CONFIG.PERIMETER_RING_RADIUS - GAME_CONFIG.SINGULARITY_RADIUS);
      ctx.beginPath();
      ctx.strokeStyle = GAME_CONFIG.COLORS.GRID_CYAN;
      ctx.lineWidth = 1;
      ctx.arc(center.x, center.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Radial Spokes
    const spokeCount = 12;
    for (let i = 0; i < spokeCount; i++) {
      const angle = (Math.PI * 2 * i) / spokeCount;
      const innerX = center.x + GAME_CONFIG.SINGULARITY_RADIUS * Math.cos(angle);
      const innerY = center.y + GAME_CONFIG.SINGULARITY_RADIUS * Math.sin(angle);
      const outerX = center.x + GAME_CONFIG.PERIMETER_RING_RADIUS * Math.cos(angle);
      const outerY = center.y + GAME_CONFIG.PERIMETER_RING_RADIUS * Math.sin(angle);

      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.08)';
      ctx.lineWidth = 1;
      ctx.moveTo(innerX, innerY);
      ctx.lineTo(outerX, outerY);
      ctx.stroke();
    }

    // Tunnel Stars Streaks
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 1.5;

    for (let i = 0; i < this.starDistances.length; i++) {
      const angle = this.starAngles[i] ?? 0;
      const d = this.starDistances[i] ?? 200;

      const x1 = center.x + d * Math.cos(angle);
      const y1 = center.y + d * Math.sin(angle);

      const trailLen = 8;
      const x2 = center.x + (d + trailLen) * Math.cos(angle);
      const y2 = center.y + (d + trailLen) * Math.sin(angle);

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    ctx.restore();
  }
}
