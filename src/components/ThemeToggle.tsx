/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Palette, Sun, ShieldAlert, Terminal } from 'lucide-react';
import { playTactileClick } from '../utils/audio';

interface ThemeToggleProps {
  currentTheme: 'neon' | 'matrix' | 'void';
  onThemeChange: (theme: 'neon' | 'matrix' | 'void') => void;
  langTitle: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  currentTheme,
  onThemeChange,
  langTitle
}) => {
  const triggerHaptic = () => {
    if (navigator.vibrate) {
      navigator.vibrate(12);
    }
    playTactileClick();
  };

  const themes: { id: 'neon' | 'matrix' | 'void'; label: string; icon: React.ReactNode; color: string }[] = [
    {
      id: 'neon',
      label: 'Neon Pink & Cyan',
      icon: <Palette className="w-4 h-4" />,
      color: 'border-[#ff007f] hover:text-[#ff007f]'
    },
    {
      id: 'matrix',
      label: 'Matrix Green',
      icon: <Terminal className="w-4 h-4" />,
      color: 'border-[#39ff14] hover:text-[#39ff14]'
    },
    {
      id: 'void',
      label: 'Void Red',
      icon: <ShieldAlert className="w-4 h-4" />,
      color: 'border-[#ff073a] hover:text-[#ff073a]'
    }
  ];

  return (
    <div className="flex flex-col gap-2 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10" id="theme-selector-card">
      <div className="flex items-center gap-2 mb-1">
        <Palette className="w-4 h-4 text-white/60 animate-pulse" />
        <span className="text-xs font-mono tracking-widest text-white/50 uppercase">Grid Theme Mode</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {themes.map((t) => (
          <button
            key={t.id}
            id={`theme-${t.id}`}
            onClick={() => {
              triggerHaptic();
              onThemeChange(t.id);
            }}
            className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 border rounded-lg text-xs font-mono transition-all duration-300 relative overflow-hidden bg-black/40 group ${
              currentTheme === t.id
                ? t.id === 'neon'
                  ? 'border-[#ff007f] text-[#ff007f] shadow-[0_0_12px_rgba(255,0,127,0.35)]'
                  : t.id === 'matrix'
                  ? 'border-[#39ff14] text-[#39ff14] shadow-[0_0_12px_rgba(57,255,20,0.35)]'
                  : 'border-[#ff073a] text-[#ff073a] shadow-[0_0_12px_rgba(255,7,58,0.35)]'
                : 'border-white/5 text-white/40 hover:border-white/20 hover:text-white'
            }`}
          >
            {/* Ambient indicator */}
            {currentTheme === t.id && (
              <span className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full animate-ping ${
                t.id === 'neon' ? 'bg-[#ff007f]' : t.id === 'matrix' ? 'bg-[#39ff14]' : 'bg-[#ff073a]'
              }`} />
            )}
            {t.icon}
            <span className="text-[10px] tracking-tight">{t.id.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
