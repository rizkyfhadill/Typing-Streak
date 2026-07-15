import React, { useEffect, useState, useMemo } from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const DEMO_WORDS = [
  'strike', 'combo', 'speed', 'blast', 'power', 'ultra', 'flash',
  'spark', 'blaze', 'surge', 'rapid', 'quick', 'chaos', 'pulse',
  'force', 'storm', 'valor', 'brave', 'quest', 'magic',
];

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  const [ready, setReady] = useState(false);
  const [typedDemo, setTypedDemo] = useState('');
  const demoWord = 'typestrike';

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Typing animation for demo
  useEffect(() => {
    if (!ready) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      if (i <= demoWord.length) {
        setTypedDemo(demoWord.slice(0, i));
      } else if (i > demoWord.length + 6) {
        i = 0;
        setTypedDemo('');
      }
    }, 180);
    return () => clearInterval(interval);
  }, [ready]);

  const bgWords = useMemo(() =>
    Array.from({ length: 12 }).map((_, i) => ({
      word: DEMO_WORDS[i % DEMO_WORDS.length],
      left: 4 + ((i * 8.3) % 92),
      delay: i * 1.1,
      duration: 10 + Math.random() * 5,
      size: 12 + Math.random() * 6,
    }))
  , []);

  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fff5f5 50%, #ffffff 100%)' }}>
      
      {/* Background falling words */}
      {bgWords.map((w, i) => (
        <span
          key={i}
          className="absolute font-mono font-black pointer-events-none select-none uppercase"
          style={{
            left: `${w.left}%`,
            fontSize: `${w.size}px`,
            color: 'rgba(220, 38, 38, 0.045)',
            animation: `fallDown ${w.duration}s linear infinite`,
            animationDelay: `${w.delay}s`,
            letterSpacing: '0.1em',
          }}
        >
          {w.word}
        </span>
      ))}

      {/* Decorative blobs */}
      <div className="absolute w-[500px] h-[500px] rounded-full opacity-[0.035] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #ef4444, transparent 65%)',
          top: '-12%', right: '-12%',
          animation: 'floatSlow 8s ease-in-out infinite',
        }} />
      <div className="absolute w-[400px] h-[400px] rounded-full opacity-[0.025] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #dc2626, transparent 65%)',
          bottom: '-10%', left: '-8%',
          animation: 'floatSlow 10s ease-in-out infinite',
          animationDelay: '3s',
        }} />

      {/* Content */}
      <div className={`relative z-10 flex flex-col items-center px-6 max-w-md w-full transition-all duration-700 ${ready ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        
        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center shadow-lg shadow-red-200/60 mb-6">
          <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[0.9] text-center mb-3">
          <span className="text-gray-900">Type</span>
          <span className="text-red-500">Strike</span>
        </h1>
        
        <div className="h-[3px] w-16 rounded-full bg-red-500 mb-6" />

        {/* Subtitle */}
        <p className="text-gray-400 text-center text-sm sm:text-base leading-relaxed mb-8 max-w-xs">
          Words fall from the sky. Type fast. Build combos. Don't miss.
        </p>

        {/* Live typing demo */}
        <div className="mb-8 flex items-center gap-2">
          <div className="px-4 py-2 rounded-xl bg-gray-50 border border-gray-150 font-mono text-sm tracking-widest text-gray-300 min-w-[160px] text-center"
            style={{ borderColor: '#e5e7eb' }}>
            {demoWord.split('').map((ch, i) => (
              <span key={i} className="transition-colors duration-100"
                style={{ color: i < typedDemo.length ? '#dc2626' : '#d1d5db', fontWeight: i < typedDemo.length ? 800 : 500 }}>
                {ch}
              </span>
            ))}
            <span className="text-red-400 ml-px" style={{ animation: 'cursorBlink 0.8s ease-in-out infinite' }}>|</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-4 mb-8 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <kbd className="px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-gray-500 font-mono text-[11px] font-semibold">A–Z</kbd>
            <span>type</span>
          </div>
          <div className="flex items-center gap-1.5">
            <kbd className="px-2 py-0.5 rounded-md bg-gray-100 border border-gray-200 text-gray-500 font-mono text-[11px] font-semibold">ESC</kbd>
            <span>pause</span>
          </div>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          className="group relative w-full max-w-[260px] py-3.5 rounded-2xl font-bold text-base text-white cursor-pointer
            bg-red-500 hover:bg-red-600 active:scale-[0.97]
            transition-all duration-200
            shadow-[0_4px_24px_rgba(239,68,68,0.3)] hover:shadow-[0_6px_32px_rgba(239,68,68,0.4)]"
        >
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Start Game
          </span>
        </button>

        <p className="mt-4 text-gray-300 text-[11px] tracking-wide">
          or press <span className="font-mono text-gray-400 font-semibold">ENTER</span>
        </p>
      </div>
    </div>
  );
};

export default StartScreen;
