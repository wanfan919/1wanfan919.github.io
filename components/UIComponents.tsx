import React from 'react';
import { StatType } from '../types';

interface StatBarProps {
  type: StatType;
  value: number;
  label: string;
}

const STAT_COLORS = {
  [StatType.SPIRIT]: 'bg-cyan-500',
  [StatType.REPRESSION]: 'bg-rose-500',
  [StatType.LOGIC]: 'bg-amber-500'
};

const STAT_TEXT_COLORS = {
  [StatType.SPIRIT]: 'text-cyan-400',
  [StatType.REPRESSION]: 'text-rose-400',
  [StatType.LOGIC]: 'text-amber-400'
};

export const StatBar: React.FC<StatBarProps> = ({ type, value, label }) => {
  // Normalize value 0-10 for display
  const displayWidth = Math.min(100, Math.max(0, value * 10));

  return (
    <div className="flex flex-col mb-2 w-full">
      <div className="flex justify-between items-baseline mb-1">
        <span className={`font-bold text-xs uppercase tracking-widest ${STAT_TEXT_COLORS[type]}`}>{label}</span>
        <span className="font-mono text-xs text-slate-400">{value}</span>
      </div>
      <div className="h-2 w-full bg-slate-800 border border-slate-700 relative overflow-hidden">
        <div 
          className={`h-full ${STAT_COLORS[type]} transition-all duration-500 ease-out`}
          style={{ width: `${displayWidth}%` }}
        ></div>
        {/* Striped pattern overlay */}
        <div className="absolute inset-0 opacity-20 bg-[linear-gradient(45deg,transparent_25%,#000_25%,#000_50%,transparent_50%,transparent_75%,#000_75%,#000_100%)] bg-[length:4px_4px]"></div>
      </div>
    </div>
  );
};

interface ActionButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
  variant?: 'primary' | 'choice';
}

export const ActionButton: React.FC<ActionButtonProps> = ({ onClick, children, disabled, variant = 'primary' }) => {
  const baseClass = "w-full text-left px-4 py-3 border transition-all duration-200 font-serif text-lg leading-tight relative overflow-hidden group";
  
  const variantClasses = variant === 'choice' 
    ? "border-slate-600 bg-slate-900 hover:bg-slate-800 hover:border-slate-400 text-slate-300 hover:text-white"
    : "border-orange-600 bg-orange-900/20 text-orange-100 hover:bg-orange-900/40";

  const disabledClass = "opacity-50 cursor-not-allowed grayscale";

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseClass} ${disabled ? disabledClass : variantClasses}`}
    >
      <div className="relative z-10 flex items-center">
        {variant === 'choice' && (
          <span className="mr-3 text-slate-500 group-hover:text-slate-300 font-mono text-xs">•</span>
        )}
        {children}
      </div>
      {/* Hover effect highlight */}
      <div className="absolute left-0 top-0 h-full w-1 bg-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </button>
  );
};

export const TypewriterText: React.FC<{ text: string }> = ({ text }) => {
    // Simple rendering for now, could be enhanced with animation
    return <p className="mb-4 text-lg text-slate-200 leading-relaxed drop-shadow-md">{text}</p>;
};