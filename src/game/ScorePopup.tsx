import React, { useEffect, useState } from 'react';

export interface ScorePopupData {
  id: number;
  x: number;
  y: number;
  score: number;
  combo: number;
}

interface ScorePopupProps {
  popup: ScorePopupData;
  onDone: (id: number) => void;
}

const ScorePopup: React.FC<ScorePopupProps> = ({ popup, onDone }) => {
  const [phase, setPhase] = useState<'enter' | 'exit'>('enter');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('exit'), 50);
    const t2 = setTimeout(() => onDone(popup.id), 900);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [popup.id, onDone]);

  const big = popup.combo >= 5;

  return (
    <div
      className={`absolute pointer-events-none z-40 text-center transition-all duration-800 ease-out ${
        phase === 'exit' ? 'opacity-0 -translate-y-14' : 'opacity-100 translate-y-0'
      }`}
      style={{
        left: `${popup.x}px`,
        top: `${popup.y}px`,
        transform: `translateX(-50%)`,
      }}
    >
      <div className={`font-black tabular-nums ${big ? 'text-xl' : 'text-base'}`}
        style={{ color: popup.combo >= 10 ? '#dc2626' : popup.combo >= 5 ? '#ef4444' : '#f87171' }}>
        +{popup.score}
      </div>
      {popup.combo > 1 && (
        <div className="text-[10px] font-bold text-red-300 -mt-0.5">{popup.combo}× combo</div>
      )}
    </div>
  );
};

export default React.memo(ScorePopup);
