// Audio System for The Recovering World
let windAudio;
let musicAudio;

export function initAudio() {
    windAudio = document.getElementById('audio-wind');
    musicAudio = document.getElementById('audio-music');
    
    // Set volumes
    if(windAudio) windAudio.volume = 0.4;
    if(musicAudio) musicAudio.volume = 0.6;
    
    playWind();
    playMusic();
}

export function playWind() {
    if (windAudio) {
        // Play method returns a promise, handle it gracefully
        windAudio.play().catch(e => console.log("Audio play blocked by browser until user interaction.", e));
    }
}

export function playMusic() {
    if (musicAudio) {
        musicAudio.play().catch(e => console.log("Audio play blocked.", e));
    }
}

export function playClick() {
    // Generate a simple click sound using Web Audio API so we don't need highly specific asset files
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(800, audioCtx.currentTime); // High pitched click
        oscillator.frequency.exponentialRampToValueAtTime(10, audioCtx.currentTime + 0.1);

        gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
        console.warn("Web Audio API not supported", e);
    }
}
