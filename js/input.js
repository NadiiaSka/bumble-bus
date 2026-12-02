// Input handling - keyboard and touch
export class InputManager {
  constructor() {
    this.keys = {};
    this.setupKeyboardInput();
    this.setupTouchInput();
  }

  setupKeyboardInput() {
    const keyMap = {
      'ArrowUp': 'up',
      'ArrowDown': 'down',
      'ArrowLeft': 'left',
      'ArrowRight': 'right',
      'w': 'up',
      'W': 'up',
      's': 'down',
      'S': 'down',
      'a': 'left',
      'A': 'left',
      'd': 'right',
      'D': 'right',
      ' ': 'hb', // hard brake
      'h': 'h', // horn
      'H': 'h',
      'p': 'p', // pause
      'P': 'p',
      'q': 'q', // left indicator
      'Q': 'q',
      'e': 'e', // right indicator
      'E': 'e',
      'r': 'r', // reset
      'R': 'r',
      't': 't', // toggle tracks
      'T': 't',
      'c': 'c', // toggle circle
      'C': 'c',
      'v': 'v', // toggle rot/view
      'V': 'v',
      'x': 'x', // toggle wheels
      'X': 'x',
      'm': 'm', // toggle sound
      'M': 'm',
      '+': '+', // zoom in
      '=': '+',
      '-': '-'  // zoom out
    };

    document.addEventListener('keydown', (e) => {
      const key = keyMap[e.key];
      if (key) {
        this.keys[key] = true;
        e.preventDefault();
      }
    });

    document.addEventListener('keyup', (e) => {
      const key = keyMap[e.key];
      if (key) {
        this.keys[key] = false;
        e.preventDefault();
      }
    });
  }

  setupTouchInput() {
    const leftButtons = document.querySelectorAll('#tl button');
    const rightButtons = document.querySelectorAll('#tr button');

    leftButtons.forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        const dir = btn.dataset.k;
        this.keys[dir] = true;
        e.preventDefault();
      });
      btn.addEventListener('pointerup', (e) => {
        const dir = btn.dataset.k;
        this.keys[dir] = false;
        e.preventDefault();
      });
    });

    rightButtons.forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        const dir = btn.textContent.includes('Go') ? 'up' : 'down';
        this.keys[dir] = true;
        e.preventDefault();
      });
      btn.addEventListener('pointerup', (e) => {
        const dir = btn.textContent.includes('Go') ? 'up' : 'down';
        this.keys[dir] = false;
        e.preventDefault();
      });
    });
  }

  isPressed(key) {
    return this.keys[key] || false;
  }

  getState() {
    return {
      up: this.isPressed('up'),
      down: this.isPressed('down'),
      left: this.isPressed('left'),
      right: this.isPressed('right'),
      hb: this.isPressed('hb'),
      h: this.isPressed('h'),
      p: this.isPressed('p'),
      q: this.isPressed('q'),
      e: this.isPressed('e'),
      r: this.isPressed('r'),
      t: this.isPressed('t'),
      c: this.isPressed('c'),
      v: this.isPressed('v'),
      x: this.isPressed('x'),
      m: this.isPressed('m'),
      '+': this.isPressed('+'),
      '-': this.isPressed('-')
    };
  }
}
