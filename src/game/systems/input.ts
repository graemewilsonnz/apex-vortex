export interface InputState {
  moveLeft: boolean;
  moveRight: boolean;
  fire: boolean;
  bombRequested: boolean;
  dashRequested: boolean;
  pointerAngle: number | null; // Mouse/touch angle relative to center
}

export class InputManager {
  private keys: Set<string> = new Set();
  private mouseAngle: number | null = null;
  private bombTriggered: boolean = false;
  private dashTriggered: boolean = false;
  private canvasElement: HTMLCanvasElement | null = null;

  constructor() {
    this.attachListeners();
  }

  public bindCanvas(canvas: HTMLCanvasElement): void {
    this.canvasElement = canvas;
    this.attachCanvasListeners();
  }

  public poll(): InputState {
    const moveLeft = this.keys.has('KeyA') || this.keys.has('ArrowLeft');
    const moveRight = this.keys.has('KeyD') || this.keys.has('ArrowRight');
    const fire = this.keys.has('Space') || this.keys.has('KeyW') || this.keys.has('ArrowUp') || this.keys.has('MouseDownLeft');

    const bomb = this.bombTriggered || this.keys.has('KeyB') || this.keys.has('KeyC');
    const dash = this.dashTriggered || this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    // Reset single-frame triggers
    this.bombTriggered = false;
    this.dashTriggered = false;

    return {
      moveLeft,
      moveRight,
      fire,
      bombRequested: bomb,
      dashRequested: dash,
      pointerAngle: this.mouseAngle,
    };
  }

  private attachListeners(): void {
    window.addEventListener('keydown', (e) => {
      // Prevent scrolling for space and arrow keys
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }

      // Keyboard steering overrides mouse tracking
      if (['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(e.code)) {
        this.mouseAngle = null;
      }

      if (e.code === 'KeyB' || e.code === 'KeyC') {
        this.bombTriggered = true;
      }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        this.dashTriggered = true;
      }
      this.keys.add(e.code);
    });

    window.addEventListener('keyup', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        e.preventDefault();
      }
      this.keys.delete(e.code);
    });
  }

  private attachCanvasListeners(): void {
    if (!this.canvasElement) return;

    this.canvasElement.addEventListener('mousemove', (e) => {
      this.updateMouseAngle(e.clientX, e.clientY);
    });

    this.canvasElement.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this.keys.add('MouseDownLeft');
      } else if (e.button === 1) {
        e.preventDefault();
        this.dashTriggered = true;
      }
    });

    this.canvasElement.addEventListener('mouseup', (e) => {
      if (e.button === 0) {
        this.keys.delete('MouseDownLeft');
      }
    });

    this.canvasElement.addEventListener('contextmenu', (e) => e.preventDefault());

    // Touch support
    this.canvasElement.addEventListener('touchstart', (e) => {
      const touch = e.touches[0];
      if (touch) {
        this.updateMouseAngle(touch.clientX, touch.clientY);
        this.keys.add('MouseDownLeft');
      }
    });

    this.canvasElement.addEventListener('touchmove', (e) => {
      const touch = e.touches[0];
      if (touch) {
        this.updateMouseAngle(touch.clientX, touch.clientY);
      }
    });

    this.canvasElement.addEventListener('touchend', () => {
      this.keys.delete('MouseDownLeft');
      this.mouseAngle = null;
    });
  }

  private updateMouseAngle(clientX: number, clientY: number): void {
    if (!this.canvasElement) return;
    const rect = this.canvasElement.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    this.mouseAngle = Math.atan2(dy, dx);
  }
}
