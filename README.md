# 🚍 Route 7 Minibus Practice

Drive a 7-metre minibus around a toy city. Take the roundabout, pull into each bus bay, and watch how the wheels and overhangs really move.

**Play now:** https://nadiaska.github.io/bumble-bus/

## How to Play

- **Arrow Keys** or **WASD** - Drive (↑ accelerate, ↓ brake/reverse)
- **← →** - Steer the bus (self-centres when released)
- **Space** - Hard brake
- **H** - Horn
- **P** - Pause
- **Q/E** - Left/right indicator
- **Touch buttons** - For mobile devices

## Your Mission

Navigate the minibus to 8 stops around the city:
1. **Library** - Start at the Library
2. Market
3. Harbour  
4. Hospital
5. Station
6. Museum
7. School
8. Town Hall

At each stop, you must:
- Pull fully into the **yellow bus bay**
- Stop straight (parallel to the kerb)
- Hold still while passengers board

## Scoring

- **Score**: Points for clean stops
- **On board**: Passengers currently on the bus
- **Kerbs**: Count of times you hit the kerb (try to avoid!)
- **Bumps**: Count of collisions with obstacles

## Game Features

✨ **Realistic Bus Physics**
- Front and rear wheels follow different lines (rear cuts inside)
- Body overhangs swing outward on sharp turns
- Watch the steering wheel preview and turning circle
- Realistic roundabout navigation with give-way rules

🎮 **Interactive Controls**
- Keyboard and touch-friendly
- Steering wheel HUD showing current angle
- Minimap in corner
- Tyre track visualization
- Bus-up view option

🌆 **Dynamic City**
- Procedurally generated buildings and trees
- 4 roundabouts (1 large, 3 small)
- Parked cars to navigate around
- Park and water features
- Weather effects (clouds)

## Technical Details

**Bus Specifications**
- Length: 7.0 m (wheelbase 4.3 m)
- Width: 2.1 m
- Front/rear overhang: 1.0 m / 1.7 m
- Max turn angle: 38°
- Turning circle (kerb-to-kerb): ~15.5 m
- Speed limit: 40 km/h

**Technology**
- Vanilla JavaScript (no frameworks)
- HTML5 Canvas for rendering
- Web Audio API for sound
- Fully responsive design
- Works on desktop and mobile

## Local Development

### Requirements
- Any modern browser (Chrome, Firefox, Safari, Edge)
- Python 3+ (for local server, optional)

### Running Locally

**Option 1: Direct file**
```bash
# Just open in browser
open index.html
```

**Option 2: Local server** (recommended for development)
```bash
# Python 3
python -m http.server 8000

# Node.js
npx http-server

# Then visit http://localhost:8000
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **↑** / **W** | Accelerate |
| **↓** / **S** | Brake (then reverse) |
| **←** / **A** | Steer left |
| **→** / **D** | Steer right |
| **Space** | Hard brake |
| **H** | Horn |
| **P** | Pause |
| **Q** | Left indicator |
| **E** | Right indicator |
| **T** | Toggle tyre tracks |
| **C** | Toggle turning circle |
| **X** | Toggle wheel view |
| **V** | Toggle camera rotation |
| **M** | Toggle sound |
| **+/-** | Zoom in/out |
| **R** | Reset to last stop |

## Tips for Success

1. **Approach at an angle** - Like a real bus, turn in later than you would in a car
2. **Watch the rear** - The rear overhang swings out on sharp turns; check for parked cars
3. **Give way at roundabouts** - You must wait for traffic from the right
4. **Roundabout apron** - You can drive over the brick apron for tight turns
5. **Straighten up** - Try to park parallel to the kerb for bonus points
6. **Hold still** - Once parked, hold steady while passengers board
7. **Stop within 30cm** - of the kerb for extra points

## Bonus Points

🌟 Earn bonus points for:
- Signalling towards the kerb when approaching
- Finishing parallel (wheels 0°)
- Stopping within 30cm of the bay kerb
- Smooth driving with no collisions

## Browser Support

- ✅ Chrome/Chromium (88+)
- ✅ Firefox (87+)
- ✅ Safari (14+)
- ✅ Edge (88+)
- ✅ Mobile browsers (iOS Safari, Android Chrome)

## GitHub Pages Deployment

This game is deployed to GitHub Pages. Any push to `master` will update the live version at:
https://nadiaska.github.io/bumble-bus/

## Code Structure

```
index.html          # Main game file (single-file, ~44KB)
Minibus Driving Practice.html  # Backup/original version
README.md           # This file
```

The game is a single self-contained HTML file with:
- 🎨 Embedded CSS styling
- 🎮 Vanilla JavaScript game logic
- 🔊 Web Audio API sounds
- 🎯 HTML5 Canvas 2D rendering

## Future Enhancements

Potential improvements for future versions:
- [ ] Modular refactoring (separate concerns into modules)
- [ ] TypeScript for type safety
- [ ] Automated tests
- [ ] Different difficulty levels
- [ ] Additional cities/maps
- [ ] Multiplayer via WebSockets
- [ ] Save/load game state
- [ ] Level editor
- [ ] Mobile app wrapper

## Credits

Created with ❤️ for bus drivers everywhere.

**Voice**: Cheerful toy town, a patient driving instructor
**Idea**: A top-down play-mat city you steer a little bus around
**Design**: Sunshine-yellow bus, grass green, slate asphalt, coral accents
**Typography**: Baloo 2 font family

## License

This project is part of learning and practice. Feel free to fork, modify, and play!

---

**Happy driving!** 🚍 Remember: smooth steering, early indicators, and patience at roundabouts!
