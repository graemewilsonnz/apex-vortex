import { Game } from '../game/Game';

document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  if (!canvas) {
    throw new Error("Could not find element #game-canvas in DOM");
  }

  const game = new Game(canvas);
  game.start();
});
