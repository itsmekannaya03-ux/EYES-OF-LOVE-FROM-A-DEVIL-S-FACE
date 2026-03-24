import { initAudio, playWind, playMusic, playClick } from './systems/Audio.js';

class Game {
    constructor() {
        this.state = {
            isPlaying: false,
            currentPhase: 'title'
        };

        // UI Elements
        this.ui = {
            btnStart: document.getElementById('btn-start'),
            btnSettings: document.getElementById('btn-settings'),
            btnCredits: document.getElementById('btn-credits'),
            btnExit: document.getElementById('btn-exit'),
            titleScreen: document.getElementById('title-screen'),
            gameUI: document.getElementById('game-ui')
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.createWindParticles();
        console.log("The Recovering World - Engine Initialized");
    }

    bindEvents() {
        this.ui.btnStart.addEventListener('click', () => {
            playClick();       // Play interaction sound
            initAudio();       // Start music and wind
            this.startGame();
        });

        // Add dummy click sounds to other buttons
        [this.ui.btnSettings, this.ui.btnCredits, this.ui.btnExit].forEach(btn => {
            btn.addEventListener('click', () => playClick());
        });
    }

    createWindParticles() {
        const container = document.getElementById('particles');
        for (let i = 0; i < 50; i++) {
            let p = document.createElement('div');
            p.classList.add('particle');
            
            // Randomize position, size, and animation delay
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = Math.random() * 100 + 'vh';
            
            p.style.width = p.style.height = (Math.random() * 4 + 1) + 'px';
            p.style.animationDelay = (Math.random() * 8) + 's';
            p.style.animationDuration = (Math.random() * 4 + 4) + 's';
            
            container.appendChild(p);
        }
    }

    startGame() {
        // Fade out title screen, fade in game UI
        this.ui.titleScreen.classList.remove('active');
        
        setTimeout(() => {
            this.ui.titleScreen.classList.add('hidden');
            this.ui.gameUI.classList.remove('hidden');
            
            // For now, in Phase 1, we just show the base UI over the background.
            // In Phase 2, this is where we launch the 2D/3D world engine.
            setTimeout(() => {
                this.ui.gameUI.classList.add('active');
            }, 100);
            
        }, 2000); // Wait for the CSS fade transition
    }
}

// Start Game Engine on load
window.onload = () => {
    window.GameEngine = new Game();
};
