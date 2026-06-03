/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Volume2, VolumeX, Radio, Music } from 'lucide-react';
import { playCyberSynth, playTactileClick } from '../utils/audio';

interface SoundPadProps {
  titleLabel: string;
  toggleLabel: string;
  onLabel: string;
  offLabel: string;
  theme: 'neon' | 'matrix' | 'void';
}

interface SoundItem {
  name: string;
  shortcut: string;
  description: string;
  icon: string;
}

export const SoundPad: React.FC<SoundPadProps> = ({
  titleLabel,
  toggleLabel,
  onLabel,
  offLabel,
  theme
}) => {
  const [isEnabled, setIsEnabled] = useState<boolean>(true);
  const [activePad, setActivePad] = useState<number | null>(null);

  const soundList: SoundItem[] = [
    { name: 'GAMER BRUH', shortcut: 'PAD1', description: 'Deep bass frequency drop', icon: '⚡' },
    { name: 'LASER ZAP', shortcut: 'PAD2', description: 'Retro frequency laser sweep', icon: '🔫' },
    { name: 'ACCESS CHIME', shortcut: 'PAD3', description: 'Major electronic chord riser', icon: '🔓' },
    { name: 'FATAL CRASH', shortcut: 'PAD4', description: 'Distorted dual error wave', icon: '🚨' },
    { name: 'LEVEL UP', shortcut: 'PAD5', description: 'Ascending high-speed arpeggio', icon: '🏆' },
    { name: 'REWIND SWAP', shortcut: 'PAD6', description: 'Reverse pitch synth sweep', icon: '🔄' },
    { name: 'RESO PULSE', shortcut: 'PAD7', description: 'High-Q bandpass cyber ping', icon: '📡' },
    { name: 'SHIELD RECHG', shortcut: 'PAD8', description: 'Lowpass sweeping harmonic swell', icon: '🛡️' },
    { name: 'NEKO MEOW', shortcut: 'PAD9', description: 'Modular synthesized cat vocal', icon: '🐱' },
    { name: 'METAL PIPE', shortcut: 'PAD0', description: 'Metallic feedback frequency spike', icon: '🔔' }
  ];

  const triggerHaptic = (ms: number) => {
    if (navigator.vibrate) {
      navigator.vibrate(ms);
    }
    // Always play a quiet click when haptic tactile occurs
    playTactileClick();
  };

  const playSound = (index: number) => {
    triggerHaptic(20);
    if (!isEnabled) return;
    
    // Set active pad for flash feedback animation
    setActivePad(index);
    setTimeout(() => {
      setActivePad(null);
    }, 280);

    // Call the synthesizer
    playCyberSynth(index);
  };

  const handleToggle = () => {
    triggerHaptic(40);
    setIsEnabled(!isEnabled);
  };

  const getPadBorderGlow = (idx: number) => {
    const isActive = activePad === idx;
    if (theme === 'neon') {
      return isActive
        ? 'border-[#ff007f] text-[#ff007f] bg-[#ff007f]/20 shadow-[0_0_15px_rgba(255,0,127,0.8)] scale-95'
        : 'border-[#ff007f]/20 text-white/70 hover:border-[#ff007f]/50 hover:bg-[#ff007f]/5 hover:text-white';
    }
    if (theme === 'matrix') {
      return isActive
        ? 'border-[#39ff14] text-[#39ff14] bg-[#39ff14]/20 shadow-[0_0_15px_rgba(57,255,20,0.8)] scale-95'
        : 'border-[#39ff14]/20 text-white/70 hover:border-[#39ff14]/50 hover:bg-[#39ff14]/5 hover:text-white';
    }
    return isActive
      ? 'border-[#ff073a] text-[#ff073a] bg-[#ff073a]/20 shadow-[0_0_15px_rgba(255,7,58,0.8)] scale-95'
      : 'border-[#ff073a]/20 text-white/70 hover:border-[#ff073a]/50 hover:bg-[#ff073a]/5 hover:text-white';
  };

  return (
    <div className="p-6 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10" id="soundboard-section">
      {/* Header and Toggle Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2.5">
          <Music className={`w-5 h-5 ${isEnabled ? 'text-cyan-400 animate-pulse' : 'text-zinc-500'}`} />
          <div>
            <h3 className="text-sm font-mono tracking-widest text-white/90 uppercase">{titleLabel}</h3>
            <p className="text-[10px] text-zinc-500 font-mono">10-BIT SYNTHETIC HARDWARE</p>
          </div>
        </div>

        {/* Cyber Toggle Power */}
        <button
          id="soundboard-toggle-btn"
          onClick={handleToggle}
          className={`flex items-center gap-2.5 py-1.5 px-4 rounded-full border transition-all duration-300 font-mono text-xs select-none ${
            isEnabled
              ? theme === 'neon'
                ? 'border-[#ff007f]/50 text-[#ff007f] bg-[#ff007f]/10 shadow-[0_0_10px_rgba(255,0,127,0.25)]'
                : theme === 'matrix'
                ? 'border-[#39ff14]/50 text-[#39ff14] bg-[#39ff14]/10 shadow-[0_0_10px_rgba(57,255,20,0.25)]'
                : 'border-[#ff073a]/50 text-[#ff073a] bg-[#ff073a]/10 shadow-[0_0_10px_rgba(255,7,58,0.25)]'
              : 'border-zinc-800 text-zinc-500 bg-zinc-950/40 hover:border-zinc-700 hover:text-zinc-400'
          }`}
        >
          {isEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span className="tracking-wide uppercase text-[11px]">
            {toggleLabel}: {isEnabled ? onLabel : offLabel}
          </span>
        </button>
      </div>

      {/* Grid of 10 sound pad keys */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3" id="launchpad-grid">
        {soundList.map((sound, idx) => (
          <button
            key={idx}
            id={`soundpad-pad-${idx}`}
            onClick={() => playSound(idx)}
            className={`flex flex-col items-center justify-center p-3.5 rounded-xl border bg-black/40 transition-all duration-200 select-none text-center relative overflow-hidden group/pad ${getPadBorderGlow(
              idx
            )} ${!isEnabled ? 'opacity-25 pointer-events-none' : ''}`}
          >
            {/* Subtle background flash overlay on wave */}
            <span className="text-lg mb-1 group-hover/pad:scale-110 transition-transform duration-300">
              {sound.icon}
            </span>
            <span className="text-[10px] font-bold tracking-tight font-mono">{sound.name}</span>
            <span className="text-[7.5px] opacity-45 tracking-widest uppercase mt-0.5 font-mono">
              {sound.shortcut}
            </span>
            {/* Pad details hover bubble tooltip */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/95 opacity-0 group-hover/pad:opacity-100 transition-opacity duration-200 pointer-events-none px-1 text-center">
              <span className="text-[8px] font-mono leading-tight tracking-normal text-cyan-300">
                {sound.description}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
