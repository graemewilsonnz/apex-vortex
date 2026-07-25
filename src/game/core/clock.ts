/**
 * Fixed 60 Hz Simulation Clock
 * Guarantees strict 60 Hz step execution regardless of display refresh rate.
 */
export class GameClock {
  public static readonly FIXED_TIMESTEP: number = 1 / 60; // 0.0166667 s
  private static readonly MAX_ACCUMULATOR: number = 0.25; // 250 ms clamp

  private accumulator: number = 0;
  private lastTime: number = 0;
  private running: boolean = false;
  private tickCount: number = 0;
  private requestFrameId: number | null = null;

  private onStep: (dt: number) => void;
  private onRender: (alpha: number) => void;

  constructor(onStep: (dt: number) => void, onRender: (alpha: number) => void) {
    this.onStep = onStep;
    this.onRender = onRender;
  }

  public start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now() / 1000;
    this.accumulator = 0;
    this.loop();
  }

  public stop(): void {
    this.running = false;
    if (this.requestFrameId !== null) {
      cancelAnimationFrame(this.requestFrameId);
      this.requestFrameId = null;
    }
  }

  /**
   * Directly advances clock by exact step for deterministic testing.
   */
  public stepTicks(count: number): void {
    for (let i = 0; i < count; i++) {
      this.tickCount++;
      this.onStep(GameClock.FIXED_TIMESTEP);
    }
  }

  public getTickCount(): number {
    return this.tickCount;
  }

  private loop = (): void => {
    if (!this.running) return;

    const currentTime = performance.now() / 1000;
    let frameTime = currentTime - this.lastTime;
    this.lastTime = currentTime;

    // Avoid spiral of death
    if (frameTime > GameClock.MAX_ACCUMULATOR) {
      frameTime = GameClock.MAX_ACCUMULATOR;
    }

    this.accumulator += frameTime;

    while (this.accumulator >= GameClock.FIXED_TIMESTEP) {
      this.tickCount++;
      this.onStep(GameClock.FIXED_TIMESTEP);
      this.accumulator -= GameClock.FIXED_TIMESTEP;
    }

    const alpha = this.accumulator / GameClock.FIXED_TIMESTEP;
    this.onRender(alpha);

    this.requestFrameId = requestAnimationFrame(this.loop);
  };
}
