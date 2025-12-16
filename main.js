// Main menu and game selection logic
let currentGame = null;
let soundEnabled = true;

// Audio context for sound effects
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency, duration, type = 'sine') {
    if (!soundEnabled) return;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = frequency;
    oscillator.type = type;
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById('soundStatus').textContent = soundEnabled ? 'ON' : 'OFF';
    const soundStatus2 = document.getElementById('soundStatus2');
    if (soundStatus2) {
        soundStatus2.textContent = soundEnabled ? 'ON' : 'OFF';
    }
}

function selectGame(game) {
    playSound(400, 0.1);
    currentGame = game;
    
    document.getElementById('menuScreen').classList.add('hidden');
    
    if (game === 'blaster') {
        document.getElementById('blasterGame').classList.remove('hidden');
        initBlasterGame();
    } else if (game === 'snake') {
        document.getElementById('snakeGame').classList.remove('hidden');
        initSnakeGame();
    }
}

function returnToMenu() {
    playSound(300, 0.1);
    
    // Stop current game
    if (currentGame === 'blaster') {
        stopBlasterGame();
        document.getElementById('blasterGame').classList.add('hidden');
    } else if (currentGame === 'snake') {
        stopSnakeGame();
        document.getElementById('snakeGame').classList.add('hidden');
    }
    
    currentGame = null;
    document.getElementById('menuScreen').classList.remove('hidden');
    updateMenuHighScores();
}

function returnToMenuFromModal(game) {
    if (game === 'blaster') {
        document.getElementById('blasterGameOverModal').style.display = 'none';
        document.getElementById('blasterGame').classList.add('hidden');
    } else if (game === 'snake') {
        document.getElementById('snakeGameOverModal').style.display = 'none';
        document.getElementById('snakeGame').classList.add('hidden');
    }
    
    currentGame = null;
    document.getElementById('menuScreen').classList.remove('hidden');
    updateMenuHighScores();
}

function updateMenuHighScores() {
    const blasterHighScore = localStorage.getItem('retroBlasterHighScore') || 0;
    const snakeHighScore = localStorage.getItem('neonSnakeHighScore') || 0;
    
    document.getElementById('blasterHighScore').textContent = blasterHighScore;
    document.getElementById('snakeHighScore').textContent = snakeHighScore;
}

// Initialize menu on load
window.addEventListener('load', () => {
    updateMenuHighScores();
});
