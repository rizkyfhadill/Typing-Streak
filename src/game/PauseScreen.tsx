import React, { useEffect, useState } from 'react';

interface PauseScreenProps {
  onResume: () => void;
  score: number;
  wave: number;
}

const PauseScreen: React.FC<PauseScreenProps> = ({ onResume, score, wave }) => {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 30); return () => clearTimeout(t); }, []);

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(8px)' }}>
      
      <div className={`text-center px-6 transition-all duration-400 ${show ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gray-50 border border-gray-100 mb-5 shadow-sm">
          <svg className="w-7 h-7 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        </div>

        <h2 className="text-3xl font-black text-gray-800 mb-1">Paused</h2>

        <div className="flex gap-4 justify-center text-sm text-gray-400 mb-8">
          <span>{score.toLocaleString()} <span className="text-gray-300">pts</span></span>
          <span className="text-gray-200">·</span>
          <span>Wave <span className="text-red-400 font-bold">{wave}</span></span>
        </div>

        <button
          onClick={onResume}
          className="px-10 py-3 rounded-2xl font-bold text-[15px] text-white cursor-pointer
            bg-red-500 hover:bg-red-600 active:scale-95
            transition-all duration-150
            shadow-[0_4px_20px_rgba(239,68,68,0.25)]"
        >
          Resume
        </button>

        <p className="text-gray-300 text-[11px] mt-4">
          <span className="font-mono text-gray-400 font-semibold">ESC</span> · <span className="font-mono text-gray-400 font-semibold">ENTER</span> · <span className="font-mono text-gray-400 font-semibold">SPACE</span>
        </p>
      </div>
    </div>
  );
};

export default PauseScreen;
