'use client';

import React, { useState } from 'react';
import { Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface AiCharacterProps {
  currentText?: string;
  onCharacterClick?: () => void;
}

export const AiCharacter: React.FC<AiCharacterProps> = ({
  currentText = 'Xin chào! Tôi là Trợ lý AI URD của bạn.',
  onCharacterClick,
}) => {
  const [isWaving, setIsWaving] = useState(false);

  const handleInteraction = () => {
    setIsWaving(true);
    setTimeout(() => setIsWaving(false), 2500);
    if (onCharacterClick) {
      onCharacterClick();
    }
  };

  return (
    <div className="relative inline-flex flex-col items-center select-none">
      {/* Dynamic Interactive Speech Bubble */}
      <div className="mb-3 max-w-xs sm:max-w-sm bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-sky-200/90 dark:border-sky-800 shadow-md shadow-sky-500/10 text-xs text-slate-800 dark:text-slate-100 transition-all hover:border-sky-400 dark:hover:border-sky-500 group cursor-pointer relative animate-in fade-in zoom-in-95 duration-300">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-bold text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-300">
            Trợ lý AI URD • Agi
          </span>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 ml-auto">VNPT-IT-DTC</span>
        </div>
        <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed min-h-[36px] flex items-center">
          {currentText}
        </p>

        {/* Speech Bubble Arrow */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white dark:bg-slate-900 border-b border-r border-sky-200/90 dark:border-sky-800 rotate-45" />
      </div>

      {/* Floating Surrounding Status Badges */}
      {/* Badge Top Left */}
      <div className="absolute -top-1 -left-10 sm:-left-16 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-emerald-200/80 dark:border-emerald-800/80 shadow-xs text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 animate-float">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
        <span>Mục A → F OK</span>
      </div>

      {/* Badge Top Right */}
      <div
        className="absolute top-8 -right-12 sm:-right-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-indigo-200/80 dark:border-indigo-800/80 shadow-xs text-[11px] font-semibold text-indigo-800 dark:text-indigo-300 animate-float-slow"
        style={{ animationDelay: '1s' }}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
        <span>Audit S1, S2...</span>
      </div>

      {/* Badge Bottom Left */}
      <div
        className="absolute bottom-6 -left-12 sm:-left-18 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm border border-sky-200/80 dark:border-sky-800/80 shadow-xs text-[11px] font-semibold text-sky-800 dark:text-sky-300 animate-float"
        style={{ animationDelay: '2s' }}
      >
        <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
        <span>2 AI Skills</span>
      </div>

      {/* Main AI Character Body */}
      <div
        onClick={handleInteraction}
        className="relative cursor-pointer transition-transform duration-300 hover:scale-105"
        title="Nhấn để trò chuyện cùng Trợ lý AI"
      >
        {/* Soft Glowing Aura Background */}
        <div className="absolute -inset-4 bg-gradient-to-tr from-sky-400/20 via-blue-500/20 to-indigo-500/20 rounded-full blur-xl animate-pulse-glow pointer-events-none" />

        {/* Cute AI Vector Mascot */}
        <svg
          width="190"
          height="190"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-lg"
        >
          {/* Defs for gradients */}
          <defs>
            <linearGradient id="bodyGrad" x1="40" y1="30" x2="160" y2="170" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0284C7" />
              <stop offset="0.5" stopColor="#2563EB" />
              <stop offset="1" stopColor="#4F46E5" />
            </linearGradient>

            <linearGradient id="screenGrad" x1="60" y1="60" x2="140" y2="120" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0F172A" />
              <stop offset="1" stopColor="#1E293B" />
            </linearGradient>

            <linearGradient id="glowGrad" x1="0" y1="0" x2="1" y2="1">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#818CF8" />
            </linearGradient>

            <linearGradient id="bellyGrad" x1="70" y1="130" x2="130" y2="175" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F0F9FF" />
              <stop offset="1" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>

          {/* Glowing Antenna */}
          <line x1="100" y1="40" x2="100" y2="20" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="16" r="7" fill="#38BDF8" className="animate-pulse" />
          <circle cx="100" cy="16" r="11" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" opacity="0.7" />

          {/* Left Ear / Headphone */}
          <rect x="36" y="65" width="12" height="34" rx="6" fill="#0369A1" />
          <rect x="42" y="72" width="4" height="20" rx="2" fill="#38BDF8" />

          {/* Right Ear / Headphone */}
          <rect x="152" y="65" width="12" height="34" rx="6" fill="#0369A1" />
          <rect x="154" y="72" width="4" height="20" rx="2" fill="#38BDF8" />

          {/* Robot Head & Body (Pill-like shape) */}
          <rect x="46" y="36" width="108" height="136" rx="42" fill="url(#bodyGrad)" stroke="#38BDF8" strokeWidth="3" />

          {/* Face Screen Frame */}
          <rect x="58" y="52" width="84" height="66" rx="22" fill="url(#screenGrad)" stroke="#475569" strokeWidth="2" />

          {/* Expressive Digital Eyes (Glowing Cyan) */}
          {/* Left Eye */}
          <ellipse cx="82" cy="80" rx="7" ry="9" fill="#38BDF8">
            <animate attributeName="ry" values="9;9;1;9;9" dur="4s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="84" cy="77" r="2.5" fill="#FFFFFF" />

          {/* Right Eye */}
          <ellipse cx="118" cy="80" rx="7" ry="9" fill="#38BDF8">
            <animate attributeName="ry" values="9;9;1;9;9" dur="4s" repeatCount="indefinite" />
          </ellipse>
          <circle cx="120" cy="77" r="2.5" fill="#FFFFFF" />

          {/* Cute Digital Smile */}
          <path d="M92 98 Q100 106 108 98" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Cute Pink Cheeks */}
          <circle cx="72" cy="94" r="4.5" fill="#F472B6" opacity="0.6" />
          <circle cx="128" cy="94" r="4.5" fill="#F472B6" opacity="0.6" />

          {/* Belly Area with Interactive Document Badge */}
          <rect x="68" y="128" width="64" height="34" rx="14" fill="url(#bellyGrad)" stroke="#BAE6FD" strokeWidth="2" />
          {/* Belly mini logo / VNPT text */}
          <text x="100" y="145" textAnchor="middle" fill="#0369A1" fontSize="9" fontWeight="bold" fontFamily="sans-serif">
            VNPT-IT
          </text>
          <text x="100" y="156" textAnchor="middle" fill="#2563EB" fontSize="8" fontWeight="semibold" fontFamily="sans-serif">
            URD AI
          </text>

          {/* Left Hand holding Document */}
          <g transform={isWaving ? 'rotate(-20 40 120)' : 'rotate(0 40 120)'} className="transition-transform duration-300">
            <circle cx="38" cy="124" r="10" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
            <rect x="25" y="112" width="14" height="18" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="28" y1="117" x2="36" y2="117" stroke="#0284C7" strokeWidth="1.5" />
            <line x1="28" y1="121" x2="36" y2="121" stroke="#0284C7" strokeWidth="1.5" />
          </g>

          {/* Right Hand Waving on Click */}
          <g className={isWaving ? 'animate-wave' : ''}>
            <circle cx="162" cy="124" r="10" fill="#0284C7" stroke="#38BDF8" strokeWidth="2" />
            {/* Sparkle near waving hand */}
            <path
              d="M174 105 L176 111 L182 113 L176 115 L174 121 L172 115 L166 113 L172 111 Z"
              fill="#FBBF24"
              className="animate-pulse"
            />
          </g>

          {/* Feet */}
          <ellipse cx="80" cy="174" rx="12" ry="6" fill="#0369A1" />
          <ellipse cx="120" cy="174" rx="12" ry="6" fill="#0369A1" />
        </svg>

        {/* Small Interaction Hint */}
        <div className="text-center mt-1">
          <span className="text-[10px] text-slate-400 group-hover:text-sky-600 transition flex items-center justify-center gap-1 font-medium">
            <Sparkles className="w-3 h-3 text-amber-500" />
            Nhấn vào Agi để chào hỏi!
          </span>
        </div>
      </div>
    </div>
  );
};
