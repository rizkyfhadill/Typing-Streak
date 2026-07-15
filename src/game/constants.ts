// Word lists by difficulty
export const EASY_WORDS = [
  'the', 'and', 'for', 'are', 'but', 'not', 'you', 'all', 'can', 'had',
  'her', 'was', 'one', 'our', 'out', 'day', 'get', 'has', 'him', 'his',
  'how', 'its', 'let', 'may', 'new', 'now', 'old', 'see', 'way', 'who',
  'did', 'got', 'run', 'say', 'she', 'too', 'use', 'big', 'top', 'end',
  'hot', 'red', 'sun', 'win', 'fly', 'key', 'mix', 'joy', 'zip', 'cup',
];

export const MEDIUM_WORDS = [
  'about', 'after', 'again', 'below', 'could', 'every', 'first', 'found',
  'great', 'house', 'large', 'learn', 'never', 'other', 'place', 'plant',
  'point', 'right', 'small', 'sound', 'spell', 'still', 'study', 'their',
  'there', 'these', 'thing', 'think', 'three', 'water', 'where', 'which',
  'world', 'would', 'write', 'angle', 'brave', 'candy', 'dance', 'eagle',
  'flame', 'ghost', 'heart', 'ivory', 'jolly', 'knack', 'lemon', 'magic',
  'noble', 'ocean', 'piano', 'quest', 'radar', 'storm', 'tower', 'ultra',
  'vigor', 'witch', 'xenon', 'yacht', 'zebra', 'blitz', 'chaos', 'drift',
];

export const HARD_WORDS = [
  'between', 'country', 'develop', 'element', 'fortune', 'general',
  'history', 'imagine', 'justice', 'kingdom', 'leading', 'machine',
  'natural', 'operate', 'pattern', 'quantum', 'reverse', 'silence',
  'thunder', 'unicorn', 'venture', 'warrior', 'xylitol', 'yielded',
  'zephyrs', 'blaster', 'crystal', 'dynamic', 'eclipse', 'firefly',
  'gadgets', 'hacking', 'impulse', 'javelin', 'kinetic', 'lattice',
  'mystery', 'nuclear', 'orbital', 'phoenix', 'reactor', 'synapse',
  'typhoon', 'paradox', 'voltage', 'archive', 'browser', 'cascade',
];

export const EXPERT_WORDS = [
  'algorithm', 'bandwidth', 'configure', 'dashboard', 'ecosystem',
  'framework', 'generator', 'hyperlink', 'interface', 'javascript',
  'keystroke', 'logarithm', 'magnitude', 'namespace', 'orchestra',
  'processor', 'quicksand', 'resilient', 'synthesis', 'transform',
  'undertake', 'vorticity', 'wanderlust', 'xylophone', 'yesterday',
  'blueprint', 'clockwork', 'driftwood', 'elephants', 'fireworks',
  'globalize', 'holograph', 'intricate', 'juxtapose', 'knowledge',
];

export const GAME_CONFIG = {
  INITIAL_SPAWN_INTERVAL: 2500,
  MIN_SPAWN_INTERVAL: 600,
  INITIAL_FALL_SPEED: 0.4,
  MAX_FALL_SPEED: 2.0,
  SPEED_INCREASE_RATE: 0.003,
  SPAWN_DECREASE_RATE: 15,
  MAX_LIVES: 5,
  COMBO_TIMEOUT: 3000,
  PARTICLES_PER_LETTER: 3,
  SCREEN_SHAKE_DURATION: 200,
  SCREEN_SHAKE_INTENSITY: 6,
  WORD_COMPLETE_SHAKE: 10,
  COLUMNS: 8,
};

export type GameState = 'start' | 'playing' | 'paused' | 'gameover';

export interface FallingWord {
  id: number;
  word: string;
  x: number;
  y: number;
  speed: number;
  typed: number;
  active: boolean;
  lane: number;
  hue: number;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
  type: 'explosion' | 'trail' | 'spark' | 'star';
}

export interface HighScore {
  score: number;
  wave: number;
  date: string;
  wordsTyped: number;
}
