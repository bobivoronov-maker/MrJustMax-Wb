/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, LayoutTemplate, Settings, Terminal, Shield } from 'lucide-react';

interface BadgeListProps {
  titleLabel: string;
  theme: 'neon' | 'matrix' | 'void';
}

export const BadgeList: React.FC<BadgeListProps> = ({ titleLabel, theme }) => {
  const getBadgeGlow = (type: 'cachy' | 'hypr' | 'arch' | 'rust') => {
    if (theme === 'neon') {
      if (type === 'cachy') return 'border-cyan-500/40 text-cyan-400 bg-cyan-950/20 shadow-[0_0_8px_rgba(6,182,212,0.2)]';
      if (type === 'hypr') return 'border-pink-500/40 text-pink-400 bg-pink-950/20 shadow-[0_0_8px_rgba(236,72,153,0.3)]';
      if (type === 'arch') return 'border-blue-500/40 text-blue-400 bg-blue-950/20 shadow-[0_0_8px_rgba(59,130,246,0.2)]';
      return 'border-[#ff007f]/40 text-[#ff007f] bg-black/40 shadow-[0_0_8px_rgba(255,0,127,0.2)]';
    }
    if (theme === 'matrix') {
      return 'border-[#39ff14]/40 text-[#39ff14] bg-[#39ff14]/5 shadow-[0_0_8px_rgba(57,255,20,0.2)]';
    }
    return 'border-[#ff073a]/40 text-[#ff073a] bg-[#ff073a]/5 shadow-[0_0_8px_rgba(255,7,58,0.2)]';
  };

  const systemBadges = [
    {
      id: 'cachy',
      title: 'CachyOS',
      description: 'Arch derivative with optimized kernels & x86_64-v3 instruction sets',
      icon: <Cpu className="w-4 h-4 animate-pulse" />,
      tag: 'OS',
      glowType: 'cachy' as const
    },
    {
      id: 'hypr',
      title: 'Hyprland',
      description: 'Dynamic tiling Wayland compositor with beautiful fluid animations',
      icon: <LayoutTemplate className="w-4 h-4 animate-bounce" />,
      tag: 'WM',
      glowType: 'hypr' as const
    },
    {
      id: 'arch',
      title: 'Arch Linux',
      description: 'KISS principle system infrastructure',
      icon: <Terminal className="w-4 h-4" />,
      tag: 'CORE',
      glowType: 'arch' as const
    },
    {
      id: 'rust',
      title: 'Neon Protocol',
      description: 'Hyper-performance UI synthesis layer',
      icon: <Shield className="w-4 h-4" />,
      tag: 'SEC',
      glowType: 'rust' as const
    }
  ];

  return (
    <div className="p-6 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10" id="badge-matrix-list">
      <div className="flex items-center gap-2 mb-4">
        <Settings className="w-4 h-4 text-white/50 animate-spin-[spin_8s_linear_infinite]" />
        <span className="text-xs font-mono tracking-widest text-white/70 uppercase">{titleLabel}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {systemBadges.map((badge) => (
          <div
            key={badge.id}
            id={`badge-item-${badge.id}`}
            className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all duration-300 hover:scale-[1.02] cursor-pointer group ${getBadgeGlow(
              badge.glowType
            )}`}
          >
            <div className="p-2 bg-black/50 rounded-lg group-hover:scale-110 transition-transform duration-200">
              {badge.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-mono font-bold tracking-wide uppercase truncate">{badge.title}</h4>
                <span className="text-[8px] font-mono px-1.5 py-0.5 rounded border border-white/10 text-white/40 uppercase">
                  {badge.tag}
                </span>
              </div>
              <p className="text-[10px] text-white/50 mt-1 leading-normal group-hover:text-white/80 transition-colors">
                {badge.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
