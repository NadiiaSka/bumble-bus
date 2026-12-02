// Main game module
import { $, rng } from './utils.js';
import { DEFAULT_OPTIONS } from './constants.js';
import { InputManager } from './input.js';
import { initAudio, sounds, playSound } from './audio.js';

export class Game {
  constructor() {
    this.canvas = $('cv');
    this.ctx = this.canvas.getContext('2d');
    this.wheelCanvas = $('wheel');
    this.wheelCtx = this.wheelCanvas.getContext('2d');
    this.miniCanvas = $('mini');
    this.miniCtx = this.miniCanvas.getContext('2d');

    this.inputManager = new InputManager();
    initAudio();

    // Game state
    this.car = { x: 420, y: 700, th: 0, v: 0, steer: 0 };
    this.cam = { x: 0, y: 0, r: -Math.PI / 2 };
    
    this.opt = { ...DEFAULT_OPTIONS };
    this.zoom = 1.5;
    this.side = 1;

    // Game progress
    this.cur = 0;
    this.score = 0;
    this.onboard = 0;
    this.kerbs = 0;
    this.bumps = 0;
    this.legK = 0;
    this.legB = 0;
    this.wasKerb = false;
    this.lastHit = -9;
    this.dockT = 0;
    this.board = null;
    this.ind = 0;
    this.indArm = false;
    this.lastInd = { '-1': -99, '1': -99 };

    // Timing
    this.t = 0;
    this.paused = false;
    this.started = false;
    this.shake = 0;
    this.speedT = 0;
    this.lastPen = -99;
    this.beepT = 0;
    this.lastPose = null;
    this.blinkOn = false;

    // Tracks for drawing
    this.tracks = [[], [], [], [], [], [], [], []];
    this.lastTr = null;
    this.logs = [];

    this.setupUI();
    this.setupResizeObserver();
    this.startGameLoop();
  }

  setupUI() {
    // Start button
    $('go').onclick = () => this.start();

    // Top bar buttons
    document.querySelectorAll('[data-opt]').forEach(btn => {
      btn.onclick = () => this.toggleOption(btn.dataset.opt);
    });

    $('zin').onclick = () => this.zoomBy(1.15);
    $('zout').onclick = () => this.zoomBy(1 / 1.15);
    $('clr').onclick = () => this.clearTracks();
    $('sideBtn').onclick = () => this.toggleSide();
    $('rst').onclick = () => this.reset();
  }

  setupResizeObserver() {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const resizeCanvas = () => {
      this.canvas.width = this.canvas.clientWidth * dpr;
      this.canvas.height = this.canvas.clientHeight * dpr;
    };
    
    const observer = new ResizeObserver(resizeCanvas);
    observer.observe(this.canvas);
    resizeCanvas();
  }

  toggleOption(option) {
    this.opt[option] = !this.opt[option];
    const btn = document.querySelector(`[data-opt="${option}"]`);
    if (btn) {
      btn.setAttribute('aria-pressed', this.opt[option]);
    }
  }

  zoomBy(factor) {
    this.zoom *= factor;
  }

  clearTracks() {
    this.tracks = this.tracks.map(() => []);
    this.lastTr = null;
  }

  toggleSide() {
    this.side = this.side === 1 ? -1 : 1;
    $('sideBtn').textContent = `Driving on the ${this.side === 1 ? 'left' : 'right'}`;
  }

  reset() {
    this.cur = Math.max(0, this.logs.length - 1);
    if (this.lastPose) {
      Object.assign(this.car, this.lastPose, { v: 0, steer: 0 });
    }
    this.clearTracks();
  }

  start() {
    this.started = true;
    this.paused = false;
    $('intro').classList.add('off');
    sounds.gameStart();
  }

  startGameLoop() {
    let lastTime = performance.now();

    const gameLoop = (currentTime) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      if (!this.paused && this.started) {
        this.update(dt);
      }
      this.draw(dt);

      requestAnimationFrame(gameLoop);
    };

    requestAnimationFrame(gameLoop);
  }

  update(dt) {
    // TODO: Implement physics and game logic
    // This will be called from physics.js
  }

  draw(dt) {
    // TODO: Implement render logic
    // This will be called from render.js
  }
}

// Initialize game on page load
document.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});
