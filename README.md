# ⚡ Retro Arcade Collection ⚡

A nostalgic web-based arcade game collection that brings back the glory days of 90s gaming! Choose between two classic retro games, each with authentic pixel art graphics, neon colors, and retro scanline effects.

![Game Type](https://img.shields.io/badge/Type-Arcade%20Collection-ff00ff)
![Platform](https://img.shields.io/badge/Platform-Web%20Browser-00ff41)
![Era](https://img.shields.io/badge/Era-90s%20Nostalgia-00ffff)

## 🎮 Available Games

### 🚀 RETRO BLASTER 90
Classic space shooter! Defend Earth from waves of pixelated alien invaders in this browser-based tribute to classic arcade shooters like Space Invaders and Galaga.

**Features:**
- Progressive difficulty with faster enemies each level
- 3 lives to survive the alien onslaught
- Multiple enemy types with different point values
- Enemy fire you must dodge

### 🐍 NEON SNAKE
Retro snake action! Guide your glowing neon snake to eat food and grow longer. Don't hit the walls or bite yourself!

**Features:**
- Progressive difficulty with increasing speed
- Grid-based movement system
- Glowing food with pulsing effects
- Score increases with snake length

## 🎮 Game Features

- **Game Selection Menu**: Choose between two classic arcade games
- **Pure 90s Aesthetic**: Pixel art graphics, neon colors, and retro scanline effects
- **Classic Arcade Gameplay**: Both games feature authentic retro mechanics
- **Progressive Difficulty**: Games get harder as you advance
- **Score System**: Compete against yourself with persistent high score tracking for each game
- **Sound Effects**: Authentic retro beeps and boops using Web Audio API
- **Responsive Design**: Plays on desktop, tablet, and mobile devices
- **No Installation Required**: Runs directly in any modern web browser
- **Keyboard Controls**: Classic arcade-style keyboard controls
- **Easy Navigation**: Return to menu from any game to switch between games

## 🚀 How to Play

### Starting the Games
1. Open `index.html` in your web browser
2. You'll see the **RETRO ARCADE** main menu
3. Click on either game card to select:
   - **RETRO BLASTER 90** (Space Shooter)
   - **NEON SNAKE** (Snake Game)
4. Click the **"START GAME"** button to begin playing
5. Use the **"← MENU"** button in the top-left to return to game selection

### Controls - Retro Blaster 90
- **← → Arrow Keys**: Move your spaceship left and right
- **SPACE**: Fire your laser cannon
- **P**: Pause/Resume the game

### Controls - Neon Snake
- **Arrow Keys (↑ ↓ ← →)**: Change snake direction
- **P**: Pause/Resume the game

### Gameplay - Retro Blaster 90
- Destroy all alien invaders before they reach your position
- Avoid enemy fire by moving left and right
- Each enemy destroyed adds to your score (higher rows = more points)
- Complete waves to advance to harder levels
- You have 3 lives - don't waste them!

### Gameplay - Neon Snake
- Use arrow keys to guide your snake around the grid
- Eat the glowing pink food to grow longer and gain points
- Don't hit the walls or your own tail
- Speed increases every 50 points (level up!)
- Try to achieve the highest score possible

### Scoring - Retro Blaster 90
- **Top Row Enemies** (Purple): 10 points each
- **Middle Row Enemies** (Pink): 20 points each
- **Bottom Row Enemies** (Orange): 30 points each

### Scoring - Neon Snake
- **Each Food Item**: 10 points
- **Level Up**: Every 50 points (speed increases)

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
├── index.html          # Main HTML structure and styles
├── main.js             # Game selection and menu logic
├── blaster-game.js     # Retro Blaster 90 game logic
├── snake-game.js       # Neon Snake game logic
└── README.md           # This file
```

## 🎯 Game Mechanics

### Retro Blaster 90 - Player
- Moves horizontally along the bottom of the screen
- Fires lasers upward
- Has 3 lives (indicated by hearts in the UI)

### Retro Blaster 90 - Enemies
- Move in formation across the screen
- Drop down when reaching screen edges
- Randomly fire bullets at the player
- Come in 3 types with different point values

### Retro Blaster 90 - Difficulty Progression
- **Level 1**: Slow-moving enemies, low fire rate
- **Level 2+**: Speed increases by 0.5 per level
- **Fire Rate**: Enemy shooting frequency increases each level
- **No Limit**: Keep playing to see how far you can go!

### Neon Snake - Mechanics
- Snake starts with 3 segments
- Grows by 1 segment for each food eaten
- Movement is grid-based (20x20 pixel cells)
- Direction changes are queued to prevent reverse movement

### Neon Snake - Difficulty Progression
- **Speed Increase**: Every 50 points, game speed increases
- **Starting Speed**: 100ms per move
- **Maximum Speed**: 50ms per move
- **Challenge**: Longer snake = harder to avoid yourself!

## 🏆 Tips & Strategies

### Retro Blaster 90
1. **Stay Mobile**: Keep moving to avoid enemy fire
2. **Target Bottom Rows First**: They're worth more points and pose the most immediate threat
3. **Time Your Shots**: You can only have a limited number of bullets on screen
4. **Use the Full Width**: Don't stay in the center - use the whole screen
5. **Watch Enemy Patterns**: Enemies become predictable after observation

### Neon Snake
1. **Plan Ahead**: Think several moves ahead to avoid trapping yourself
2. **Use the Edges**: Create a spiral pattern around the edges for maximum space
3. **Don't Rush**: Take your time at lower levels to learn the controls
4. **Center Strategy**: Try to keep the snake's path near the center for more escape options

## 💾 High Score System

Each game maintains its own high score, automatically saved in your browser's local storage. Try to beat your personal best in both games! The high scores persist even after closing the browser.

- **Retro Blaster 90**: Tracks highest score across all play sessions
- **Neon Snake**: Tracks highest score across all play sessions

## 🎵 Sound Controls

Both games include retro sound effects:

**Retro Blaster 90:**
- Laser fire
- Enemy explosions
- Game over
- Level completion

**Neon Snake:**
- Food collection
- Game over
- Level up

Toggle sound on/off using the **"SOUND"** button below each game canvas.

## 🐛 Known Issues

None at this time! If you encounter any bugs, please report them.

## 📝 Credits

**Game Design & Development**: Created as a tribute to classic 90s arcade games

**Retro Blaster 90 Inspired By**:
- Space Invaders (1978) - Taito
- Galaga (1981) - Namco
- Galaxian (1979) - Namco

**Neon Snake Inspired By**:
- Snake (1976) - Gremlin
- Nokia Snake (1997) - Nokia
- Blockade (1976) - Gremlin

**Special Thanks**: To all the arcade game developers of the 80s and 90s who created the games that defined a generation.

## 📜 Version History

### Version 2.0 (2025)
- Added game selection menu
- Added Neon Snake game
- Separate high score tracking for each game
- Return to menu functionality
- Modular JavaScript structure

### Version 1.0 (2025)
- Initial release with Retro Blaster 90
- Full game with progressive difficulty
- Sound effects and visual effects
- High score tracking
- Responsive design

## 🎮 Future Enhancements

Potential features for future versions:

**For Both Games:**
- Background music tracks
- Mobile touch controls
- More visual effects and animations
- Additional retro game additions (Pong, Breakout, etc.)

**For Retro Blaster 90:**
- Power-ups (shield, rapid fire, multi-shot)
- Boss battles every 5 levels
- Additional enemy types

**For Neon Snake:**
- Obstacles on the playing field
- Different food types with bonus points
- Time-limited power-ups

## 🤝 Contributing

This is a standalone nostalgic game project. Feel free to fork and create your own retro gaming experiences!

## 🌟 Enjoy!

Relive the golden age of arcade gaming! Choose your game and see how high you can score!

**Ready Player One?** Select your game and let the retro fun begin! 🎮👾🐍

---

*Made with 💚 for 90s gaming nostalgia*