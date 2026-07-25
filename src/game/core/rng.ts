/**
 * Mulberry32 Seeded Pseudo-Random Number Generator (PRNG)
 * Guarantees 100% deterministic gameplay runs across all platforms.
 */
export class Mulberry32PRNG {
  private state: number;

  constructor(seed: number = 1337) {
    this.state = seed >>> 0;
  }

  /**
   * Sets the 32-bit seed.
   */
  public setSeed(seed: number): void {
    this.state = seed >>> 0;
  }

  /**
   * Returns state snapshot for replay or saving.
   */
  public getState(): number {
    return this.state;
  }

  /**
   * Restores state snapshot.
   */
  public setState(state: number): void {
    this.state = state >>> 0;
  }

  /**
   * Generates next float in range [0, 1).
   */
  public nextFloat(): number {
    let t = (this.state += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /**
   * Generates next integer in range [min, max] inclusive.
   */
  public nextInt(min: number, max: number): number {
    const f = this.nextFloat();
    return Math.floor(f * (max - min + 1)) + min;
  }

  /**
   * Generates next angle in radians [0, 2π).
   */
  public nextAngle(): number {
    return this.nextFloat() * Math.PI * 2;
  }

  /**
   * Chooses a random element from an array.
   */
  public choice<T>(items: readonly T[]): T {
    if (items.length === 0) {
      throw new Error("Cannot choose from empty array");
    }
    const index = Math.floor(this.nextFloat() * items.length);
    const item = items[index];
    if (item === undefined) {
      throw new Error("Indexed item is undefined");
    }
    return item;
  }
}
