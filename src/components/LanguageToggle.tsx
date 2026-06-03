/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Languages } from 'lucide-react';
import { LanguageType } from '../types';
import { playTactileClick } from '../utils/audio';

interface LanguageToggleProps {
  currentLanguage: LanguageType;
  onLanguageChange: (lang: LanguageType) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  const triggerHaptic = () => {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
    playTactileClick();
  };

  const languages: { id: LanguageType; label: string; code: string; flag: string }[] = [
    { id: 'en', label: 'English', code: 'EN', flag: '🇬🇧' },
    { id: 'he', label: 'עברית', code: 'HE (RTL)', flag: '🇮🇱' },
    { id: 'ru', label: 'Русский', code: 'RU', flag: '🇷🇺' },
  ];

  return (
    <div className="flex flex-col gap-2 p-4 bg-black/60 backdrop-blur-md rounded-xl border border-white/10" id="language-selector-card">
      <div className="flex items-center gap-2 mb-1">
        <Languages className="w-4 h-4 text-white/60 animate-pulse" />
        <span className="text-xs font-mono tracking-widest text-white/50 uppercase">Sync Language Terminal</span>
      </div>
      <div className="flex flex-row gap-2">
        {languages.map((l) => (
          <button
            key={l.id}
            id={`lang-${l.id}`}
            onClick={() => {
              triggerHaptic();
              onLanguageChange(l.id);
            }}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-2.5 rounded-lg border text-xs font-mono transition-all duration-300 ${
              currentLanguage === l.id
                ? 'border-cyan-400/90 text-cyan-400 bg-cyan-950/20 shadow-[0_0_8px_rgba(34,211,238,0.25)]'
                : 'border-white/5 text-white/40 hover:border-white/20 hover:text-white bg-black/30'
            }`}
          >
            <span className="text-sm">{l.flag}</span>
            <span className="text-[10px] uppercase font-bold tracking-wider">{l.code}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
