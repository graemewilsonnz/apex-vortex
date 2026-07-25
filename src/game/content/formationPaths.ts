import { Polar2D, TWO_PI } from '../core/geometry';

export type PathFamilyType =
  | 'SPIRAL_SWEEP'
  | 'FIGURE_EIGHT'
  | 'MIRRORED_LOOP'
  | 'CORKSCREW'
  | 'CONVERGING_ARCS'
  | 'ORBIT_AND_BREAK';

export interface PathSample {
  progress: number; // 0 to 1
  polar: Polar2D;
}

/**
 * Computes polar coordinates (r, theta) for a given path family at progress t [0, 1].
 */
export function getPathPoint(
  pathType: PathFamilyType,
  t: number,
  baseAngle: number = 0,
  maxRadius: number = 380,
  minRadius: number = 60
): Polar2D {
  const clampT = Math.max(0, Math.min(1, t));

  switch (pathType) {
    case 'SPIRAL_SWEEP': {
      // Ingress from center, spiraling outward across 1.5 rotations
      const r = minRadius + (maxRadius - minRadius) * clampT;
      const theta = baseAngle + clampT * Math.PI * 3.0;
      return { r, theta };
    }

    case 'FIGURE_EIGHT': {
      // Lemniscate loop curve
      const r = minRadius + (maxRadius - minRadius) * Math.abs(Math.sin(clampT * Math.PI));
      const theta = baseAngle + Math.sin(clampT * TWO_PI) * 0.8;
      return { r, theta };
    }

    case 'MIRRORED_LOOP': {
      // Converge from outer ring to mid-radius and loop back
      const r = maxRadius - (maxRadius - minRadius) * Math.sin(clampT * Math.PI);
      const theta = baseAngle + (clampT - 0.5) * Math.PI;
      return { r, theta };
    }

    case 'CORKSCREW': {
      // Oscillating radial and angular depth
      const r = minRadius + (maxRadius - minRadius) * clampT + Math.sin(clampT * Math.PI * 6) * 30;
      const theta = baseAngle + clampT * Math.PI * 2.0;
      return { r, theta };
    }

    case 'CONVERGING_ARCS': {
      // Direct inward radial sweep from outer ring toward core
      const r = maxRadius - (maxRadius - minRadius) * clampT;
      const theta = baseAngle + Math.sin(clampT * Math.PI) * 0.3;
      return { r, theta };
    }

    case 'ORBIT_AND_BREAK': {
      // Ingress to mid-radius (t < 0.4), orbit (0.4 <= t <= 0.7), break outward (t > 0.7)
      let r: number;
      let theta: number;

      if (clampT < 0.4) {
        const subT = clampT / 0.4;
        r = maxRadius - (maxRadius - 180) * subT;
        theta = baseAngle + subT * Math.PI * 0.5;
      } else if (clampT <= 0.7) {
        r = 180;
        const subT = (clampT - 0.4) / 0.3;
        theta = baseAngle + Math.PI * 0.5 + subT * Math.PI;
      } else {
        const subT = (clampT - 0.7) / 0.3;
        r = 180 + (maxRadius - 180) * subT;
        theta = baseAngle + Math.PI * 1.5 + subT * Math.PI * 0.5;
      }
      return { r, theta };
    }
  }
}
