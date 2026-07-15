import React, { useCallback } from 'react';

interface VirtualKeyboardProps {
  onKeyPress: (key: string) => void;
  visible: boolean;
}

const ROWS = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ onKeyPress, visible }) => {
  const handlePress = useCallback((key: string) => {
    onKeyPress(key);
  }, [onKeyPress]);

  if (!visible) return null;

  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 pb-safe md:hidden"
      style={{ background: 'linear-gradient(to bottom, rgba(249,250,251,0.96), rgba(243,244,246,0.98))', backdropFilter: 'blur(8px)', borderTop: '1px solid #e5e7eb' }}>
      <div className="px-1 pt-1.5 pb-1">
        {ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="flex justify-center gap-[4px] mb-[4px]">
            {rowIdx === 2 && <div className="w-6" />}
            {row.map(key => (
              <button
                key={key}
                onPointerDown={(e) => {
                  e.preventDefault();
                  handlePress(key);
                }}
                className="touch-manipulation select-none"
                style={{
                  flex: 1,
                  maxWidth: '36px',
                  height: '42px',
                  borderRadius: '10px',
                  background: '#ffffff',
                  border: '1px solid #e5e7eb',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  color: '#374151',
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: '15px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  WebkitTapHighlightColor: 'transparent',
                }}
              >
                {key}
              </button>
            ))}
            {rowIdx === 2 && <div className="w-6" />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default React.memo(VirtualKeyboard);
