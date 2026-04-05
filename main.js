import { startGame } from './game.js';
import { showResults } from './results.js';
import { initAudio, toggleAudio, playSound } from './audio.js';

document.addEventListener('DOMContentLoaded', () => {
    const landingScreen = document.getElementById('landing-screen');
    const gameScreen = document.getElementById('game-screen');
    const resultScreen = document.getElementById('result-screen');
    const startBtn = document.getElementById('start-btn');
    const playAgainBtn = document.getElementById('play-again-btn');
    const toggleSoundBtn = document.getElementById('toggle-sound');

    // Create background floating particles
    createParticles();

    startBtn.addEventListener('click', () => {
        initAudio(); 
        switchScreen(landingScreen, gameScreen);
        startGame(onGameEnd);
    });

    playAgainBtn.addEventListener('click', () => {
        switchScreen(resultScreen, gameScreen);
        
        // Reset results UI state
        document.getElementById('analyzing-state').className = 'state-active';
        document.getElementById('final-results').className = 'state-hidden';
        document.getElementById('special-message').classList.add('hidden');
        document.getElementById('cracking-egg').classList.remove('cracked');
        
        startGame(onGameEnd);
    });

    toggleSoundBtn.addEventListener('click', () => {
        const isMuted = toggleAudio();
        toggleSoundBtn.textContent = isMuted ? '🔇' : '🔊';
    });

    function onGameEnd(collectedEggs) {
        switchScreen(gameScreen, resultScreen);
        playSound('gameover');
        showResults(collectedEggs);
    }

    function switchScreen(from, to) {
        from.classList.remove('active');
        to.classList.add('active');
    }
    
    function createParticles() {
        const container = document.getElementById('bg-particles');
        for(let i=0; i<25; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = Math.random() * 100 + 'vh';
            p.style.animationDuration = (Math.random() * 10 + 10) + 's';
            p.style.animationDelay = '-' + (Math.random() * 10) + 's';
            
            // Randomly give them pastel colors
            const colors = ['rgba(255,182,193,0.4)', 'rgba(173,216,230,0.4)', 'rgba(152,251,152,0.4)', 'rgba(255,255,224,0.4)'];
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            container.appendChild(p);
        }
    }
});
