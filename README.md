# 🕹️ Retro Arcade 90 🕹️

A collection of nostalgic web-based arcade games that bring back the glory days of 90s gaming! Two classic games with authentic pixel art graphics, neon colors, and pure arcade action.

![Game Type](https://img.shields.io/badge/Games-2%20Classics-ff00ff)
![Platform](https://img.shields.io/badge/Platform-Web%20Browser-00ff41)
![Era](https://img.shields.io/badge/Era-90s%20Nostalgia-00ffff)

## 🎮 Games Included

### ⚡ Retro Blaster 90
Classic space shooter action! Defend Earth from waves of alien invaders in this Space Invaders-inspired arcade game.
- **Genre**: Space Shooter
- **Controls**: Arrow Keys (Move) + Space (Fire)
- **Features**: Progressive difficulty, multiple enemy types, particle effects

### 🐍 Retro Snake 90
The timeless classic! Eat food, grow longer, and don't bite yourself in this addictive arcade legend.
- **Genre**: Puzzle/Arcade
- **Controls**: Arrow Keys (Change Direction)
- **Features**: Bonus food, level progression, increasing speed

## ✨ Shared Features

- **Pure 90s Aesthetic**: Pixel art graphics, neon colors, and retro scanline effects
- **Progressive Difficulty**: Games get harder as you advance through levels
- **Score System**: Compete against yourself with persistent high score tracking
- **Sound Effects**: Authentic retro beeps and boops using Web Audio API
- **Responsive Design**: Plays on desktop, tablet, and mobile devices
- **No Installation Required**: Runs directly in any modern web browser
- **Keyboard Controls**: Classic arcade-style keyboard controls

## 🚀 How to Play

### Starting the Games
1. Open `index.html` in your web browser to see the game selection menu
2. Click on any game card or "Play Now" button to launch a game
3. Alternatively, you can directly open `blaster.html` or `snake.html`
4. Click the **"START GAME"** button to begin

### Game-Specific Controls

#### ⚡ Retro Blaster 90
- **← → Arrow Keys**: Move your spaceship left and right
- **SPACE**: Fire your laser cannon
- **P**: Pause/Resume the game

**Gameplay:**
- Destroy all alien invaders before they reach your position
- Avoid enemy fire by moving left and right
- Each enemy destroyed adds to your score (higher rows = more points)
- Complete waves to advance to harder levels
- You have 3 lives - don't waste them!

**Scoring:**
- **Top Row Enemies** (Purple): 10 points each
- **Middle Row Enemies** (Pink): 20 points each
- **Bottom Row Enemies** (Orange): 30 points each

#### 🐍 Retro Snake 90
- **Arrow Keys**: Change direction (Up, Down, Left, Right)
- **P**: Pause/Resume the game

**Gameplay:**
- Use arrow keys to guide the snake around the grid
- Eat food (pink squares) to grow longer and gain 10 points
- Eat bonus food (golden stars) for 50 points
- Don't hit the walls or your own tail!
- The snake speeds up every 100 points (new level)

**Tips:**
- Plan your path ahead to avoid trapping yourself
- Bonus food appears randomly - grab it quick!
- The game gets faster with each level

## 🖥️ How to Run Locally

### Option 1: Direct File Opening
1. Download or clone this repository
2. Navigate to the project folder
3. Double-click `index.html` to open in your default browser

### Option 2: Using Python's HTTP Server
```bash
# Python 3.x
python -m http.server 8000

# Python 2.x
python -m SimpleHTTPServer 8000
```
Then navigate to `http://localhost:8000` in your browser

### Option 3: Using Node.js HTTP Server
```bash
# Install http-server globally (one time)
npm install -g http-server

# Run server
http-server -p 8000
```
Then navigate to `http://localhost:8000` in your browser

### Option 4: Using VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 🎨 90s Design Elements

This game captures the essence of 90s gaming through:

- **Pixel-Perfect Graphics**: Crisp, blocky sprites reminiscent of 8-bit and 16-bit era games
- **Neon Color Palette**: Bright cyan, magenta, and green colors on dark backgrounds
- **CRT Scanlines**: Subtle horizontal lines simulating old CRT monitor displays
- **Glowing Text Effects**: Neon glow effects on titles and UI elements
- **Chiptune-Style Audio**: Simple oscillator-based sound effects
- **Arcade Cabinet Aesthetic**: High score tracking and coin-op inspired UI
- **Retro Typography**: Monospace fonts that evoke terminal screens and early computer displays

## 🛠️ Technical Details

### Technologies Used
- **HTML5 Canvas**: For game rendering and graphics
- **Vanilla JavaScript**: Pure JS with no external dependencies
- **Web Audio API**: For generating retro sound effects
- **CSS3**: For styling and visual effects
- **LocalStorage API**: For persistent high score tracking

### Browser Compatibility
Works on all modern browsers that support:
- HTML5 Canvas
- Web Audio API
- ES6 JavaScript
- CSS3

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### File Structure
```
retro-game-test/
├── index.html          # Game selection menu / landing page
├── blaster.html        # Retro Blaster 90 space shooter game
├── snake.html          # Retro Snake 90 arcade game
└── README.md           # This file
```

## 🎯 Game Mechanics

### ⚡ Retro Blaster 90

#### Player
- Moves horizontally along the bottom of the screen
- Fires lasers upward
- Has 3 lives (indicated by hearts in the UI)

#### Enemies
- Move in formation across the screen
- Drop down when reaching screen edges
- Randomly fire bullets at the player
- Come in 3 types with different point values

#### Difficulty Progression
- **Level 1**: Slow-moving enemies, low fire rate
- **Level 2+**: Speed increases by 0.5 per level
- **Fire Rate**: Enemy shooting frequency increases each level
- **No Limit**: Keep playing to see how far you can go!

### 🐍 Retro Snake 90

#### Snake
- Starts with 3 segments
- Grows by 1 segment for each food eaten
- Moves continuously in the current direction
- Cannot reverse direction (no 180-degree turns)

#### Food
- **Normal Food** (Pink): Worth 10 points
- **Bonus Food** (Gold Star): Worth 50 points, appears 20% of the time
- Spawns randomly on the grid (never on the snake)

#### Difficulty Progression
- **Level 1**: Base speed (100ms per move)
- **Every 100 Points**: Speed increases (minimum 50ms)
- **Challenge**: As you grow longer, navigating becomes harder!

## 🏆 Tips & Strategies

### ⚡ Retro Blaster 90
1. **Stay Mobile**: Keep moving to avoid enemy fire
2. **Target Bottom Rows First**: They're worth more points and pose the most immediate threat
3. **Time Your Shots**: You can only have a limited number of bullets on screen
4. **Use the Full Width**: Don't stay in the center - use the whole screen
5. **Watch Enemy Patterns**: Enemies become predictable after observation

### 🐍 Retro Snake 90
1. **Plan Ahead**: Think 2-3 moves in advance
2. **Use the Edges**: Create safe paths along the borders
3. **Don't Chase Your Tail**: Avoid getting trapped in tight spaces
4. **Bonus Food Priority**: Go for gold stars when they appear
5. **Stay Calm**: Speed increases can be managed with careful planning

## 💾 High Score System

Each game has its own high score tracking system that persists in your browser's local storage:
- **Retro Blaster 90**: Track your highest score across all waves
- **Retro Snake 90**: Track your highest score and longest snake

High scores are displayed on the main menu and persist even after closing the browser. Try to beat your personal bests!

## 🎵 Sound Controls

Both games include retro sound effects:

### ⚡ Retro Blaster 90
- Laser fire
- Enemy explosions
- Game over
- Level completion

### 🐍 Retro Snake 90
- Food collection
- Bonus food collection
- Game over
- Level up

Toggle sound on/off using the **"SOUND"** button in each game.

## 🐛 Known Issues

None at this time! If you encounter any bugs, please report them.

## 📝 Credits

**Game Design & Development**: Created as a tribute to classic 90s arcade games

**Inspired By**:
- **Retro Blaster 90**: Space Invaders (1978), Galaga (1981), Galaxian (1979)
- **Retro Snake 90**: Snake (1976), Nokia Snake (1997), Blockade (1976)

**Special Thanks**: To all the arcade game developers of the 80s and 90s who created the games that defined a generation.

## 📜 Version History

### Version 2.0 (2025)
- Added Retro Snake 90 classic arcade game
- Created game selection menu/landing page
- Unified retro aesthetic across both games
- Added back-to-menu navigation
- Individual high score tracking per game

### Version 1.0 (2025)
- Initial release with Retro Blaster 90
- Full game with progressive difficulty
- Sound effects and visual effects
- High score tracking
- Responsive design

## 🎮 Future Enhancements

Potential features for future versions:

### General
- More classic arcade games (Pong, Breakout, Tetris)
- Global leaderboards
- Achievement system
- Custom color themes

### Retro Blaster 90
- Power-ups (shield, rapid fire, multi-shot)
- Boss battles every 5 levels
- Additional enemy types
- Background music tracks
- Mobile touch controls

### Retro Snake 90
- Multiple game modes (walls, no walls, obstacles)
- Different grid sizes
- Multiple snakes (multiplayer)
- Custom speed settings
- Background music tracks

## 🤝 Contributing

This is a standalone nostalgic game project. Feel free to fork and create your own retro gaming experiences!

## 🌟 Enjoy!

Relive the golden age of arcade gaming! Can you beat the high scores? How many levels can you conquer? 

**Ready Player One?** Choose your game and show them who's boss! 👾🐍

---

*Made with 💚 for 90s gaming nostalgia*