import React from 'react';
import { GAME_CONFIG } from './constants';

interface HUDProps {
  score: number;
  lives: number;
  combo: number;
  wave: number;
  currentInput: string;
  onPause: () => void;
}

const HUD: React.FC<HUDProps> = ({ score, lives, combo, wave, currentInput, onPause }) => {
  return (
    <>
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="flex items-center justify-between px-4 py-3 md:px-6 md:py-4"
          style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.6) 70%, transparent 100%)' }}>
          
          {/* Left — Score & Wave */}
          <div className="flex items-center gap-5 pointer-events-auto">
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] text-gray-300 font-bold mb-0.5">Score</div>
              <div className="text-xl md:text-2xl font-black text-gray-800 tabular-nums leading-none">{score.toLocaleString()}</div>
            </div>
            <div className="w-px h-8 bg-gray-100" />
            <div>
              <div className="text-[9px] uppercase tracking-[0.15em] text-gray-300 font-bold mb-0.5">Wave</div>
              <div className="text-xl md:text-2xl font-black text-red-500 leading-none">{wave}</div>
            </div>
          </div>

          {/* Center — Combo */}
          <div className="flex-1 flex justify-center">
            {combo > 1 && (
              <div className="text-center"
                style={{ animation: combo >= 8 ? 'comboShake 0.3s ease-in-out' : undefined }}>
                <div
                  className={`font-black leading-none tabular-nums ${
                    combo >= 10
                      ? 'text-2xl md:text-3xl'
                      : combo >= 5
                      ? 'text-xl md:text-2xl'
                      : 'text-lg md:text-xl'
                  }`}
                  style={{
                    color: combo >= 10 ? '#dc2626' : combo >= 5 ? '#ef4444' : '#f87171',
                  }}
                >
                  {combo}×
                </div>
                <div className={`text-[9px] uppercase tracking-[0.2em] font-bold mt-0.5 ${
                  combo >= 10 ? 'text-red-400' : combo >= 5 ? 'text-red-300' : 'text-red-200'
                }`}>
                  combo{combo >= 10 ? ' 🔥' : ''}
                </div>
              </div>
            )}
          </div>

          {/* Right — Lives & Pause */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="flex gap-[3px] items-center">
              {Array.from({ length: GAME_CONFIG.MAX_LIVES }).map((_, i) => (
                <div
                  key={i}
                  className="transition-all duration-300"
                  style={{
                    width: i < lives ? '10px' : '8px',
                    height: i < lives ? '10px' : '8px',
                    borderRadius: '50%',
                    background: i < lives
                      ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                      : '#e5e7eb',
                    boxShadow: i < lives ? '0 1px 4px rgba(239,68,68,0.3)' : 'none',
                    opacity: i < lives ? 1 : 0.5,
                    animation: i === lives - 1 && lives <= 2 ? 'heartBeat 0.8s ease-in-out infinite' : undefined,
                  }}
                />
              ))}
            </div>
            <button
              onClick={onPause}
              className="w-8 h-8 rounded-xl flex items-center justify-center
                bg-gray-50 border border-gray-200 hover:bg-gray-100 
                active:scale-90 transition-all duration-150 cursor-pointer"
              aria-label="Pause"
            >
              <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="4" width="4" height="16" rx="1" />
                <rect x="14" y="4" width="4" height="16" rx="1" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Current input */}
      {currentInput && (
        <div className="absolute bottom-24 md:bottom-10 left-1/2 -translate-x-1/2 z-40">
          <div className="px-5 py-2 rounded-2xl bg-white/95 border-2 border-red-200 shadow-lg shadow-red-100/30 backdrop-blur-md">
            <span className="font-mono text-lg md:text-xl text-red-500 tracking-[0.25em] font-extrabold">{currentInput}</span>
            <span className="text-red-300 ml-px" style={{ animation: 'cursorBlink 0.7s ease-in-out infinite' }}>│</span>
          </div>
        </div>
      )}

      {/* Danger zone */}
      <div className="absolute bottom-0 left-0 right-0 z-[5] pointer-events-none">
        {/* Dashed danger line */}
        <div className="absolute bottom-14 md:bottom-4 left-4 right-4 flex items-center gap-1">
          <div className="flex-1 border-t-2 border-dashed border-red-200/40" />
        </div>
        <div className="w-full h-16 md:h-6 bg-gradient-to-t from-red-50/60 to-transparent" />
      </div>
    </>
  );
};

export default React.memo(HUD);
