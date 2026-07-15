import React, { useEffect, useState } from 'react';

interface WaveBannerProps {
  wave: number;
}

const WaveBanner: React.FC<WaveBannerProps> = ({ wave }) => {
  const [show, setShow] = useState(false);
  const [currentWave, setCurrentWave] = useState(0);

  useEffect(() => {
    if (wave > 0 && wave !== currentWave) {
      setCurrentWave(wave);
      setShow(true);
      const timer = setTimeout(() => setShow(false), 1800);
      return () => clearTimeout(timer);
    }
  }, [wave, currentWave]);

  if (!show || wave <= 1) return null;

  return (
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none">
      <div className={`text-center transition-all duration-500 ease-out ${
        show ? 'opacity-100 scale-100' : 'opacity-0 scale-125'
      }`}>
        <div className="text-[10px] uppercase tracking-[0.35em] text-red-300 font-bold mb-1">Wave</div>
        <div className="text-6xl md:text-7xl font-black text-red-500 leading-none"
          style={{ textShadow: '0 4px 24px rgba(239,68,68,0.15)' }}>
          {wave}
        </div>
        <div className="mt-3 h-[2px] w-20 mx-auto rounded-full bg-gradient-to-r from-transparent via-red-300 to-transparent" />
      </div>
    </div>
  );
};

export default WaveBanner;
