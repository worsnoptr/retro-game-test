// Neon Snake Game Logic
const snakeCanvas = document.getElementById('snakeCanvas');
const snakeCtx = snakeCanvas.getContext('2d');

// Game state
let snakeGameState = 'start'; // start, playing, paused, gameOver
let snakeScore = 0;
let snakeLevel = 1;
let snakeHighScore = localStorage.getItem('neonSnakeHighScore') || 0;
let snakeAnimationId;
let snakeGameSpeed = 100; // milliseconds per frame
let snakeLastFrameTime = 0;

// Grid settings
const snakeGridSize = 20;
const snakeTileCount = snakeCanvas.width / snakeGridSize;

// Snake
let snake = [
    { x: 10, y: 10 }
];
let snakeDirection = { x: 1, y: 0 };
let snakeNextDirection = { x: 1, y: 0 };

// Food
let snakeFood = { x: 15, y: 15 };

// Stars background
let snakeStars = [];
for (let i = 0; i < 100; i++) {
    snakeStars.push({
        x: Math.random() * snakeCanvas.width,
        y: Math.random() * snakeCanvas.height,
        size: Math.random() * 2,
        speed: Math.random() * 0.3 + 0.05
    });
}

// Particles for effects
let snakeParticles = [];

// Keyboard state
const snakeKeys = {};

// Sound effects
function snakeEatSound() {
    playSound(600, 0.1, 'sine');
}

function snakeGameOverSound() {
    setTimeout(() => playSound(200, 0.1), 0);
    setTimeout(() => playSound(150, 0.1), 100);
    setTimeout(() => playSound(100, 0.3), 200);
}

function snakeLevelUpSound() {
    setTimeout(() => playSound(400, 0.1), 0);
    setTimeout(() => playSound(500, 0.1), 100);
    setTimeout(() => playSound(600, 0.2), 200);
}

// Event listeners
document.addEventListener('keydown', (e) => {
    if (currentGame !== 'snake') return;
    
    snakeKeys[e.key] = true;
    
    if (snakeGameState === 'playing') {
        if (e.key === 'ArrowUp' && snakeDirection.y === 0) {
            e.preventDefault();
            snakeNextDirection = { x: 0, y: -1 };
        } else if (e.key === 'ArrowDown' && snakeDirection.y === 0) {
            e.preventDefault();
            snakeNextDirection = { x: 0, y: 1 };
        } else if (e.key === 'ArrowLeft' && snakeDirection.x === 0) {
            e.preventDefault();
            snakeNextDirection = { x: -1, y: 0 };
        } else if (e.key === 'ArrowRight' && snakeDirection.x === 0) {
            e.preventDefault();
            snakeNextDirection = { x: 1, y: 0 };
        }
    }
    
    if (e.key === 'p' || e.key === 'P') {
        e.preventDefault();
        if (snakeGameState === 'playing') {
            snakeGameState = 'paused';
        } else if (snakeGameState === 'paused') {
            snakeGameState = 'playing';
            snakeLastFrameTime = performance.now();
            snakeGameLoop(snakeLastFrameTime);
        }
    }
});

document.addEventListener('keyup', (e) => {
    if (currentGame !== 'snake') return;
    snakeKeys[e.key] = false;
});

// Draw functions
function drawSnakeStars() {
    snakeStars.forEach(star => {
        snakeCtx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.5})`;
        snakeCtx.fillRect(star.x, star.y, star.size, star.size);
        
        star.y += star.speed;
        if (star.y > snakeCanvas.height) {
            star.y = 0;
            star.x = Math.random() * snakeCanvas.width;
        }
    });
}

function drawSnake() {
    snake.forEach((segment, index) => {
        if (index === 0) {
            // Head - brighter
            snakeCtx.fillStyle = '#00ff41';
            snakeCtx.shadowBlur = 15;
            snakeCtx.shadowColor = '#00ff41';
        } else {
            // Body - gradient effect
            const brightness = 255 - (index * 3);
            snakeCtx.fillStyle = `rgb(0, ${brightness}, 65)`;
            snakeCtx.shadowBlur = 10;
            snakeCtx.shadowColor = '#00ff41';
        }
        
        snakeCtx.fillRect(
            segment.x * snakeGridSize + 2,
            segment.y * snakeGridSize + 2,
            snakeGridSize - 4,
            snakeGridSize - 4
        );
    });
    snakeCtx.shadowBlur = 0;
}

function drawSnakeFood() {
    snakeCtx.fillStyle = '#ff00ff';
    snakeCtx.shadowBlur = 20;
    snakeCtx.shadowColor = '#ff00ff';
    snakeCtx.fillRect(
        snakeFood.x * snakeGridSize + 4,
        snakeFood.y * snakeGridSize + 4,
        snakeGridSize - 8,
        snakeGridSize - 8
    );
    
    // Add pulsing effect
    snakeCtx.strokeStyle = '#ff00ff';
    snakeCtx.lineWidth = 2;
    const pulse = Math.sin(Date.now() / 200) * 2 + 2;
    snakeCtx.strokeRect(
        snakeFood.x * snakeGridSize + pulse,
        snakeFood.y * snakeGridSize + pulse,
        snakeGridSize - pulse * 2,
        snakeGridSize - pulse * 2
    );
    snakeCtx.shadowBlur = 0;
}

function drawSnakeGrid() {
    snakeCtx.strokeStyle = 'rgba(0, 255, 65, 0.1)';
    snakeCtx.lineWidth = 1;
    
    for (let i = 0; i <= snakeTileCount; i++) {
        snakeCtx.beginPath();
        snakeCtx.moveTo(i * snakeGridSize, 0);
        snakeCtx.lineTo(i * snakeGridSize, snakeCanvas.height);
        snakeCtx.stroke();
        
        snakeCtx.beginPath();
        snakeCtx.moveTo(0, i * snakeGridSize);
        snakeCtx.lineTo(snakeCanvas.width, i * snakeGridSize);
        snakeCtx.stroke();
    }
}

function drawSnakeParticles() {
    snakeParticles.forEach((particle, index) => {
        snakeCtx.fillStyle = particle.color;
        snakeCtx.shadowBlur = 10;
        snakeCtx.shadowColor = particle.color;
        snakeCtx.fillRect(particle.x, particle.y, particle.size, particle.size);
        
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life--;
        
        if (particle.life <= 0) {
            snakeParticles.splice(index, 1);
        }
    });
    snakeCtx.shadowBlur = 0;
}

function createSnakeParticles(x, y, color) {
    for (let i = 0; i < 10; i++) {
        snakeParticles.push({
            x: x * snakeGridSize + snakeGridSize / 2,
            y: y * snakeGridSize + snakeGridSize / 2,
            vx: (Math.random() - 0.5) * 4,
            vy: (Math.random() - 0.5) * 4,
            size: Math.random() * 4 + 2,
            color: color,
            life: 30
        });
    }
}

// Game logic
function updateSnake() {
    snakeDirection = snakeNextDirection;
    
    const head = { 
        x: snake[0].x + snakeDirection.x, 
        y: snake[0].y + snakeDirection.y 
    };
    
    // Check wall collision
    if (head.x < 0 || head.x >= snakeTileCount || head.y < 0 || head.y >= snakeTileCount) {
        endSnakeGame();
        return;
    }
    
    // Check self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            endSnakeGame();
            return;
        }
    }
    
    snake.unshift(head);
    
    // Check food collision
    if (head.x === snakeFood.x && head.y === snakeFood.y) {
        snakeScore += 10;
        updateSnakeScore();
        snakeEatSound();
        createSnakeParticles(snakeFood.x, snakeFood.y, '#ff00ff');
        placeSnakeFood();
        
        // Level up every 50 points
        if (snakeScore % 50 === 0 && snakeScore > 0) {
            snakeLevel++;
            snakeGameSpeed = Math.max(50, snakeGameSpeed - 10);
            updateSnakeLevel();
            snakeLevelUpSound();
        }
    } else {
        snake.pop();
    }
    
    updateSnakeLength();
}

function placeSnakeFood() {
    let validPosition = false;
    
    while (!validPosition) {
        snakeFood = {
            x: Math.floor(Math.random() * snakeTileCount),
            y: Math.floor(Math.random() * snakeTileCount)
        };
        
        validPosition = true;
        for (let segment of snake) {
            if (segment.x === snakeFood.x && segment.y === snakeFood.y) {
                validPosition = false;
                break;
            }
        }
    }
}

function updateSnakeScore() {
    document.getElementById('snakeScore').textContent = snakeScore;
}

function updateSnakeLevel() {
    document.getElementById('snakeLevel').textContent = snakeLevel;
}

function updateSnakeLength() {
    document.getElementById('snakeLength').textContent = snake.length;
}

function startSnakeGame() {
    if (snakeGameState === 'playing') return;
    
    snakeGameState = 'playing';
    snakeScore = 0;
    snakeLevel = 1;
    snakeGameSpeed = 100;
    
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    snakeDirection = { x: 1, y: 0 };
    snakeNextDirection = { x: 1, y: 0 };
    snakeParticles = [];
    
    updateSnakeScore();
    updateSnakeLevel();
    updateSnakeLength();
    
    placeSnakeFood();
    snakeLastFrameTime = performance.now();
    snakeGameLoop(snakeLastFrameTime);
}

function endSnakeGame() {
    snakeGameState = 'gameOver';
    cancelAnimationFrame(snakeAnimationId);
    
    if (snakeScore > snakeHighScore) {
        snakeHighScore = snakeScore;
        localStorage.setItem('neonSnakeHighScore', snakeHighScore);
    }
    
    document.getElementById('snakeFinalScore').textContent = snakeScore;
    document.getElementById('snakeHighScoreModal').textContent = snakeHighScore;
    document.getElementById('snakeGameOverModal').style.display = 'flex';
    
    snakeGameOverSound();
}

function restartSnakeGame() {
    document.getElementById('snakeGameOverModal').style.display = 'none';
    startSnakeGame();
}

function stopSnakeGame() {
    snakeGameState = 'start';
    cancelAnimationFrame(snakeAnimationId);
}

function drawSnakePauseScreen() {
    snakeCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    
    snakeCtx.font = '48px Courier New';
    snakeCtx.fillStyle = '#ff00ff';
    snakeCtx.textAlign = 'center';
    snakeCtx.fillText('PAUSED', snakeCanvas.width / 2, snakeCanvas.height / 2);
    
    snakeCtx.font = '24px Courier New';
    snakeCtx.fillStyle = '#00ffff';
    snakeCtx.fillText('Press P to Resume', snakeCanvas.width / 2, snakeCanvas.height / 2 + 50);
}

function drawSnakeStartScreen() {
    snakeCtx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    
    snakeCtx.font = '36px Courier New';
    snakeCtx.fillStyle = '#00ff41';
    snakeCtx.textAlign = 'center';
    snakeCtx.fillText('READY TO SLITHER?', snakeCanvas.width / 2, snakeCanvas.height / 2 - 50);
    
    snakeCtx.font = '24px Courier New';
    snakeCtx.fillStyle = '#ff00ff';
    snakeCtx.fillText('Click START GAME to Begin', snakeCanvas.width / 2, snakeCanvas.height / 2 + 20);
    
    snakeCtx.font = '18px Courier New';
    snakeCtx.fillStyle = '#00ffff';
    snakeCtx.fillText('High Score: ' + snakeHighScore, snakeCanvas.width / 2, snakeCanvas.height / 2 + 60);
}

function snakeGameLoop(currentTime) {
    if (snakeGameState !== 'playing') return;
    
    const deltaTime = currentTime - snakeLastFrameTime;
    
    if (deltaTime >= snakeGameSpeed) {
        snakeLastFrameTime = currentTime;
        
        snakeCtx.fillStyle = '#0a0a1a';
        snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
        
        drawSnakeStars();
        drawSnakeGrid();
        drawSnakeFood();
        drawSnake();
        drawSnakeParticles();
        
        updateSnake();
    } else {
        snakeCtx.fillStyle = '#0a0a1a';
        snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
        
        drawSnakeStars();
        drawSnakeGrid();
        drawSnakeFood();
        drawSnake();
        drawSnakeParticles();
    }
    
    snakeAnimationId = requestAnimationFrame(snakeGameLoop);
}

function renderSnakeStartOrPause() {
    snakeCtx.fillStyle = '#0a0a1a';
    snakeCtx.fillRect(0, 0, snakeCanvas.width, snakeCanvas.height);
    drawSnakeStars();
    drawSnakeGrid();
    
    if (snakeGameState === 'start') {
        drawSnakeStartScreen();
    } else if (snakeGameState === 'paused') {
        drawSnakeFood();
        drawSnake();
        drawSnakePauseScreen();
    }
    
    if (currentGame === 'snake') {
        requestAnimationFrame(renderSnakeStartOrPause);
    }
}

// Initial render when game is selected
function initSnakeGame() {
    renderSnakeStartOrPause();
}
