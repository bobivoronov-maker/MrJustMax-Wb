/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HelpCircle, RefreshCw } from 'lucide-react';
import { playTactileClick } from '../utils/audio';

interface DiceGameProps {
  rollLabel: string;
  rollingLabel: string;
  titleLabel: string;
  theme: 'neon' | 'matrix' | 'void';
}

export const DiceGame: React.FC<DiceGameProps> = ({
  rollLabel,
  rollingLabel,
  titleLabel,
  theme
}) => {
  const [value, setValue] = useState<number>(1);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [rotation, setRotation] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const triggerHaptic = (ms: number) => {
    if (navigator.vibrate) {
      navigator.vibrate(ms);
    }
    playTactileClick();
  };

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);
    triggerHaptic(30);

    let rollingTicks = 0;
    const interval = setInterval(() => {
      // Rapid random rotations while rolling
      const rx = Math.random() * 360;
      const ry = Math.random() * 360;
      setRotation({ x: rx, y: ry });
      
      // Play high pitch tick every 80ms while rolling
      playTactileClick();
      if (navigator.vibrate) {
        navigator.vibrate(8);
      }
    }, 85);

    setTimeout(() => {
      clearInterval(interval);
      const targetValue = Math.floor(Math.random() * 6) + 1;
      setValue(targetValue);
      setIsRolling(false);
      triggerHaptic(50);

      // Map target face to strict 3D angles
      // Face 1: Front
      // Face 2: Back
      // Face 3: Right
      // Face 4: Left
      // Face 5: Top
      // Face 6: Bottom
      switch (targetValue) {
        case 1:
          setRotation({ x: 0, y: 0 });
          break;
        case 2:
          setRotation({ x: 0, y: 180 });
          break;
        case 3:
          setRotation({ x: 0, y: -90 });
          break;
        case 4:
          setRotation({ x: 0, y: 90 });
          break;
        case 5:
          setRotation({ x: -90, y: 0 });
          break;
        case 6:
          setRotation({ x: 90, y: 0 });
          break;
      }
    }, 1000);
  };

  // Get dots for each side of standard dice
  const sideDots: Record<number, number[]> = {
    1: [4],
    2: [2, 6],
    3: [2, 4, 6],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8]
  };

  const renderDots = (side: number) => {
    const activeDots = sideDots[side] || [];
    // 3x3 layout indices
    return (
      <div className="grid grid-cols-3 grid-rows-3 gap-1.5 w-12 h-12">
        {Array.from({ length: 9 }).map((_, idx) => {
          const isActive = activeDots.includes(idx);
          return (
            <div
              key={idx}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? theme === 'neon'
                    ? 'bg-[#ff007f]'
                    : theme === 'matrix'
                    ? 'bg-[#39ff14]'
                    : 'bg-[#ff073a]'
                  : 'bg-transparent'
              }`}
            />
          );
        })}
      </div>
    );
  };

  // Border glow selector based on active theme
  const getGlowStyle = () => {
    if (theme === 'neon') return 'border-[#ff007f]/40 hover:border-[#ff007f] shadow-[0_0_15px_rgba(255,0,127,0.2)] text-[#ff007f] bg-[#ff007f]/10';
    if (theme === 'matrix') return 'border-[#39ff14]/40 hover:border-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.2)] text-[#39ff14] bg-[#39ff14]/10';
    return 'border-[#ff073a]/40 hover:border-[#ff073a] shadow-[0_0_15px_rgba(255,7,58,0.2)] text-[#ff073a] bg-[#ff073a]/10';
  };

  return (
    <div
      className="flex flex-col items-center justify-between p-6 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 text-white min-h-[300px] select-none"
      id="mini-game-dice"
    >
      <div className="flex items-center gap-2 w-full mb-4 md:mb-2 justify-center">
        <RefreshCw className={`w-4 h-4 opacity-70 ${isRolling ? 'animate-spin' : ''}`} />
        <h3 className="text-sm font-mono tracking-widest text-white/70 uppercase">{titleLabel}</h3>
      </div>

      {/* 3D Dice Wrapper Area */}
      <div className="relative flex items-center justify-center p-12 h-44 w-full cursor-pointer overflow-visible" onClick={rollDice} id="dice-container-3d">
        <div
          className="relative w-[80px] h-[80px] transition-transform duration-300 ease-out preserve-3d"
          style={{
            transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* FACE 1: FRONT */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 border-slate-300/80 shadow-[inset_0_0_10px_rgba(0,0,0,0.1),0_0_20px_rgba(255,255,255,0.8)] backface-hidden"
            style={{ transform: 'translateZ(40px)', backfaceVisibility: 'hidden' }}
          >
            {renderDots(1)}
          </div>
          {/* FACE 2: BACK */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 border-slate-300/80 shadow-[inset_0_0_10px_rgba(0,0,0,0.1),0_0_20px_rgba(255,255,255,0.8)] backface-hidden"
            style={{ transform: 'rotateY(180deg) translateZ(40px)', backfaceVisibility: 'hidden' }}
          >
            {renderDots(2)}
          </div>
          {/* FACE 3: RIGHT */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 border-slate-300/80 shadow-[inset_0_0_10px_rgba(0,0,0,0.1),0_0_20px_rgba(255,255,255,0.8)] backface-hidden"
            style={{ transform: 'rotateY(90deg) translateZ(40px)', backfaceVisibility: 'hidden' }}
          >
            {renderDots(3)}
          </div>
          {/* FACE 4: LEFT */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 border-slate-300/80 shadow-[inset_0_0_10px_rgba(0,0,0,0.1),0_0_20px_rgba(255,255,255,0.8)] backface-hidden"
            style={{ transform: 'rotateY(-90deg) translateZ(40px)', backfaceVisibility: 'hidden' }}
          >
            {renderDots(4)}
          </div>
          {/* FACE 5: TOP */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 border-slate-300/80 shadow-[inset_0_0_10px_rgba(0,0,0,0.1),0_0_20px_rgba(255,255,255,0.8)] backface-hidden"
            style={{ transform: 'rotateX(90deg) translateZ(40px)', backfaceVisibility: 'hidden' }}
          >
            {renderDots(5)}
          </div>
          {/* FACE 6: BOTTOM */}
          <div
            className="absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 border-slate-300/80 shadow-[inset_0_0_10px_rgba(0,0,0,0.1),0_0_20px_rgba(255,255,255,0.8)] backface-hidden"
            style={{ transform: 'rotateX(-90deg) translateZ(40px)', backfaceVisibility: 'hidden' }}
          >
            {renderDots(6)}
          </div>
        </div>
      </div>

      <button
        id="roll-dice-btn"
        disabled={isRolling}
        onClick={rollDice}
        className={`w-full py-2.5 relative rounded-lg border font-mono font-medium text-xs uppercase tracking-wider transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 ${getGlowStyle()}`}
      >
        <span className="relative z-10">{isRolling ? rollingLabel : rollLabel}</span>
      </button>
    </div>
  );
};
