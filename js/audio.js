// Audio/Sound system
let audioContext = null;

// Play a sound with configurable parameters
export const playSound = (frequency, duration, type = 'sine', volume = 0.08, frequency2) => {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    
    if (audioContext.state === 'suspended') {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    const now = audioContext.currentTime;

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    
    if (frequency2) {
      oscillator.frequency.exponentialRampToValueAtTime(frequency2, now + duration);
    }

    gainNode.gain.setValueAtTime(volume, now);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(gainNode).connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  } catch (e) {
    console.warn('Audio error:', e);
  }
};

// Sound presets
export const sounds = {
  indicatorToggle: () => {
    playSound(1500, 0.03, 'square', 0.02);
  },
  
  indicatorBlink: (on) => {
    playSound(on ? 1700 : 1200, 0.025, 'square', 0.015);
  },
  
  reverseBeep: () => {
    playSound(1000, 0.18, 'square', 0.03);
  },
  
  doorOpen: () => {
    playSound(660, 0.12);
  },
  
  stopComplete: () => {
    playSound(880, 0.25);
    setTimeout(() => playSound(1320, 0.35), 160);
  },
  
  gameStart: () => {
    playSound(520, 0.05);
  },
  
  horn: () => {
    playSound(392, 0.35, 'sawtooth', 0.05);
    playSound(494, 0.35, 'sawtooth', 0.05);
  },
  
  bumpWall: () => {
    playSound(120, 0.25, 'square', 0.12, 45);
  },
  
  kerbStrike: () => {
    playSound(240, 0.08, 'square', 0.14);
    playSound(140, 0.12, 'triangle', 0.1, 80);
  }
};

// Master volume control
export const setMasterVolume = (level) => {
  // This would require a master gain node in the future
  // For now, volume is controlled in individual sound calls
};

// Initialize audio system
export const initAudio = () => {
  try {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    console.warn('Web Audio API not supported:', e);
  }
};
