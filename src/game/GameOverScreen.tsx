import React, { useEffect, useState } from 'react';
import { HighScore } from './constants';

interface GameOverScreenProps {
  score: number;
  wave: number;
  wordsTyped: number;
  maxCombo: number;
  highScores: HighScore[];
  onRestart: () => void;
}

const GameOverScreen: React.FC<GameOverScreenProps> = ({
  score,
  wave,
  wordsTyped,
  maxCombo,
  highScores,
  onRestart,
}) => {
  const [show, setShow] = useState(false);
  const isNewHighScore = highScores.length > 0 && highScores[0].score === score;

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 50);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(255,255,255,0.88)', backdropFilter: 'blur(12px)' }}>
      
      <div className={`relative max-w-sm w-full mx-5 transition-all duration-500 ${show ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'}`}>
        
        {/* Main card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 overflow-hidden">
          
          {/* Header */}
          <div className="pt-8 pb-4 px-6 text-center"
            style={{ background: 'linear-gradient(180deg, #fef2f2 0%, #ffffff 100%)' }}>
            <div className="text-xs uppercase tracking-[0.2em] font-bold text-red-300 mb-2">Game Over</div>
            <div className="text-4xl md:text-5xl font-black text-gray-900 tabular-nums">{score.toLocaleString()}</div>
            <div className="text-xs text-gray-400 mt-1 font-medium">points</div>
            {isNewHighScore && (
              <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full bg-red-50 border border-red-100">
                <span className="text-xs">🏆</span>
                <span className="text-[11px] font-bold text-red-500 uppercase tracking-wider">New Best!</span>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="px-6 pb-5">
            <div className="grid grid-cols-3 gap-2 mb-5">
              {[
                { label: 'Wave', value: wave, color: 'text-red-500' },
                { label: 'Words', value: wordsTyped, color: 'text-gray-700' },
                { label: 'Best Combo', value: `${maxCombo}×`, color: 'text-gray-700' },
              ].map((stat) => (
                <div key={stat.label} className="text-center py-3 rounded-2xl bg-gray-50/80">
                  <div className={`text-lg font-black ${stat.color} leading-none`}>{stat.value}</div>
                  <div className="text-[9px] text-gray-300 uppercase tracking-[0.15em] font-bold mt-1.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* High Scores */}
            {highScores.length > 0 && (
              <div className="mb-5">
                <div className="text-[9px] uppercase tracking-[0.2em] font-bold text-gray-300 mb-2.5 px-1">Leaderboard</div>
                <div className="space-y-1 max-h-[140px] overflow-y-auto custom-scrollbar">
                  {highScores.slice(0, 5).map((hs, i) => (
                    <div
                      key={i}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-sm
                        ${hs.score === score ? 'bg-red-50/80 ring-1 ring-red-100' : 'bg-gray-50/50'}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs w-5 text-center">
                          {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : <span className="text-gray-300 font-bold">{i + 1}</span>}
                        </span>
                        <span className="font-mono font-bold text-gray-700 text-[13px]">{hs.score.toLocaleString()}</span>
                      </div>
                      <span className="text-[11px] text-gray-300 font-medium">W{hs.wave} · {hs.wordsTyped}w</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Restart */}
            <button
              onClick={onRestart}
              className="w-full py-3.5 rounded-2xl font-bold text-[15px] text-white cursor-pointer
                bg-red-500 hover:bg-red-600 active:scale-[0.98]
                transition-all duration-150
                shadow-[0_4px_20px_rgba(239,68,68,0.25)]"
            >
              Play Again
            </button>
            <div className="text-center mt-2.5">
              <span className="text-[11px] text-gray-300">press <span className="font-mono text-gray-400 font-semibold">ENTER</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameOverScreen;
