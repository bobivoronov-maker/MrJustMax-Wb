/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Youtube, Twitch, ExternalLink, Shield, Cpu, Layout, Sparkles, AlertCircle } from 'lucide-react';
import { LanguageType, CyberThemeType, Translations } from './types';
import { ThemeToggle } from './components/ThemeToggle';
import { LanguageToggle } from './components/LanguageToggle';
import { DiceGame } from './components/DiceGame';
import { FlippingCard } from './components/FlippingCard';
import { SoundPad } from './components/SoundPad';
import { BadgeList } from './components/BadgeList';
import { playTactileClick, unlockAudio } from './utils/audio';

// Imported dynamic styling elements
interface Star {
  id: number;
  top: number;
  left: number;
  size: 's' | 'm' | 'l';
}

export default function App() {
  const [lang, setLang] = useState<LanguageType>(() => {
    return (localStorage.getItem('mr_just_max_lang') as LanguageType) || 'en';
  });

  const [theme, setTheme] = useState<CyberThemeType>(() => {
    return (localStorage.getItem('mr_just_max_theme') as CyberThemeType) || 'neon';
  });

  const [stars, setStars] = useState<Star[]>([]);

  // Setup auto Audio unlock on first human gesture
  useEffect(() => {
    const handleGesture = () => {
      unlockAudio();
    };
    window.addEventListener('click', handleGesture);
    window.addEventListener('touchstart', handleGesture);
    return () => {
      window.removeEventListener('click', handleGesture);
      window.removeEventListener('touchstart', handleGesture);
    };
  }, []);

  // Update layout direction based on active language selection
  useEffect(() => {
    localStorage.setItem('mr_just_max_lang', lang);
  }, [lang]);

  useEffect(() => {
    localStorage.setItem('mr_just_max_theme', theme);
  }, [theme]);

  // Generate background starfield programmatically once on mount
  useEffect(() => {
    const generatedStars: Star[] = Array.from({ length: 60 }).map((_, idx) => {
      const sizes: ('s' | 'm' | 'l')[] = ['s', 'm', 'l'];
      return {
        id: idx,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: sizes[Math.floor(Math.random() * 3)]
      };
    });
    setStars(generatedStars);
  }, []);

  const triggerHaptic = (ms: number) => {
    if (navigator.vibrate) {
      navigator.vibrate(ms);
    }
    playTactileClick();
  };

  const t = Translations[lang];

  // Theme-specific glow configurations
  const getThemeGlowClass = () => {
    if (theme === 'neon') return 'shadow-[0_0_80px_rgba(255,0,127,0.15)] border-[#ff007f]/20 bg-black/65';
    if (theme === 'matrix') return 'shadow-[0_0_80px_rgba(57,255,20,0.15)] border-[#39ff14]/20 bg-black/65';
    return 'shadow-[0_0_80px_rgba(255,7,58,0.15)] border-[#ff073a]/20 bg-black/65';
  };

  const getThemeAccentClass = () => {
    if (theme === 'neon') return 'text-[#ff007f]';
    if (theme === 'matrix') return 'text-[#39ff14]';
    return 'text-[#ff073a]';
  };

  const getThemeShimmerHeading = () => {
    if (theme === 'neon') return 'shimmer-text';
    if (theme === 'matrix') return 'shimmer-text-matrix';
    return 'shimmer-text-void';
  };

  const getPrimaryGlowButton = () => {
    if (theme === 'neon') {
      return 'border-[#ff007f] text-[#ff007f] hover:bg-[#ff007f]/15 shadow-[0_0_12px_rgba(255,0,127,0.3)]';
    }
    if (theme === 'matrix') {
      return 'border-[#39ff14] text-[#39ff14] hover:bg-[#39ff14]/15 shadow-[0_0_12px_rgba(57,255,20,0.3)]';
    }
    return 'border-[#ff073a] text-[#ff073a] hover:bg-[#ff073a]/15 shadow-[0_0_12px_rgba(255,7,58,0.3)]';
  };

  return (
    <div
      dir={lang === 'he' ? 'rtl' : 'ltr'}
      className="min-h-screen text-slate-100 relative overflow-hidden font-sans pb-16 transition-colors duration-500 bg-[#020202]"
      id="main-scaffold-container"
    >
      {/* 1. Dynamic Twinkling Starfield layer */}
      <div className="absolute inset-0 z-0 pointer-events-none" id="starfield-layer">
        {stars.map((star) => (
          <div
            key={star.id}
            className={`absolute rounded-full bg-white transition-opacity duration-1000 ${
              star.size === 's'
                ? 'w-0.5 h-0.5 star-twinkle-s'
                : star.size === 'm'
                ? 'w-1 h-1 star-twinkle-m'
                : 'w-1.5 h-1.5 star-twinkle-l'
            }`}
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              boxShadow: star.size === 'l' ? '0 0 6px rgba(255,255,255,0.8)' : 'none'
            }}
          />
        ))}
      </div>

      {/* 2. Delicate vintage Scanline overlay */}
      <div className="absolute inset-0 z-1 pointer-events-none scanlines-overlay opacity-[0.14]" />

      {/* 3. Ambient grid mesh line overlay */}
      <div className="absolute inset-0 z-1 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 pointer-events-none" />

      {/* 4. Page layout wrapper */}
      <div className="max-w-5xl mx-auto px-4 pt-10 sm:pt-16 relative z-10">
        
        {/* TOP CONFIG BAR */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <ThemeToggle
            currentTheme={theme}
            onThemeChange={setTheme}
            langTitle={t.neonTheme}
          />
          <LanguageToggle
            currentLanguage={lang}
            onLanguageChange={setLang}
          />
        </div>

        {/* HERO HEADER SECTION */}
        <header
          className={`relative p-8 rounded-3xl border backdrop-blur-md mb-8 transition-all duration-500 overflow-hidden ${getThemeGlowClass()}`}
          id="profile-hero-badge"
        >
          {/* Cybernetic laser header overlay */}
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#00ffff] to-transparent opacity-60 animate-pulse" />

          <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
            
            {/* AVATAR BOX WITH SCANLINES & GLOWING FRAME */}
            <div className="relative group select-none flex-shrink-0" id="avatar-frame">
              {/* Outer pulsing ring */}
              <div className={`absolute -inset-1.5 rounded-full border border-dashed animate-spin-[spin_30s_linear_infinite] opacity-40 ${
                theme === 'neon' ? 'border-[#ff007f]' : theme === 'matrix' ? 'border-[#39ff14]' : 'border-[#ff073a]'
              }`} />
              
              {/* Secondary glowing bloom ring */}
              <div className={`absolute -inset-1 rounded-full blur transition-all duration-500 opacity-60 group-hover:opacity-100 ${
                theme === 'neon' ? 'bg-[#ff007f]/30' : theme === 'matrix' ? 'bg-[#39ff14]/30' : 'bg-[#ff073a]/30'
              }`} />

              <div className="relative w-36 h-36 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl bg-black">
                {/* Embedded Avatar image */}
                <img
                  src="https://i.pinimg.com/736x/13/29/2f/13292f85855a2b4bafda6374d37cf464.jpg"
                  alt="mrJustMax avatar"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                  referrerPolicy="no-referrer"
                  id="avatar-avatar-img"
                />
                
                {/* Holographic matrix grid lines on top of avatar */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100%_6px] pointer-events-none" />
              </div>
            </div>

            {/* IDENTITY DETAILS */}
            <div className={`flex-1 ${lang === 'he' ? 'md:text-right' : 'md:text-left'}`}>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 mb-2">
                <h1
                  className={`text-4xl sm:text-5xl font-mono font-extrabold tracking-tighter uppercase select-all ${getThemeShimmerHeading()}`}
                  id="mrjustmax-title-name"
                >
                  {t.title}
                </h1>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-full font-mono text-[9px] uppercase tracking-wider text-cyan-400">
                  <Sparkles className="w-3 h-3 text-cyan-400 animate-spin" strokeWidth={2.5} />
                  <span>Verified Creator</span>
                </div>
              </div>

              <h2 className="text-sm font-mono font-bold tracking-widest text-white/80 uppercase mb-4">
                {t.subtitle}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-slate-300 font-sans tracking-wide max-w-2xl">
                {t.bio}
              </p>

              {/* SOCIAL BUTTON BAR (Direct Links formatted requested) */}
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-6">
                
                {/* YOUTUBE PREMIUM BUTTON -- Direct requested link */}
                <a
                  href="https://www.youtube.com/@Mr_Just_Max"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="youtube-profile-btn"
                  onClick={() => triggerHaptic(15)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-950/20 hover:bg-red-950/40 border border-red-500/40 hover:border-red-500 text-red-400 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_8px_rgba(239,68,68,0.15)] hover:shadow-[0_0_15px_rgba(239,68,68,0.3)] hover:scale-[1.03]"
                >
                  <Youtube className="w-4 h-4 text-red-500 animate-pulse" />
                  <span>YouTube Central</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                </a>

                {/* TWITCH PREMIUM BUTTON -- Cyberpurple customizable direct link */}
                <a
                  href="https://twitch.tv/mr_just_max"
                  target="_blank"
                  rel="noopener noreferrer"
                  id="twitch-profile-btn"
                  onClick={() => triggerHaptic(15)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-indigo-950/20 hover:bg-indigo-950/40 border border-indigo-500/40 hover:border-indigo-500 text-indigo-400 rounded-xl font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_8px_rgba(99,102,241,0.15)] hover:shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:scale-[1.03]"
                >
                  <Twitch className="w-4 h-4 text-indigo-500 animate-pulse" />
                  <span>Twitch Broadcast</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-50" />
                </a>

                {/* TACTILE VIBRATION ACCREDITATION */}
                <div className="flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-xl border border-white/5 text-[10px] text-emerald-400 font-mono select-none">
                  <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                  <span>{t.hapticFeedbackActive.toUpperCase()}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* DOUBLE COLUMN LAYOUT: INTERACTIVE GAMES COMPONENT AND CUSTOM LINUX BADGES */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          {/* WHITE DICE GAME PANEL */}
          <DiceGame
            titleLabel={t.diceTitle}
            rollLabel={t.diceRoll}
            rollingLabel={t.diceRolling}
            theme={theme}
          />

          {/* FLIPPING CARD INTERACTIVE MATRIX CARD */}
          <FlippingCard
            titleLabel={t.cardTitle}
            backSideLabel={t.cardBack}
            frontSideLabel={t.cardFront}
            unoResultLabel={t.cardResultUno}
            demonResultLabel={t.cardResultDemon}
            theme={theme}
          />
        </div>

        {/* SYSTEM OS SPECIFICATION MODULES */}
        <div className="mb-8">
          <BadgeList
            titleLabel={t.badgesTitle}
            theme={theme}
          />
        </div>

        {/* MIDI INTERACTIVE SYNTH BOARD SECTION */}
        <div className="mb-4">
          <SoundPad
            titleLabel={t.soundboardTitle}
            toggleLabel={t.soundboardToggle}
            onLabel={t.soundboardOn}
            offLabel={t.soundboardOff}
            theme={theme}
          />
        </div>

        {/* CORE TELEMETRY STATUS */}
        <footer className="mt-12 text-center text-[10px] font-mono tracking-widest text-zinc-600 uppercase select-none">
          <p>© 2026 Grid-Net Communications // Host Online // Code dec-8422</p>
        </footer>

      </div>
    </div>
  );
}
