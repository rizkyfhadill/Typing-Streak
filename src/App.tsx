import { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { useGameEngine } from './game/useGameEngine';
import FallingWordComponent from './game/FallingWordComponent';
import Particles from './game/Particles';
import HUD from './game/HUD';
import StartScreen from './game/StartScreen';
import GameOverScreen from './game/GameOverScreen';
import PauseScreen from './game/PauseScreen';
import VirtualKeyboard from './game/VirtualKeyboard';
import WaveBanner from './game/WaveBanner';
import ScorePopup, { ScorePopupData } from './game/ScorePopup';

export default function App() {
  const {
    gameState,
    words,
    particles,
    score,
    lives,
    combo,
    maxCombo,
    wave,
    wordsTyped,
    currentInput,
    activeWordId,
    shakeIntensity,
    highScores,
    flashColor,
    startGame,
    pauseGame,
    handleKeyPress,
  } = useGameEngine();

  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [scorePopups, setScorePopups] = useState<ScorePopupData[]>([]);
  const popupIdRef = useRef(0);
  const prevScoreRef = useRef(0);
  const prevWordsTypedRef = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Score popups
  useEffect(() => {
    if (score > prevScoreRef.current && wordsTyped > prevWordsTypedRef.current) {
      const scoreDiff = score - prevScoreRef.current;
      const container = document.getElementById('game-container');
      if (container) {
        const rect = container.getBoundingClientRect();
        const x = rect.width / 2 + (Math.random() - 0.5) * 180;
        const y = rect.height * 0.38 + (Math.random() - 0.5) * 80;
        setScorePopups(prev => [...prev, {
          id: popupIdRef.current++,
          x, y,
          score: scoreDiff,
          combo,
        }]);
      }
    }
    prevScoreRef.current = score;
    prevWordsTypedRef.current = wordsTyped;
  }, [score, wordsTyped, combo]);

  const removePopup = useCallback((id: number) => {
    setScorePopups(prev => prev.filter(p => p.id !== id));
  }, []);

  // Prevent touch scroll
  useEffect(() => {
    const prevent = (e: TouchEvent) => {
      if (gameState === 'playing') e.preventDefault();
    };
    document.addEventListener('touchmove', prevent, { passive: false });
    return () => document.removeEventListener('touchmove', prevent);
  }, [gameState]);

  const shakeX = shakeIntensity > 0 ? (Math.random() - 0.5) * shakeIntensity : 0;
  const shakeY = shakeIntensity > 0 ? (Math.random() - 0.5) * shakeIntensity : 0;

  // Static bg dots (memoize to avoid re-render jitter)
  const bgDots = useMemo(() =>
    Array.from({ length: 16 }).map(() => ({
      w: 2 + Math.random() * 2.5,
      left: Math.random() * 100,
      top: Math.random() * 100,
      opacity: 0.03 + Math.random() * 0.04,
      delay: Math.random() * 5,
      dur: 4 + Math.random() * 4,
    }))
  , []);

  return (
    <div className="fixed inset-0 overflow-hidden select-none" style={{ background: '#ffffff' }}>

      {/* Minimal background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Tiny dot grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(220,38,38,0.04) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }} />

        {/* Floating dots */}
        {bgDots.map((d, i) => (
          <div key={i} className="absolute rounded-full"
            style={{
              width: d.w, height: d.w,
              left: `${d.left}%`, top: `${d.top}%`,
              backgroundColor: '#ef4444',
              opacity: d.opacity,
              animation: `twinkle ${d.dur}s ease-in-out infinite`,
              animationDelay: `${d.delay}s`,
            }} />
        ))}

        {/* Soft ambient blob top-right */}
        <div className="absolute -top-20 -right-20 w-[420px] h-[420px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(254,226,226,0.5), transparent 70%)',
            animation: 'floatSlow 12s ease-in-out infinite',
          }} />

        {/* Soft ambient blob bottom-left */}
        <div className="absolute -bottom-16 -left-16 w-[350px] h-[350px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(254,226,226,0.35), transparent 70%)',
            animation: 'floatSlow 15s ease-in-out infinite',
            animationDelay: '4s',
          }} />
      </div>

      {/* Game container */}
      <div
        ref={containerRef}
        id="game-container"
        className="relative w-full h-full"
        style={{ transform: `translate(${shakeX}px, ${shakeY}px)` }}
      >
        {/* Flash */}
        {flashColor && (
          <div className="absolute inset-0 z-30 pointer-events-none transition-opacity duration-100"
            style={{ backgroundColor: flashColor }} />
        )}

        {/* Words */}
        {gameState === 'playing' && words.map(word => (
          <FallingWordComponent key={word.id} word={word} isActive={word.id === activeWordId} />
        ))}

        {/* Particles */}
        <Particles particles={particles} />

        {/* Score popups */}
        {scorePopups.map(popup => (
          <ScorePopup key={popup.id} popup={popup} onDone={removePopup} />
        ))}

        {/* Wave banner */}
        {gameState === 'playing' && <WaveBanner wave={wave} />}

        {/* HUD */}
        {gameState === 'playing' && (
          <HUD score={score} lives={lives} combo={combo} wave={wave} currentInput={currentInput} onPause={pauseGame} />
        )}

        {/* State screens */}
        {gameState === 'start' && <StartScreen onStart={startGame} />}
        {gameState === 'paused' && <PauseScreen onResume={pauseGame} score={score} wave={wave} />}
        {gameState === 'gameover' && (
          <GameOverScreen score={score} wave={wave} wordsTyped={wordsTyped} maxCombo={maxCombo} highScores={highScores} onRestart={startGame} />
        )}

        {/* Mobile keyboard */}
        <VirtualKeyboard onKeyPress={handleKeyPress} visible={gameState === 'playing' && isMobile} />
      </div>
    </div>
  );
}
