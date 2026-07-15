import React from 'react';
import { Particle } from './constants';

interface ParticlesProps {
  particles: Particle[];
}

const Particles: React.FC<ParticlesProps> = ({ particles }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-30">
      {particles.map(p => {
        const opacity = Math.max(0, p.life / p.maxLife);
        const scale = p.type === 'star' ? 1 + (1 - opacity) * 0.5 : opacity;
        const isStarType = p.type === 'star';
        const s = p.size * scale;

        return (
          <div
            key={p.id}
            className="absolute"
            style={{
              left: `${p.x}px`,
              top: `${p.y}px`,
              width: `${s}px`,
              height: `${s}px`,
              borderRadius: isStarType ? '2px' : '50%',
              transform: `translate(-50%, -50%) ${isStarType ? `rotate(${p.life * 12}deg)` : ''}`,
              backgroundColor: isStarType
                ? `rgba(250, 204, 21, ${opacity * 0.9})`
                : p.type === 'explosion'
                ? `rgba(239, 68, 68, ${opacity * 0.85})`
                : `rgba(220, 38, 38, ${opacity * 0.7})`,
              boxShadow: p.type === 'explosion'
                ? `0 0 ${s}px rgba(239, 68, 68, ${opacity * 0.4})`
                : isStarType
                ? `0 0 ${s * 2}px rgba(250, 204, 21, ${opacity * 0.5})`
                : 'none',
              willChange: 'transform, opacity',
            }}
          />
        );
      })}
    </div>
  );
};

export default React.memo(Particles);
