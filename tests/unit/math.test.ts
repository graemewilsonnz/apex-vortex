import { describe, expect, it } from 'vitest';
import { Mulberry32PRNG } from '../../src/game/core/rng';
import { angleDiff, normalizeAngle, polarToCartesian, sweptCircleIntersect } from '../../src/game/core/geometry';

describe('Math & PRNG Core Module', () => {
  it('Mulberry32 PRNG provides deterministic floating point sequences', () => {
    const prng1 = new Mulberry32PRNG(1337);
    const seq1 = [prng1.nextFloat(), prng1.nextFloat(), prng1.nextFloat()];

    const prng2 = new Mulberry32PRNG(1337);
    const seq2 = [prng2.nextFloat(), prng2.nextFloat(), prng2.nextFloat()];

    expect(seq1).toEqual(seq2);
    expect(seq1[0]).toBeGreaterThanOrEqual(0);
    expect(seq1[0]).toBeLessThan(1);
  });

  it('Normalizes angles correctly to [0, 2π)', () => {
    expect(normalizeAngle(Math.PI * 3)).toBeCloseTo(Math.PI);
    expect(normalizeAngle(-Math.PI / 2)).toBeCloseTo((3 * Math.PI) / 2);
  });

  it('Calculates shortest angle difference in [-π, π]', () => {
    expect(angleDiff(0, Math.PI / 2)).toBeCloseTo(Math.PI / 2);
    expect(angleDiff(Math.PI / 2, 0)).toBeCloseTo(-Math.PI / 2);
  });

  it('Converts polar to cartesian coordinates', () => {
    const center = { x: 500, y: 500 };
    const pos = polarToCartesian(100, 0, center);
    expect(pos.x).toBeCloseTo(600);
    expect(pos.y).toBeCloseTo(500);
  });

  it('Swept circle collision correctly detects high-speed bullet tunneling', () => {
    const prevPos = { x: 100, y: 500 };
    const currPos = { x: 700, y: 500 }; // Fast bullet jumped 600 units across frame
    const radiusA = 4;

    const targetPos = { x: 400, y: 500 }; // Target sits right in path
    const radiusB = 15;

    const hit = sweptCircleIntersect(prevPos, currPos, radiusA, targetPos, radiusB);
    expect(hit).toBe(true);
  });
});
