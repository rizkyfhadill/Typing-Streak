import React from 'react';
import { FallingWord } from './constants';

interface FallingWordProps {
  word: FallingWord;
  isActive: boolean;
}

const FallingWordComponent: React.FC<FallingWordProps> = ({ word, isActive }) => {
  const letters = word.word.split('');
  const progress = word.typed / word.word.length;
  const isUrgent = word.y > 72;

  return (
    <div
      data-word-id={word.id}
      className="absolute select-none"
      style={{
        left: `${word.x}%`,
        top: `${word.y}%`,
        transform: `translateX(-50%) scale(${isActive ? 1.06 : 1})`,
        transition: 'transform 0.12s cubic-bezier(0.34, 1.56, 0.64, 1)',
        zIndex: isActive ? 20 : 10,
      }}
    >
      <div
        className="relative px-3.5 py-2 rounded-2xl font-mono text-[15px] md:text-[17px] font-extrabold tracking-[0.08em] whitespace-nowrap"
        style={{
          background: isActive
            ? '#ffffff'
            : isUrgent
            ? 'rgba(255,255,255,0.97)'
            : 'rgba(255,255,255,0.92)',
          border: isActive
            ? '2px solid #ef4444'
            : isUrgent
            ? '1.5px solid rgba(239,68,68,0.35)'
            : '1.5px solid rgba(229,231,235,0.9)',
          boxShadow: isActive
            ? '0 0 0 4px rgba(239,68,68,0.08), 0 8px 32px rgba(239,68,68,0.15), 0 2px 8px rgba(0,0,0,0.04)'
            : isUrgent
            ? '0 4px 20px rgba(239,68,68,0.10), 0 1px 4px rgba(0,0,0,0.04)'
            : '0 2px 12px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.03)',
        }}
      >
        {/* Progress fill */}
        <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
          <div
            className="h-full transition-[width] duration-75 ease-out rounded-2xl"
            style={{
              width: `${progress * 100}%`,
              background: isActive
                ? 'linear-gradient(90deg, rgba(254,226,226,0.6), rgba(254,202,202,0.5))'
                : 'transparent',
            }}
          />
        </div>

        {/* Letter row */}
        <div className="relative flex gap-[1px]">
          {letters.map((letter, i) => {
            const isTyped = i < word.typed;
            const isCurrent = i === word.typed && isActive;

            return (
              <span
                key={i}
                className="inline-block min-w-[0.6em] text-center"
                style={{
                  color: isTyped
                    ? 'rgba(252,165,165,0.5)'
                    : isCurrent
                    ? '#dc2626'
                    : isUrgent && !isActive
                    ? '#b91c1c'
                    : '#374151',
                  fontWeight: isCurrent ? 900 : isTyped ? 600 : 700,
                  transform: isTyped
                    ? 'scale(0.82) translateY(1px)'
                    : isCurrent
                    ? 'scale(1.15)'
                    : 'scale(1)',
                  transition: 'all 0.08s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  display: 'inline-block',
                  textDecoration: isTyped ? 'line-through' : 'none',
                  textDecorationColor: 'rgba(252,165,165,0.4)',
                }}
              >
                {letter}
              </span>
            );
          })}
        </div>

        {/* Urgent dot */}
        {isUrgent && !isActive && (
          <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-red-500"
            style={{ animation: 'dangerPulse 0.6s ease-in-out infinite' }}>
            <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-40" />
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(FallingWordComponent);
