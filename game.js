import { playSound } from './audio.js';

const GAME_DURATION = 30; // seconds
let gameInterval;
let spawnInterval;
let animationFrameReq;
let isPlaying = false;

let timeRemaining = GAME_DURATION;
let score = 0;
let eggs = [];
const basketEl = document.getElementById('basket');
const gameArea = document.getElementById('game-area');
const timeEl = document.getElementById('time-left');
const scoreEl = document.getElementById('current-score');

let collected = {
    pink: 0,
    red: 0,
    green: 0,
    rainbow: 0,
    golden: 0
};

const EGG_TYPES = [
    { id: 'pink', color: '#ffb6c1', prob: 0.35, points: 10, symbol: '🌸' },
    { id: 'red', color: '#ff6b6b', prob: 0.30, points: 15, symbol: '🔥' },
    { id: 'green', color: '#98fb98', prob: 0.20, points: 20, symbol: '🌿' },
    { id: 'rainbow', color: 'linear-gradient(45deg, #ff0000, #ff7f00, #ffff00, #00ff00, #0000ff)', prob: 0.10, points: 30, symbol: '🌈', isRainbow: true },
    { id: 'golden', color: '#ffd700', prob: 0.05, points: 100, symbol: '✨', isGlow: true }
];

export function startGame(onGameEndCallback) {
    if (isPlaying) return;
    isPlaying = true;
    
    timeRemaining = GAME_DURATION;
    score = 0;
    eggs.forEach(e => e.el.remove());
    eggs = [];
    collected = { pink: 0, red: 0, green: 0, rainbow: 0, golden: 0 };
    
    timeEl.textContent = timeRemaining;
    scoreEl.textContent = score;
    
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('touchmove', onTouchMove, {passive: false});

    gameInterval = setInterval(() => {
        timeRemaining--;
        timeEl.textContent = timeRemaining;
        if (timeRemaining <= 0) {
            endGame(onGameEndCallback);
        }
    }, 1000);
    
    spawnInterval = setInterval(spawnEgg, 600);
    
    lastTime = performance.now();
    animationFrameReq = requestAnimationFrame(gameLoop);
}

function endGame(cb) {
    isPlaying = false;
    clearInterval(gameInterval);
    clearInterval(spawnInterval);
    cancelAnimationFrame(animationFrameReq);
    
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('touchmove', onTouchMove);
    
    if (cb) cb(collected);
}

function onMouseMove(e) {
    if (!isPlaying) return;
    const rect = gameArea.getBoundingClientRect();
    let x = e.clientX - rect.left;
    x = Math.max(25, Math.min(x, rect.width - 25)); 
    basketEl.style.transform = `translateX(${x - 25}px)`; 
}

function onTouchMove(e) {
    if (!isPlaying) return;
    e.preventDefault(); 
    const rect = gameArea.getBoundingClientRect();
    let x = e.touches[0].clientX - rect.left;
    x = Math.max(25, Math.min(x, rect.width - 25));
    basketEl.style.transform = `translateX(${x - 25}px)`;
}

function spawnEgg() {
    const r = Math.random();
    let cumProb = 0;
    let type = EGG_TYPES[0];
    
    for (const t of EGG_TYPES) {
        cumProb += t.prob;
        if (r <= cumProb) {
            type = t;
            break;
        }
    }
    
    const eggEl = document.createElement('div');
    eggEl.className = 'egg';
    if(type.isGlow) eggEl.classList.add('golden-glow');
    
    const inner = document.createElement('div');
    inner.className = 'egg-inner';
    if (type.isRainbow) {
        inner.style.background = type.color;
    } else {
        inner.style.backgroundColor = type.color;
    }
    inner.textContent = type.symbol;
    eggEl.appendChild(inner);
    
    const x = Math.random() * (gameArea.clientWidth - 40);
    eggEl.style.left = `${x}px`;
    eggEl.style.top = `-50px`;
    
    gameArea.appendChild(eggEl);
    
    eggs.push({
        el: eggEl,
        x: x,
        y: -50,
        type: type,
        speed: 200 + Math.random() * 150
    });
}

let lastTime = 0;
function gameLoop(time) {
    if (!isPlaying) return;
    const dt = (time - lastTime) / 1000;
    lastTime = time;
    
    updateEggs(dt);
    
    animationFrameReq = requestAnimationFrame(gameLoop);
}

function updateEggs(dt) {
    const basketRect = basketEl.getBoundingClientRect();
    const gameAreaRect = gameArea.getBoundingClientRect();
    
    for (let i = eggs.length - 1; i >= 0; i--) {
        let egg = eggs[i];
        egg.y += egg.speed * dt;
        egg.el.style.transform = `translateY(${egg.y}px)`;
        
        const eggRect = egg.el.getBoundingClientRect();
        
        if (isColliding(eggRect, basketRect)) {
            score += egg.type.points;
            scoreEl.textContent = score;
            collected[egg.type.id]++;
            if(egg.type.id === 'golden') {
                playSound('golden');
            } else {
                playSound('catch');
            }
            
            egg.el.classList.add('pop');
            setTimeout(() => { if (egg.el.parentElement) egg.el.remove() }, 200);
            eggs.splice(i, 1);
            continue;
        }
        
        if (eggRect.top > gameAreaRect.bottom) {
            egg.el.remove();
            eggs.splice(i, 1);
        }
    }
}

function isColliding(a, b) {
    const tolerance = 15;
    return !(
        ((a.top + a.height - tolerance) < (b.top)) ||
        (a.top > (b.top + b.height - tolerance)) ||
        ((a.left + a.width - tolerance) < b.left) ||
        (a.left > (b.left + b.width - tolerance))
    );
}
