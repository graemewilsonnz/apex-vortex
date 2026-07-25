import { GAME_CONFIG } from './config';
import { GameClock } from './core/clock';
import { createInitialGameState, GameState } from './state';
import { audioEngine } from './audio/AudioEngine';
import { InputManager } from './systems/input';
import { updatePlayerSystem } from './systems/player';
import { updateWeaponsSystem } from './systems/weapons';
import { updateEnemiesSystem } from './systems/enemies';
import { updateFormationsSystem } from './systems/formations';
import { updateBossSystem } from './systems/boss';
import { spawnWaveContent } from './systems/spawning';
import { updateCollisionSystem } from './systems/collision';
import { updateScoringSystem } from './systems/scoring';
import { updateProgressionSystem } from './systems/progression';
import { updateLifecycleSystem } from './systems/lifecycle';
import { CanvasRenderer } from './render/CanvasRenderer';
import { ScoreTable } from './persistence/scoreTable';

export class Game {
  private state: GameState;
  private clock: GameClock;
  private input: InputManager;
  private renderer: CanvasRenderer;

  constructor(canvas: HTMLCanvasElement) {
    this.state = createInitialGameState();
    this.input = new InputManager();
    this.input.bindCanvas(canvas);
    this.renderer = new CanvasRenderer(canvas);

    this.clock = new GameClock(
      (dt) => this.step(dt),
      (alpha) => this.render(alpha)
    );

    window.addEventListener('resize', () => {
      this.renderer.resize();
    });
  }

  public start(): void {
    audioEngine.init();
    this.clock.start();
    this.showTitleScreen();
  }

  public stop(): void {
    this.clock.stop();
    audioEngine.stopMusicPulse();
  }

  public getState(): Readonly<GameState> {
    return this.state;
  }

  private startNewGame(): void {
    audioEngine.resume();
    this.state = createInitialGameState();
    this.state.phase = 'PLAYING';
    spawnWaveContent(this.state);
    audioEngine.setSectorTempo(1);
    audioEngine.startMusicPulse();
    this.hideOverlay();
  }

  private step(dt: number): void {
    const inputState = this.input.poll();

    if (this.state.phase === 'PLAYING' || this.state.phase === 'BOSS_INTRO') {
      updatePlayerSystem(this.state, inputState, dt);
      updateWeaponsSystem(this.state, inputState, dt);
      updateEnemiesSystem(this.state, dt);
      updateFormationsSystem(this.state, dt);
      updateBossSystem(this.state, dt);
      updateCollisionSystem(this.state);
      updateScoringSystem(this.state, dt);
      updateProgressionSystem(this.state, dt);
      updateLifecycleSystem(this.state, inputState, dt);
    } else if (this.state.phase === 'GAME_OVER' || this.state.phase === 'VICTORY') {
      this.showGameOverScreen();
    }
  }

  private render(_alpha: number): void {
    this.renderer.render(this.state, GAME_CONFIG.FIXED_DT);
  }

  private showTitleScreen(): void {
    const overlay = document.getElementById('ui-overlay');
    const content = document.getElementById('overlay-content');
    const btn = document.getElementById('overlay-btn');

    if (overlay && content && btn) {
      overlay.classList.remove('hidden');
      const topScores = ScoreTable.getTopScores();
      let scoreHtml = '<ul class="score-list">';
      topScores.forEach((s, i) => {
        scoreHtml += `<li class="score-item"><span class="score-rank">#${i + 1}</span> <span class="score-initials">${s.initials}</span> <span>${s.score.toLocaleString()} PTS</span></li>`;
      });
      scoreHtml += '</ul>';

      content.innerHTML = `
        <p style="margin-bottom: 1rem; color: #a0c0d0;">Defend the perimeter ring. Fire inward toward the singularity.</p>
        <h3 style="color: var(--solar-gold); margin-top: 1rem;">HIGH SCORE LEDGER</h3>
        ${scoreHtml}
      `;

      btn.textContent = 'ENGAGE VORTEX';
      btn.onclick = () => this.startNewGame();
    }
  }

  private showGameOverScreen(): void {
    const overlay = document.getElementById('ui-overlay');
    const content = document.getElementById('overlay-content');
    const btn = document.getElementById('overlay-btn');

    if (overlay && content && btn) {
      overlay.classList.remove('hidden');
      const isWin = this.state.phase === 'VICTORY';
      const title = isWin ? 'CAMPAIGN COMPLETE' : 'PROTOCOL TERMINATED';

      const finalScore = this.state.player.score;
      const sweeps = this.state.scoreAccount.formationSweeps;
      const acc = this.state.player.shotsFired > 0 ? Math.round((this.state.player.shotsHit / this.state.player.shotsFired) * 100) : 0;

      content.innerHTML = `
        <h2 style="color: ${isWin ? 'var(--emerald-green)' : 'var(--crimson-red)'}; margin-bottom: 1rem;">${title}</h2>
        <p style="font-size: 1.4rem; color: var(--solar-gold); font-weight: bold;">FINAL SCORE: ${finalScore.toLocaleString()}</p>
        <div style="margin: 1rem 0; text-align: left; font-size: 0.9rem; line-height: 1.6;">
          <p>Sector Reached: ${this.state.sector}</p>
          <p>Wave Reached: ${this.state.wave}</p>
          <p>Formation Sweeps: ${sweeps}</p>
          <p>Shot Accuracy: ${acc}%</p>
        </div>
      `;

      btn.textContent = 'RETRY PROTOCOL';
      btn.onclick = () => this.startNewGame();
    }
  }

  private hideOverlay(): void {
    const overlay = document.getElementById('ui-overlay');
    if (overlay) {
      overlay.classList.add('hidden');
    }
  }
}
