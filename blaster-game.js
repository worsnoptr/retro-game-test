// Retro Blaster 90 Game Logic
const blasterCanvas = document.getElementById('blasterCanvas');
const blasterCtx = blasterCanvas.getContext('2d');

// Game state
let blasterGameState = 'start'; // start, playing, paused, gameOver
let blasterScore = 0;
let blasterLevel = 1;
let blasterLives = 3;
let blasterHighScore = localStorage.getItem('retroBlasterHighScore') || 0;
let blasterAnimationId;

// Player
const blasterPlayer = {
    x: blasterCanvas.width / 2 - 20,
    y: blasterCanvas.height - 60,
    width: 40,
    height: 40,
    speed: 5,
    dx: 0
};

// Bullets
let blasterBullets = [];
const blasterBulletSpeed = 7;
const blasterBulletWidth = 4;
const blasterBulletHeight = 15;

// Enemies
let blasterEnemies = [];
const blasterEnemyRows = 3;
const blasterEnemyCols = 8;
const blasterEnemyWidth = 35;
const blasterEnemyHeight = 35;
const blasterEnemyPadding = 15;
let blasterEnemySpeed = 1;
let blasterEnemyDirection = 1;
let blasterEnemyDropDistance = 30;

// Enemy bullets
let blasterEnemyBullets = [];
let blasterEnemyShootChance = 0.002;

// Particles for explosions
let blasterParticles = [];

// Stars background
let blasterStars = [];
for (let i = 0; i < 100; i++) {
    blasterStars.push({
        x: Math.random() * blasterCanvas.width,
        y: Math.random() * blasterCanvas.height,
        size: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1
    });
}

// Keyboard state
const blasterKeys = {};

// Sound effects
function shootSound() {
    playSound(200, 0.1, 'square');
}

function explosionSound() {
    playSound(100, 0.2, 'sawtooth');
}

function gameOverSound() {
    setTimeout(() => playSound(200, 0.1), 0);
    setTimeout(() => playSound(150, 0.1), 100);
    setTimeout(() => playSound(100, 0.3), 200);
}

function levelUpSound() {
    setTimeout(() => playSound(400, 0.1), 0);
    setTimeout(() => playSound(500, 0.1), 100);
    setTimeout(() => playSound(600, 0.2), 200);
}

// Event listeners
document.addEventListener('keydown', (e) => {
    if (currentGame !== 'blaster') return;
    
    blasterKeys[e.key] = true;
    
    if (e.key === ' ' && blasterGameState === 'playing') {
        e.preventDefault();
        blasterShoot();
    }
    
    if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        if (blasterGameState === 'playing') {
            blasterGameState = 'paused';
        } else if (blasterGameState === 'paused') {
            blasterGameState = 'playing';
            blasterGameLoop();
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (currentGame !== 'blaster') return;
    blasterKeys[e.key] = false;
});

// Initialize enemies
function createBlasterEnemies() {
    blasterEnemies = [];
    const startY = 50;
    const startX = 50;
    
    for (let row = 0; row < blasterEnemyRows; row++) {
        for (let col = 0; col < blasterEnemyCols; col++) {
            blasterEnemies.push({
                x: startX + col * (blasterEnemyWidth + blasterEnemyPadding),
                y: startY + row * (blasterEnemyHeight + blasterEnemyPadding),
                width: blasterEnemyWidth,
                height: blasterEnemyHeight,
                alive: true,
                type: row
            });
        }
    }
}

// Draw functions
function drawBlasterStars() {
    blasterStars.forEach(star => {
        blasterCtx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.5})`;
        blasterCtx.fillRect(star.x, star.y, star.size, star.size);
        
        star.y += star.speed;
        if (star.y > blasterCanvas.height) {
            star.y = 0;
            star.x = Math.random() * blasterCanvas.width;
        }
    });
}

function drawBlasterPlayer() {
    blasterCtx.fillStyle = '#00ff41';
    blasterCtx.fillRect(blasterPlayer.x + 15, blasterPlayer.y + 10, 10, 25);
    
    blasterCtx.fillStyle = '#00ffff';
    blasterCtx.fillRect(blasterPlayer.x, blasterPlayer.y + 20, 40, 8);
    
    blasterCtx.fillStyle = '#ff00ff';
    blasterCtx.fillRect(blasterPlayer.x + 15, blasterPlayer.y + 5, 10, 10);
    
    blasterCtx.fillStyle = '#ffff00';
    blasterCtx.fillRect(blasterPlayer.x + 10, blasterPlayer.y + 35, 5, 5);
    blasterCtx.fillRect(blasterPlayer.x + 25, blasterPlayer.y + 35, 5, 5);
}

function drawBlasterEnemies() {
    blasterEnemies.forEach(enemy => {
        if (!enemy.alive) return;
        
        const colors = ['#ff00ff', '#ff0066', '#ff6600'];
        blasterCtx.fillStyle = colors[enemy.type];
        
        blasterCtx.fillRect(enemy.x + 5, enemy.y, 25, 10);
        blasterCtx.fillRect(enemy.x, enemy.y + 10, 35, 15);
        blasterCtx.fillRect(enemy.x + 5, enemy.y + 25, 7, 10);
        blasterCtx.fillRect(enemy.x + 23, enemy.y + 25, 7, 10);
        
        blasterCtx.fillStyle = '#00ff41';
        blasterCtx.fillRect(enemy.x + 10, enemy.y + 12, 5, 5);
        blasterCtx.fillRect(enemy.x + 20, enemy.y + 12, 5, 5);
    });
}

function drawBlasterBullets() {
    blasterCtx.fillStyle = '#00ff41';
    blasterBullets.forEach(bullet => {
        blasterCtx.fillRect(bullet.x, bullet.y, blasterBulletWidth, blasterBulletHeight);
    });
    
    blasterCtx.fillStyle = '#ff0066';
    blasterEnemyBullets.forEach(bullet => {
        blasterCtx.fillRect(bullet.x, bullet.y, blasterBulletWidth, blasterBulletHeight);
    });
}

function drawBlasterParticles() {
    blasterParticles.forEach((particle, index) => {
        blasterCtx.fillStyle = particle.color;
        blasterCtx.fillRect(particle.x, particle.y, particle.size, particle.size);
        
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;
        
        if (particle.life <= 0) {
            blasterParticles.splice(index, 1);
        }
    });
}

function createBlasterExplosion(x, y, color) {
    for (let i = 0; i < 15; i++) {
        blasterParticles.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            size: Math.random() * 3 + 1,
            color: color,
            life: 30
        });
    }
}

// Game logic
function updateBlasterPlayer() {
    if (blasterKeys['ArrowLeft'] && blasterPlayer.x > 0) {
        blasterPlayer.x -= blasterPlayer.speed;
    }
    if (blasterKeys['ArrowRight'] && blasterPlayer.x < blasterCanvas.width - blasterPlayer.width) {
        blasterPlayer.x += blasterPlayer.speed;
    }
}

function blasterShoot() {
    blasterBullets.push({
        x: blasterPlayer.x + blasterPlayer.width / 2 - blasterBulletWidth / 2,
        y: blasterPlayer.y,
        width: blasterBulletWidth,
        height: blasterBulletHeight
    });
    shootSound();
}

function updateBlasterBullets() {
    blasterBullets = blasterBullets.filter(bullet => {
        bullet.y -= blasterBulletSpeed;
        return bullet.y > -blasterBulletHeight;
    });
    
    blasterEnemyBullets = blasterEnemyBullets.filter(bullet => {
        bullet.y += blasterBulletSpeed - 2;
        return bullet.y < blasterCanvas.height;
    });
}

function updateBlasterEnemies() {
    let shouldMoveDown = false;
    
    blasterEnemies.forEach(enemy => {
        if (!enemy.alive) return;
        
        enemy.x += blasterEnemySpeed * blasterEnemyDirection;
        
        if (enemy.x <= 0 || enemy.x + enemy.width >= blasterCanvas.width) {
            shouldMoveDown = true;
        }
    });
    
    if (shouldMoveDown) {
        blasterEnemyDirection *= -1;
        blasterEnemies.forEach(enemy => {
            if (enemy.alive) {
                enemy.y += blasterEnemyDropDistance;
            }
        });
    }
    
    blasterEnemies.forEach(enemy => {
        if (enemy.alive && Math.random() < blasterEnemyShootChance) {
            blasterEnemyBullets.push({
                x: enemy.x + enemy.width / 2 - blasterBulletWidth / 2,
                y: enemy.y + enemy.height,
                width: blasterBulletWidth,
                height: blasterBulletHeight
            });
        }
    });
}

function checkBlasterCollisions() {
    blasterBullets.forEach((bullet, bulletIndex) => {
        blasterEnemies.forEach((enemy, enemyIndex) => {
            if (enemy.alive &&
                bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y) {
                
                enemy.alive = false;
                blasterBullets.splice(bulletIndex, 1);
                blasterScore += (3 - enemy.type) * 10;
                updateBlasterScore();
                explosionSound();
                createBlasterExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#ff00ff');
            }
        });
    });
    
    blasterEnemyBullets.forEach((bullet, bulletIndex) => {
        if (bullet.x < blasterPlayer.x + blasterPlayer.width &&
            bullet.x + bullet.width > blasterPlayer.x &&
            bullet.y < blasterPlayer.y + blasterPlayer.height &&
            bullet.y + bullet.height > blasterPlayer.y) {
            
            blasterEnemyBullets.splice(bulletIndex, 1);
            blasterLives--;
            updateBlasterLives();
            explosionSound();
            createBlasterExplosion(blasterPlayer.x + blasterPlayer.width / 2, blasterPlayer.y + blasterPlayer.height / 2, '#00ff41');
            
            if (blasterLives <= 0) {
                endBlasterGame();
            }
        }
    });
    
    const aliveEnemies = blasterEnemies.filter(e => e.alive);
    if (aliveEnemies.length === 0) {
        nextBlasterLevel();
    }
    
    blasterEnemies.forEach(enemy => {
        if (enemy.alive && enemy.y + enemy.height >= blasterPlayer.y) {
            endBlasterGame();
        }
    });
}

function nextBlasterLevel() {
    blasterLevel++;
    blasterEnemySpeed += 0.5;
    blasterEnemyShootChance += 0.0005;
    updateBlasterLevel();
    createBlasterEnemies();
    blasterBullets = [];
    blasterEnemyBullets = [];
    levelUpSound();
}

function updateBlasterScore() {
    document.getElementById('blasterScore').textContent = blasterScore;
}

function updateBlasterLevel() {
    document.getElementById('blasterLevel').textContent = blasterLevel;
}

function updateBlasterLives() {
    document.getElementById('blasterLives').textContent = '❤'.repeat(blasterLives);
}

function startBlasterGame() {
    if (blasterGameState === 'playing') return;
    
    blasterGameState = 'playing';
    blasterScore = 0;
    blasterLevel = 1;
    blasterLives = 3;
    blasterEnemySpeed = 1;
    blasterEnemyShootChance = 0.002;
    
    blasterPlayer.x = blasterCanvas.width / 2 - 20;
    blasterPlayer.y = blasterCanvas.height - 60;
    
    blasterBullets = [];
    blasterEnemyBullets = [];
    blasterParticles = [];
    
    updateBlasterScore();
    updateBlasterLevel();
    updateBlasterLives();
    
    createBlasterEnemies();
    blasterGameLoop();
}

function endBlasterGame() {
    blasterGameState = 'gameOver';
    cancelAnimationFrame(blasterAnimationId);
    
    if (blasterScore > blasterHighScore) {
        blasterHighScore = blasterScore;
        localStorage.setItem('retroBlasterHighScore', blasterHighScore);
    }
    
    document.getElementById('blasterFinalScore').textContent = blasterScore;
    document.getElementById('blasterHighScoreModal').textContent = blasterHighScore;
    document.getElementById('blasterGameOverModal').style.display = 'flex';
    
    gameOverSound();
}

function restartBlasterGame() {
    document.getElementById('blasterGameOverModal').style.display = 'none';
    startBlasterGame();
}

function stopBlasterGame() {
    blasterGameState = 'start';
    cancelAnimationFrame(blasterAnimationId);
}

function drawBlasterPauseScreen() {
    blasterCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    blasterCtx.fillRect(0, 0, blasterCanvas.width, blasterCanvas.height);
    
    blasterCtx.font = '48px Courier New';
    blasterCtx.fillStyle = '#ff00ff';
    blasterCtx.textAlign = 'center';
    blasterCtx.fillText('PAUSED', blasterCanvas.width / 2, blasterCanvas.height / 2);
    
    blasterCtx.font = '24px Courier New';
    blasterCtx.fillStyle = '#00ffff';
    blasterCtx.fillText('Press P to Resume', blasterCanvas.width / 2, blasterCanvas.height / 2 + 50);
}

function drawBlasterStartScreen() {
    blasterCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    blasterCtx.fillRect(0, 0, blasterCanvas.width, blasterCanvas.height);
    
    blasterCtx.font = '36px Courier New';
    blasterCtx.fillStyle = '#00ff41';
    blasterCtx.textAlign = 'center';
    blasterCtx.fillText('READY PLAYER ONE?', blasterCanvas.width / 2, blasterCanvas.height / 2 - 50);
    
    blasterCtx.font = '24px Courier New';
    blasterCtx.fillStyle = '#ff00ff';
    blasterCtx.fillText('Click START GAME to Begin', blasterCanvas.width / 2, blasterCanvas.height / 2 + 20);
    
    blasterCtx.font = '18px Courier New';
    blasterCtx.fillStyle = '#00ffff';
    blasterCtx.fillText('High Score: ' + blasterHighScore, blasterCanvas.width / 2, blasterCanvas.height / 2 + 60);
}

function blasterGameLoop() {
    if (blasterGameState !== 'playing') return;
    
    blasterCtx.fillStyle = '#0a0a1a';
    blasterCtx.fillRect(0, 0, blasterCanvas.width, blasterCanvas.height);
    
    drawBlasterStars();
    drawBlasterPlayer();
    drawBlasterEnemies();
    drawBlasterBullets();
    drawBlasterParticles();
    
    updateBlasterPlayer();
    updateBlasterBullets();
    updateBlasterEnemies();
    checkBlasterCollisions();
    
    blasterAnimationId = requestAnimationFrame(blasterGameLoop);
}

function renderBlasterStartOrPause() {
    blasterCtx.fillStyle = '#0a0a1a';
    blasterCtx.fillRect(0, 0, blasterCanvas.width, blasterCanvas.height);
    drawBlasterStars();
    
    if (blasterGameState === 'start') {
        drawBlasterStartScreen();
    } else if (blasterGameState === 'paused') {
        drawBlasterPlayer();
        drawBlasterEnemies();
        drawBlasterBullets();
        drawBlasterPauseScreen();
    }
    
    if (currentGame === 'blaster') {
        requestAnimationFrame(renderBlasterStartOrPause);
    }
}

// Initial render when game is selected
function initBlasterGame() {
    renderBlasterStartOrPause();
}
