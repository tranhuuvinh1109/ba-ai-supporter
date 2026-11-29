'use client';

import React from 'react';

interface SwitchProps {
  id?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  activeColor?: 'emerald' | 'amber' | 'sky';
  disabled?: boolean;
}

export const Switch: React.FC<SwitchProps> = ({
  id,
  checked,
  onChange,
  label,
  activeColor = 'emerald',
  disabled = false,
}) => {
  const getActiveBg = () => {
    switch (activeColor) {
      case 'amber':
        return 'bg-amber-500 dark:bg-amber-500';
      case 'sky':
        return 'bg-sky-600 dark:bg-sky-500';
      case 'emerald':
      default:
        return 'bg-emerald-600 dark:bg-emerald-500';
    }
  };

  const getFocusRing = () => {
    switch (activeColor) {
      case 'amber':
        return 'focus:ring-amber-500';
      case 'sky':
        return 'focus:ring-sky-500';
      case 'emerald':
      default:
        return 'focus:ring-emerald-500';
    }
  };

  return (
    <div className="inline-flex items-center gap-2.5 select-none shrink-0">
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 ${getFocusRing()} focus:ring-offset-2 dark:focus:ring-offset-slate-900 ${
          disabled ? 'opacity-50 cursor-not-allowed' : ''
        } ${checked ? getActiveBg() : 'bg-slate-200 dark:bg-slate-700'}`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
            checked ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
      {label && (
        <span
          onClick={() => !disabled && onChange(!checked)}
          className="text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer hover:text-slate-900 dark:hover:text-white transition"
        >
          {label}
        </span>
      )}
    </div>
  );
};
