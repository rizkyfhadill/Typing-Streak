import { useState, useCallback, useRef, useEffect } from 'react';
import {
  EASY_WORDS, MEDIUM_WORDS, HARD_WORDS, EXPERT_WORDS,
  GAME_CONFIG, GameState, FallingWord, Particle, HighScore
} from './constants';

const LOCAL_STORAGE_KEY = 'typestrike_highscores';

function getWordPool(wave: number): string[] {
  if (wave <= 3) return EASY_WORDS;
  if (wave <= 6) return [...EASY_WORDS, ...MEDIUM_WORDS];
  if (wave <= 10) return [...MEDIUM_WORDS, ...HARD_WORDS];
  return [...MEDIUM_WORDS, ...HARD_WORDS, ...EXPERT_WORDS];
}

function pickWord(pool: string[], existing: FallingWord[]): string {
  const existingFirstLetters = new Set(existing.filter(w => w.typed === 0 && w.active).map(w => w.word[0]));
  const filtered = pool.filter(w => !existingFirstLetters.has(w[0]) && !existing.some(e => e.word === w));
  const source = filtered.length > 0 ? filtered : pool;
  return source[Math.floor(Math.random() * source.length)];
}

function loadHighScores(): HighScore[] {
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveHighScores(scores: HighScore[]) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(scores));
}

export function useGameEngine() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [words, setWords] = useState<FallingWord[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(GAME_CONFIG.MAX_LIVES);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [wave, setWave] = useState(1);
  const [wordsTyped, setWordsTyped] = useState(0);
  const [currentInput, setCurrentInput] = useState('');
  const [activeWordId, setActiveWordId] = useState<number | null>(null);
  const [shakeIntensity, setShakeIntensity] = useState(0);
  const [highScores, setHighScores] = useState<HighScore[]>(loadHighScores());
  const [flashColor, setFlashColor] = useState<string | null>(null);

  const nextIdRef = useRef(1);
  const particleIdRef = useRef(1);
  const lastSpawnRef = useRef(0);
  const gameTimeRef = useRef(0);
  const comboTimerRef = useRef(0);
  const frameRef = useRef(0);
  const wordsRef = useRef(words);
  const livesRef = useRef(lives);
  const scoreRef = useRef(score);
  const comboRef = useRef(combo);
  const waveRef = useRef(wave);
  const wordsTypedRef = useRef(wordsTyped);
  const activeWordIdRef = useRef(activeWordId);
  const gameStateRef = useRef(gameState);
  const containerHeight = useRef(600);

  wordsRef.current = words;
  livesRef.current = lives;
  scoreRef.current = score;
  comboRef.current = combo;
  waveRef.current = wave;
  wordsTypedRef.current = wordsTyped;
  activeWordIdRef.current = activeWordId;
  gameStateRef.current = gameState;

  const spawnParticles = useCallback((x: number, y: number, count: number, hue: number, type: Particle['type'] = 'explosion') => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const speed = type === 'explosion' ? 2 + Math.random() * 5 : 1 + Math.random() * 3;
      newParticles.push({
        id: particleIdRef.current++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (type === 'star' ? 2 : 0),
        life: type === 'spark' ? 15 + Math.random() * 15 : 20 + Math.random() * 30,
        maxLife: type === 'spark' ? 30 : 50,
        size: type === 'star' ? 3 + Math.random() * 4 : 2 + Math.random() * 3,
        hue,
        type,
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  const triggerShake = useCallback((intensity: number) => {
    setShakeIntensity(intensity);
    setTimeout(() => setShakeIntensity(0), GAME_CONFIG.SCREEN_SHAKE_DURATION);
  }, []);

  const triggerFlash = useCallback((color: string) => {
    setFlashColor(color);
    setTimeout(() => setFlashColor(null), 100);
  }, []);

  const startGameRef = useRef<() => void>(() => {});
  const startGame = useCallback(() => {
    startGameRef.current();
  }, []);

  const pauseGame = useCallback(() => {
    if (gameStateRef.current === 'playing') setGameState('paused');
    else if (gameStateRef.current === 'paused') setGameState('playing');
  }, []);

  const endGame = useCallback(() => {
    setGameState('gameover');
    const newScore: HighScore = {
      score: scoreRef.current,
      wave: waveRef.current,
      date: new Date().toLocaleDateString(),
      wordsTyped: wordsTypedRef.current,
    };
    const updated = [...loadHighScores(), newScore]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    saveHighScores(updated);
    setHighScores(updated);
  }, []);

  const spawnWord = useCallback(() => {
    const pool = getWordPool(waveRef.current);
    const word = pickWord(pool, wordsRef.current);
    const lane = Math.floor(Math.random() * GAME_CONFIG.COLUMNS);
    const x = (lane / GAME_CONFIG.COLUMNS) * 80 + 10 + Math.random() * (80 / GAME_CONFIG.COLUMNS - 5);
    const speedMultiplier = 1 + (waveRef.current - 1) * 0.08;
    // Keep hue in red/warm range (340-380 wraps around to 0-20)
    const hue = 350 + Math.random() * 30;

    const newWord: FallingWord = {
      id: nextIdRef.current++,
      word,
      x,
      y: -5,
      speed: (GAME_CONFIG.INITIAL_FALL_SPEED + Math.random() * 0.15) * speedMultiplier,
      typed: 0,
      active: true,
      lane,
      hue,
    };

    setWords(prev => [...prev, newWord]);
  }, []);

  // Now that spawnWord is defined, wire up the startGame impl
  startGameRef.current = () => {
    setWords([]);
    setParticles([]);
    setScore(0);
    setLives(GAME_CONFIG.MAX_LIVES);
    setCombo(0);
    setMaxCombo(0);
    setWave(1);
    setWordsTyped(0);
    setCurrentInput('');
    setActiveWordId(null);
    setShakeIntensity(0);
    nextIdRef.current = 1;
    lastSpawnRef.current = -GAME_CONFIG.INITIAL_SPAWN_INTERVAL;
    gameTimeRef.current = 0;
    comboTimerRef.current = 0;
    setGameState('playing');
    // Spawn initial words quickly for instant action
    setTimeout(() => {
      spawnWord();
      setTimeout(() => spawnWord(), 700);
    }, 50);
  };

  const handleKeyPress = useCallback((key: string) => {
    if (gameStateRef.current !== 'playing') return;

    const currentWords = wordsRef.current;
    const currentActiveId = activeWordIdRef.current;

    // If we have an active word, continue typing it
    if (currentActiveId !== null) {
      const activeWord = currentWords.find(w => w.id === currentActiveId);
      if (activeWord && activeWord.active) {
        const nextChar = activeWord.word[activeWord.typed];
        if (key === nextChar) {
          // Correct keystroke
          const newTyped = activeWord.typed + 1;
          const wordElement = document.querySelector(`[data-word-id="${activeWord.id}"]`);
          const rect = wordElement?.getBoundingClientRect();
          const containerEl = document.getElementById('game-container');
          const containerRect = containerEl?.getBoundingClientRect();

          if (rect && containerRect) {
            const charWidth = rect.width / activeWord.word.length;
            const px = rect.left - containerRect.left + charWidth * activeWord.typed + charWidth / 2;
            const py = rect.top - containerRect.top + rect.height / 2;
            spawnParticles(px, py, GAME_CONFIG.PARTICLES_PER_LETTER, activeWord.hue, 'spark');
          }

          if (newTyped >= activeWord.word.length) {
            // Word completed!
            const newCombo = comboRef.current + 1;
            const wordScore = activeWord.word.length * 10 * Math.max(1, newCombo);
            setScore(s => s + wordScore);
            setCombo(newCombo);
            setMaxCombo(m => Math.max(m, newCombo));
            setWordsTyped(w => w + 1);
            comboTimerRef.current = GAME_CONFIG.COMBO_TIMEOUT;

            // Update wave every 8 words
            if ((wordsTypedRef.current + 1) % 8 === 0) {
              setWave(w => w + 1);
            }

            // Big explosion
            if (rect && containerRect) {
              const px = rect.left - containerRect.left + rect.width / 2;
              const py = rect.top - containerRect.top + rect.height / 2;
              spawnParticles(px, py, 12 + activeWord.word.length * 2, activeWord.hue, 'explosion');
              if (newCombo >= 5) {
                spawnParticles(px, py, 8, (activeWord.hue + 60) % 360, 'star');
              }
            }

            triggerShake(GAME_CONFIG.WORD_COMPLETE_SHAKE);
            if (newCombo >= 3) {
              triggerFlash('rgba(220, 38, 38, 0.08)');
            }

            setWords(prev => prev.filter(w => w.id !== activeWord.id));
            setActiveWordId(null);
            setCurrentInput('');
          } else {
            setWords(prev => prev.map(w =>
              w.id === activeWord.id ? { ...w, typed: newTyped } : w
            ));
            setCurrentInput(prev => prev + key);
          }
        } else {
          // Wrong key - break combo, small shake
          setCombo(0);
          comboTimerRef.current = 0;
          triggerShake(3);
          triggerFlash('rgba(220, 38, 38, 0.1)');
          // Reset the active word
          setWords(prev => prev.map(w =>
            w.id === activeWord.id ? { ...w, typed: 0 } : w
          ));
          setActiveWordId(null);
          setCurrentInput('');
        }
        return;
      }
    }

    // No active word - find one that starts with the pressed key
    const matching = currentWords
      .filter(w => w.active && w.typed === 0 && w.word[0] === key)
      .sort((a, b) => b.y - a.y); // Pick the lowest one (most urgent)

    if (matching.length > 0) {
      const target = matching[0];
      setActiveWordId(target.id);
      setCurrentInput(key);
      setWords(prev => prev.map(w =>
        w.id === target.id ? { ...w, typed: 1 } : w
      ));

      const wordElement = document.querySelector(`[data-word-id="${target.id}"]`);
      const rect = wordElement?.getBoundingClientRect();
      const containerEl = document.getElementById('game-container');
      const containerRect = containerEl?.getBoundingClientRect();
      if (rect && containerRect) {
        const px = rect.left - containerRect.left + 10;
        const py = rect.top - containerRect.top + rect.height / 2;
        spawnParticles(px, py, GAME_CONFIG.PARTICLES_PER_LETTER, target.hue, 'spark');
      }

      // Check if it was a 1-letter word
      if (target.word.length === 1) {
        const newCombo = comboRef.current + 1;
        const wordScore = 10 * Math.max(1, newCombo);
        setScore(s => s + wordScore);
        setCombo(newCombo);
        setMaxCombo(m => Math.max(m, newCombo));
        setWordsTyped(w => w + 1);
        comboTimerRef.current = GAME_CONFIG.COMBO_TIMEOUT;
        setWords(prev => prev.filter(w => w.id !== target.id));
        setActiveWordId(null);
        setCurrentInput('');
        triggerShake(GAME_CONFIG.WORD_COMPLETE_SHAKE);
      }
    }
  }, [spawnParticles, triggerShake, triggerFlash]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    let lastTime = performance.now();

    const gameLoop = (currentTime: number) => {
      if (gameStateRef.current !== 'playing') return;

      const deltaTime = Math.min(currentTime - lastTime, 50);
      lastTime = currentTime;
      gameTimeRef.current += deltaTime;

      // Combo timeout
      if (comboRef.current > 0) {
        comboTimerRef.current -= deltaTime;
        if (comboTimerRef.current <= 0) {
          setCombo(0);
        }
      }

      // Spawn words
      const spawnInterval = Math.max(
        GAME_CONFIG.MIN_SPAWN_INTERVAL,
        GAME_CONFIG.INITIAL_SPAWN_INTERVAL - waveRef.current * 120
      );
      if (gameTimeRef.current - lastSpawnRef.current > spawnInterval && wordsRef.current.length < 12) {
        lastSpawnRef.current = gameTimeRef.current;
        spawnWord();
      }

      // Update words
      setWords(prev => {
        const updated: FallingWord[] = [];
        let lostLife = false;
        for (const word of prev) {
          const newY = word.y + word.speed * (deltaTime / 16);
          if (newY > 105) {
            lostLife = true;
            // If this was the active word, deselect
            if (activeWordIdRef.current === word.id) {
              setActiveWordId(null);
              setCurrentInput('');
            }
          } else {
            updated.push({ ...word, y: newY });
          }
        }
        if (lostLife) {
          setLives(l => {
            const newLives = l - 1;
            if (newLives <= 0) {
              setTimeout(() => endGame(), 100);
            }
            return newLives;
          });
          setCombo(0);
          triggerShake(GAME_CONFIG.SCREEN_SHAKE_INTENSITY);
          triggerFlash('rgba(220, 38, 38, 0.12)');
        }
        return updated;
      });

      // Update particles
      setParticles(prev => {
        return prev
          .map(p => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.1,
            vx: p.vx * 0.98,
            life: p.life - 1,
          }))
          .filter(p => p.life > 0);
      });

      frameRef.current = requestAnimationFrame(gameLoop);
    };

    frameRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(frameRef.current);
  }, [gameState, spawnWord, endGame, triggerShake, triggerFlash]);

  // Keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (gameStateRef.current === 'playing' || gameStateRef.current === 'paused') {
          pauseGame();
        }
        return;
      }
      if (gameStateRef.current === 'start' || gameStateRef.current === 'gameover') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          startGame();
        }
        return;
      }
      if (gameStateRef.current === 'paused') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pauseGame();
        }
        return;
      }
      if (e.key.length === 1 && /[a-z]/i.test(e.key)) {
        e.preventDefault();
        handleKeyPress(e.key.toLowerCase());
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, pauseGame, startGame]);

  const setContainerHeight = useCallback((h: number) => {
    containerHeight.current = h;
  }, []);

  return {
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
    setContainerHeight,
  };
}
