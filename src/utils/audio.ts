/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

let audioCtx: AudioContext | null = null;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch((err) => console.warn('Could not resume audio context:', err));
  }
  return audioCtx;
}

// Global unlock touch/click listener
export function unlockAudio() {
  try {
    const ctx = getAudioContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        console.log('AudioContext unlocked successfully');
      });
    }
  } catch (e) {
    console.warn('Audio unlock failed:', e);
  }
}


// 1. Tactile Click Sound (for haptic audio tick)
export function playTactileClick() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.exponentialRampToValueAtTime(100, now + 0.04);
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  } catch (e) {
    console.error('Audio tick failed:', e);
  }
}

// 2. Play 10 Different Cyber Synth Sounds
export function playCyberSynth(index: number) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.18, now);
    masterGain.connect(ctx.destination);

    switch (index) {
      case 0: {
        // Gamer Bruh Slide
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.4);
        oscGain.gain.setValueAtTime(0.3, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.45);
        break;
      }
      case 1: {
        // Laser Zap
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(1800, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.25);
        oscGain.gain.setValueAtTime(0.2, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }
      case 2: {
        // Access Granted Chime
        const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.07);
          oscGain.gain.setValueAtTime(0, now);
          oscGain.gain.linearRampToValueAtTime(0.15, now + i * 0.07 + 0.02);
          oscGain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.07 + 0.5);
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start(now + i * 0.07);
          osc.stop(now + i * 0.07 + 0.55);
        });
        break;
      }
      case 3: {
        // Fatal Error Crash
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc1.type = 'sawtooth';
        osc2.type = 'square';
        osc1.frequency.setValueAtTime(130, now);
        osc2.frequency.setValueAtTime(127, now);
        oscGain.gain.setValueAtTime(0.4, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        osc1.connect(oscGain);
        osc2.connect(oscGain);
        oscGain.connect(masterGain);
        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + 0.55);
        osc2.stop(now + 0.55);
        break;
      }
      case 4: {
        // Rise Up / Level Up
        const steps = 6;
        for (let i = 0; i < steps; i++) {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(150 * Math.pow(1.5, i), now + i * 0.06);
          oscGain.gain.setValueAtTime(0, now);
          oscGain.gain.linearRampToValueAtTime(0.12, now + i * 0.06 + 0.01);
          oscGain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.2);
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start(now + i * 0.06);
          osc.stop(now + i * 0.06 + 0.22);
        }
        break;
      }
      case 5: {
        // Rewind Whistle
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(100, now);
        osc.frequency.exponentialRampToValueAtTime(1200, now + 0.35);
        oscGain.gain.setValueAtTime(0.2, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        osc.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.4);
        break;
      }
      case 6: {
        // Cyber Resonant Ping
        const osc = ctx.createOscillator();
        const biquad = ctx.createBiquadFilter();
        const oscGain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(120, now);
        biquad.type = 'bandpass';
        biquad.Q.setValueAtTime(30, now);
        biquad.frequency.setValueAtTime(2000, now);
        biquad.frequency.exponentialRampToValueAtTime(400, now + 0.4);
        oscGain.gain.setValueAtTime(0.35, now);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
        osc.connect(biquad);
        biquad.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.45);
        break;
      }
      case 7: {
        // Shield Recharge Swell
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const oscGain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(110, now);
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(200, now);
        filter.frequency.exponentialRampToValueAtTime(3000, now + 0.5);
        oscGain.gain.setValueAtTime(0, now);
        oscGain.gain.linearRampToValueAtTime(0.2, now + 0.1);
        oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);
        osc.start(now);
        osc.stop(now + 0.55);
        break;
      }
      case 8: {
        // Neko Synth Meow!
        const osc = ctx.createOscillator();
        const oscG = ctx.createGain();
        const formantFilter = ctx.createBiquadFilter();
        
        osc.type = 'sawtooth';
        // Classic cat pitch envelope: slides up then down rapidly
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
        osc.frequency.exponentialRampToValueAtTime(300, now + 0.35);
        
        formantFilter.type = 'bandpass';
        formantFilter.frequency.setValueAtTime(850, now); // Meowing resonant peak
        formantFilter.Q.setValueAtTime(4, now);
        
        oscG.gain.setValueAtTime(0, now);
        oscG.gain.linearRampToValueAtTime(0.25, now + 0.05);
        oscG.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
        
        osc.connect(formantFilter);
        formantFilter.connect(oscG);
        oscG.connect(masterGain);
        
        osc.start(now);
        osc.stop(now + 0.4);
        break;
      }
      case 9: {
        // Metallic Pipe Crash
        const oscCount = 8;
        const freqs = [150, 245, 310, 470, 595, 780, 920, 1100];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now);
          oscGain.gain.setValueAtTime(0.1, now);
          oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4 + (idx * 0.02));
          osc.connect(oscGain);
          oscGain.connect(masterGain);
          osc.start(now);
          osc.stop(now + 0.5);
        });
        break;
      }
    }
  } catch (error) {
    console.error('Core synth failure:', error);
  }
}
