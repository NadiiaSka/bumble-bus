# Bumble Bus - Code Architecture

This document describes the modular structure of the Minibus Driving Practice game.

## Directory Structure

```
BusDriver/
├── index.html          # Main HTML entry point
├── styles.css          # All game styles (extracted from HTML)
├── Minibus Driving Practice.html  # Original monolithic version (kept for reference)
│
├── js/                 # Game modules
│   ├── game.js         # Main game class & game loop
│   ├── physics.js      # Vehicle physics simulation (TODO)
│   ├── render.js       # Canvas drawing & rendering (TODO)
│   ├── input.js        # Keyboard & touch input handling
│   ├── audio.js        # Sound effects system
│   ├── constants.js    # All game constants & configuration
│   ├── utils.js        # Helper functions
│   └── world.js        # World generation & collision (TODO)
│
└── README.md           # Project documentation
```

## Module Descriptions

### constants.js
Central location for all game configuration:
- World dimensions (WW, WH)
- Road & intersection dimensions (HW, SW, FR, etc.)
- Bus dimensions and properties
- Roundabout coordinates (main + 4 small)
- Bus stops location and routes
- Color palettes
- Collision mask scaling

**Usage:**
```javascript
import { BUS, STOPS, RB } from './constants.js';
```

### utils.js
Shared utility functions:
- `$()` - DOM element getter
- `rng()` - Seeded random number generator
- `getRB()`, `isRB()` - Roundabout detection
- `rr()` - Draw rounded rectangle
- `disc()` - Draw circle/disc
- `toW()` - Convert to world coordinates
- Helper functions for distance, angles, etc.

**Usage:**
```javascript
import { $, rng, getRB, rr, disc } from './utils.js';
```

### audio.js
Sound effects management:
- `playSound()` - Play arbitrary waveform
- `sounds` - Preset sounds (horn, beep, kerb strike, etc.)
- `initAudio()` - Initialize Web Audio API

**Usage:**
```javascript
import { sounds, playSound } from './audio.js';
sounds.horn();
sounds.kerbStrike();
```

### input.js
Keyboard & touch input handling:
- `InputManager` class - Tracks key states
- Supports both keyboard and touch buttons
- Remappable key bindings

**Usage:**
```javascript
import { InputManager } from './input.js';
const input = new InputManager();
if (input.isPressed('up')) { /* accelerate */ }
```

### game.js
Main game controller:
- `Game` class - Orchestrates everything
- Game state management
- Game loop
- UI event handlers

**Usage:**
```javascript
// Auto-initializes on page load
// window.game is globally available
```

### physics.js (TODO)
Vehicle physics simulation:
- Steering dynamics
- Acceleration/braking
- Collision detection
- Track position history

### render.js (TODO)
Canvas rendering:
- World generation
- Collision mask building
- Car drawing
- HUD updates
- Trail rendering

### world.js (TODO)
World generation:
- City layout
- Building placement
- Tree generation
- Road network

## Migration Notes

The original `Minibus Driving Practice.html` contained ~2000 lines in a single file. The modular version:

1. **Separates concerns** - Each module handles one responsibility
2. **Improves maintainability** - Easier to find and modify features
3. **Enables testing** - Each module can be tested independently
4. **Supports collaboration** - Multiple developers can work on different modules
5. **Reduces bundle size** - Unused code can be tree-shaken

## Development Workflow

### Adding a new feature

1. **Identify which module** it belongs in (or create new module)
2. **Add constants** to `constants.js` if needed
3. **Implement logic** in the appropriate module
4. **Export symbols** that other modules need
5. **Import in game.js** or the module that uses it
6. **Test in browser** - Webpack dev server or simple file server

### Adding a new option/toggle

1. Add to `constants.js` → `DEFAULT_OPTIONS`
2. Add button in `index.html` with `data-opt` attribute
3. Handler automatically in `game.js` via `toggleOption()`
4. Use `this.opt.myOption` in game logic

### Adding a new sound

1. Create function in `audio.js` → `sounds` object
2. Call from game logic: `sounds.mySound()`
3. Example: `kerbStrike()` plays two frequencies

## Performance Considerations

- **Canvas rendering** - Direct context API, no abstractions
- **Input polling** - Minimal overhead, keybindings via object lookup
- **Audio** - Web Audio API with oscillators (8KB minified)
- **Bundle size** - Modular structure keeps size under 50KB

## Future Enhancements

- [ ] Add TypeScript for type safety
- [ ] Add Jest tests for utils, constants
- [ ] Add Vite for development & building
- [ ] Mobile-first responsive design
- [ ] Multiplayer via WebSockets
- [ ] Save/load game state
- [ ] Level editor
- [ ] Mobile app wrapper (Cordova/Capacitor)

## Running the Game

### Direct File
```bash
# Simply open index.html in browser
open index.html
```

### Local Dev Server
```bash
# Python 3
python -m http.server 8000

# Node
npx http-server

# Then visit http://localhost:8000
```

### GitHub Pages
1. Enable Pages in repo settings
2. Set source to `master` branch, `/root` folder
3. Available at: `https://nadiaska.github.io/bumble-bus/`

## Browser Support

- Chrome/Edge: Full support
- Firefox: Full support  
- Safari: Full support
- Mobile browsers: Touch controls available

Requires:
- ES6 modules (supported in all modern browsers)
- Web Audio API (for sound)
- Canvas 2D API
