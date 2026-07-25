export interface Vector2D {
  x: number;
  y: number;
}

export interface Polar2D {
  r: number;
  theta: number; // In radians
}

export const TWO_PI = Math.PI * 2;

/**
 * Normalizes angle to [0, 2π).
 */
export function normalizeAngle(angle: number): number {
  let a = angle % TWO_PI;
  if (a < 0) {
    a += TWO_PI;
  }
  return a;
}

/**
 * Computes shortest signed angle difference from angle A to angle B in [-π, π].
 */
export function angleDiff(a: number, b: number): number {
  const diff = (b - a + Math.PI) % TWO_PI - Math.PI;
  return diff < -Math.PI ? diff + TWO_PI : diff;
}

/**
 * Converts Polar coordinates (r, theta) to Cartesian (x, y) centered at center.
 */
export function polarToCartesian(r: number, theta: number, center: Vector2D): Vector2D {
  return {
    x: center.x + r * Math.cos(theta),
    y: center.y + r * Math.sin(theta),
  };
}

/**
 * Converts Cartesian coordinates (x, y) relative to center to Polar (r, theta).
 */
export function cartesianToPolar(point: Vector2D, center: Vector2D): Polar2D {
  const dx = point.x - center.x;
  const dy = point.y - center.y;
  const r = Math.hypot(dx, dy);
  const theta = normalizeAngle(Math.atan2(dy, dx));
  return { r, theta };
}

/**
 * Euclidean distance between two points.
 */
export function dist(a: Vector2D, b: Vector2D): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

/**
 * Clamps value between min and max.
 */
export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

/**
 * Finds closest point on line segment AB to point P.
 */
export function closestPointOnSegment(p: Vector2D, a: Vector2D, b: Vector2D): Vector2D {
  const abX = b.x - a.x;
  const abY = b.y - a.y;
  const abSquareLength = abX * abX + abY * abY;

  if (abSquareLength === 0) {
    return { x: a.x, y: a.y };
  }

  const apX = p.x - a.x;
  const apY = p.y - a.y;
  const t = clamp((apX * abX + apY * abY) / abSquareLength, 0, 1);

  return {
    x: a.x + t * abX,
    y: a.y + t * abY,
  };
}

/**
 * Swept Circle Segment Collision Detection
 * Checks if a circle moving from prevPos to currPos with radiusA intersects
 * a stationary or target circle at targetPos with radiusB.
 */
export function sweptCircleIntersect(
  prevPos: Vector2D,
  currPos: Vector2D,
  radiusA: number,
  targetPos: Vector2D,
  radiusB: number
): boolean {
  const closest = closestPointOnSegment(targetPos, prevPos, currPos);
  const d = dist(closest, targetPos);
  return d <= (radiusA + radiusB);
}
