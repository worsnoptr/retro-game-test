╔══════════════════════════════════════════════════════════════════════╗
║                         ROBOT TRANSFORMER                            ║
║                    Retro Arcade Action Game                          ║
╔══════════════════════════════════════════════════════════════════════╝

GAME DESCRIPTION
═══════════════
Robot Transformer is a Thexder-inspired action game where you control
a transforming robot exploring dangerous mazes. Switch between robot 
and jet forms to navigate obstacles, battle enemies, and survive as 
long as possible while managing your energy reserves.

CONTROLS
════════
Arrow Keys ........ Move in 8 directions
SPACE ............. Transform between Robot/Jet forms
P ................. Pause/Resume game
ESC ............... Close modals

GAMEPLAY MECHANICS
═════════════════

TRANSFORMATION SYSTEM:
  🤖 ROBOT FORM
     - Speed: Slow (3 units/frame)
     - Weapons: Strong (2 damage)
     - Best for: Combat situations
     - Visual: Magenta square with cyan "eyes"
  
  🚀 JET FORM
     - Speed: Fast (5 units/frame)
     - Weapons: Weak (1 damage)
     - Best for: Exploration and escape
     - Visual: Cyan arrow/triangle shape

ENERGY SYSTEM:
  - Starts at 100, drains continuously (0.05/frame)
  - Game ends when energy reaches 0
  - Collect energy orbs to restore (+20 energy)
  - Transform costs no energy (but requires 10+ to activate)
  - HUD shows energy bar (turns red at 30%)

ENEMIES:
  🔴 CHASE TYPE (Red squares)
     - Actively pursues player
     - Faster and more aggressive
     - Higher HP
  
  🟠 PATROL TYPE (Orange squares)
     - Moves in sine wave patterns
     - Predictable movement
     - Standard HP

WEAPONS:
  - Auto-targets nearest enemy within 300 pixels
  - Automatic firing when enemy in range
  - Fire rate depends on form (Robot: 15%, Jet: 8%)
  - Yellow bullet projectiles

COLLECTIBLES:
  💛 ENERGY ORBS (Pulsing gold circles)
     - Restore 20 energy
     - Award 5 points
     - 30% chance to drop from defeated enemies
     - Spawn randomly throughout level

SCORING:
  - Enemy defeated: +10 points
  - Energy orb collected: +5 points
  - High score saved automatically

DIFFICULTY:
  - Increases every ~10 seconds
  - Enemy spawn rate increases
  - Enemy speed increases by 30%
  - Enemy HP increases by 50%

LEVEL DESIGN
═══════════
  - Side-scrolling world (2400px wide = 3 screens)
  - Camera follows player smoothly
  - Randomly generated wall obstacles
  - Maze-like structure with tight passages
  - Green grid background for retro aesthetic

STRATEGY TIPS
════════════
  1. Use JET form to quickly collect energy orbs
  2. Switch to ROBOT form when surrounded by enemies
  3. Watch your energy bar - don't let it hit zero!
  4. Enemies drop energy orbs - hunt them for survival
  5. Use walls for cover against chase enemies
  6. Transform strategically to balance speed vs firepower

VISUAL STYLE
═══════════
  - Retro CRT monitor aesthetic
  - Green (#00ff41) phosphor glow effects
  - Scanline overlay for authentic look
  - Pixelated rendering (crisp-edges)
  - Particle effects for explosions
  - High contrast neon colors

AUDIO
═════
  - 8-bit style procedural sound effects
  - Transform sound (frequency sweep)
  - Shoot sound (square wave)
  - Hit sound (sawtooth wave)
  - Collect sound (sine tone)
  - Game over sound (descending tones)

TECHNICAL INFO
═════════════
  - Pure HTML5 Canvas game
  - No external dependencies
  - Web Audio API for sound
  - localStorage for high scores
  - 60 FPS target frame rate
  - Standalone single-file game

BROWSER REQUIREMENTS
═══════════════════
  - Modern browser with HTML5 Canvas support
  - Web Audio API support (Chrome, Firefox, Edge, Safari)
  - JavaScript enabled
  - Keyboard for input

FILE INFO
════════
  Game File: thexder.html (32KB)
  Lines: 968
  Language: HTML5 + JavaScript + CSS3
  Dependencies: None

CREDITS
══════
  Game Design & Programming: Custom Implementation
  Inspired by: Classic Thexder gameplay
  Style: Retro Arcade 90 Collection
  Platform: Web Browser

LEGAL
════
  This is an original implementation inspired by classic games.
  All code, graphics, and mechanics are original works.
  No trademarks or copyrighted materials from other games used.

═══════════════════════════════════════════════════════════════════════
                           ENJOY THE GAME!
═══════════════════════════════════════════════════════════════════════
