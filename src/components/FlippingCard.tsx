/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, Terminal, HelpCircle as CardIcon, RefreshCw, Zap } from 'lucide-react';
import { playTactileClick, playCyberSynth } from '../utils/audio';

interface FlippingCardProps {
  titleLabel: string;
  backSideLabel: string;
  frontSideLabel: string;
  unoResultLabel: string;
  demonResultLabel: string;
  theme: 'neon' | 'matrix' | 'void';
}

export const FlippingCard: React.FC<FlippingCardProps> = ({
  titleLabel,
  backSideLabel,
  frontSideLabel,
  unoResultLabel,
  demonResultLabel,
  theme
}) => {
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [outcome, setOutcome] = useState<'uno' | 'demon'>('uno');
  const [animating, setAnimating] = useState<boolean>(false);

  const handleFlip = () => {
    if (animating) return;
    setAnimating(true);

    // Vibration feedback
    if (navigator.vibrate) {
      navigator.vibrate(25);
    }
    playTactileClick();

    if (!isFlipped) {
      // Pick random outcome
      const nextOutcome = Math.random() > 0.5 ? 'uno' : 'demon';
      setOutcome(nextOutcome);
      
      // Play a custom card cyber sound
      setTimeout(() => {
        playCyberSynth(nextOutcome === 'uno' ? 5 : 3);
      }, 150);

      setIsFlipped(true);
    } else {
      // Flip back to core
      setIsFlipped(false);
      playCyberSynth(7);
    }

    setTimeout(() => {
      setAnimating(false);
    }, 600);
  };

  const getThemeColor = () => {
    if (theme === 'neon') return 'text-[#ff007f] border-[#ff007f] shadow-[0_0_15px_rgba(255,0,127,0.25)]';
    if (theme === 'matrix') return 'text-[#39ff14] border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.25)]';
    return 'text-[#ff073a] border-[#ff073a] shadow-[0_0_15px_rgba(255,7,58,0.25)]';
  };

  return (
    <div className="flex flex-col items-center justify-between p-6 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 text-white min-h-[300px]" id="mini-game-flipping-card">
      <div className="flex items-center gap-2 w-full mb-3 justify-center select-none">
        <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
        <h3 className="text-sm font-mono tracking-widest text-white/70 uppercase">{titleLabel}</h3>
      </div>

      {/* Card Arena -- 3D Transform Space */}
      <div
        className="w-44 h-56 cursor-pointer group pers-3d relative overflow-visible"
        onClick={handleFlip}
        id="card-3d-flipper"
      >
        <div
          className={`w-full h-full rounded-2xl relative transition-transform duration-500 ease-in-out preserve-3d shadow-2xl ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
          style={{
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* FRONT SIDE (UNFLIPPED - Quantum Backside) */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-zinc-900 to-black rounded-2xl border border-white/10 p-4 transition-all flex flex-col justify-between items-center backface-hidden"
            style={{ backfaceVisibility: 'hidden' }}
          >
            {/* Holographic scanner laser line effect */}
            <div className={`absolute left-0 right-0 h-0.5 bg-cyan-400/80 animate-bounce top-1/4 opacity-40`} />
            
            <div className="w-full flex justify-between items-center text-[8px] font-mono opacity-40">
              <span>DECRYPT: SECURE</span>
              <span>v8.42</span>
            </div>

            <div className={`w-14 h-14 rounded-full border border-dashed flex items-center justify-center relative ${
              theme === 'neon' ? 'border-[#ff007f]/40 text-[#ff007f]' : theme === 'matrix' ? 'border-[#39ff14]/40 text-[#39ff14]' : 'border-[#ff073a]/40 text-[#ff073a]'
            }`}>
              <div className="absolute inset-1.5 rounded-full border border-white/5 animate-ping" />
              <Terminal className="w-6 h-6 animate-pulse" />
            </div>

            <div className="text-center font-mono select-none">
              <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400">
                {backSideLabel}
              </span>
              <p className="text-[7px] text-zinc-600 mt-1">CLICK TO INITIALIZE FLIP</p>
            </div>
          </div>

          {/* BACK SIDE (REVEALED - Outcame 1 or 2) */}
          <div
            className="absolute inset-0 rounded-2xl border-2 p-4 flex flex-col justify-between items-center bg-black rotate-y-180 backface-hidden"
            style={{
              transform: 'rotateY(180deg)',
              backfaceVisibility: 'hidden',
              borderColor: outcome === 'uno' ? '#ff007f' : '#ff073a',
              boxShadow: outcome === 'uno' ? '0 0 20px rgba(255,0,127,0.45)' : '0 0 20px rgba(255,7,58,0.45)'
            }}
          >
            {/* Hologram flicker */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_100%)] pointer-events-none rounded-2xl animate-pulse" />
            
            <div className="w-full flex justify-between items-center text-[8px] tracking-widest font-mono select-none opacity-40">
              <span>{frontSideLabel.toUpperCase()}</span>
              <span>{outcome === 'uno' ? 'SWAP_OK' : 'SYS_ERR'}</span>
            </div>

            {/* Outcome Graphics */}
            {outcome === 'uno' ? (
              /* UNO REVERSE */
              <div className="flex flex-col items-center justify-center gap-1">
                <div className="relative w-12 h-12 flex items-center justify-center rounded-lg border border-[#ff007f]/30 bg-[#ff007f]/5 animate-pulse">
                  {/* Two swooshing arrows */}
                  <svg className="w-8 h-8 text-[#ff007f] animate-spin-[spin_3s_linear_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M21 12a9 9 0 0 1-9 9m-9-9a9 9 0 0 1 9-9" strokeLinecap="round"/>
                    <polyline points="17 21 21 21 21 17"/>
                    <polyline points="7 3 3 3 3 7"/>
                  </svg>
                </div>
                <span className="text-[14px] font-extrabold tracking-tighter text-[#ff007f] font-mono mt-1 text-center shadow-[#ff007f]">
                  UNO
                </span>
              </div>
            ) : (
              /* DEMON SUDO RM */
              <div className="flex flex-col items-center justify-center gap-1.5 text-center">
                <div className="w-12 h-12 rounded-lg border border-[#ff073a]/30 bg-[#ff073a]/5 flex items-center justify-center animate-bounce">
                  <span className="text-xl">😈</span>
                </div>
                <span className="text-[12px] font-bold text-[#ff073a] tracking-widest uppercase font-mono">
                  DEMON UNLOCKED
                </span>
              </div>
            )}

            {/* Labels */}
            <div className="text-center font-mono w-full select-none">
              <span className={`text-[10px] font-bold uppercase ${outcome === 'uno' ? 'text-[#ff007f]' : 'text-[#ff073a]'}`}>
                {outcome === 'uno' ? 'UNO REVERSE' : 'DEMON SCRIPT'}
              </span>
              <p className="text-[8px] text-zinc-400 mt-0.5 line-clamp-1 overflow-ellipsis px-1">
                {outcome === 'uno' ? unoResultLabel : demonResultLabel}
              </p>
            </div>
          </div>
        </div>
      </div>

      <button
        id="card-flip-btn"
        onClick={handleFlip}
        disabled={animating}
        className={`w-full py-2 bg-white/5 hover:bg-white/10 active:scale-95 transition-all text-xs border border-white/10 font-mono tracking-wider items-center justify-center gap-1.5 flex rounded-lg`}
      >
        <span>{isFlipped ? 'RESET MATRIX' : 'FLIP MATRIX'}</span>
      </button>
    </div>
  );
};
