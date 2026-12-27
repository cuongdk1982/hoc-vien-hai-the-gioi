import React from 'react';

interface ShapeSvgProps {
  shape: 'circle' | 'square' | 'triangle' | 'rectangle' | 'star' | 'heart';
  dark?: boolean;
}

export const ShapeSvg: React.FC<ShapeSvgProps> = ({ shape, dark = false }) => {
  const fill = dark ? '#22c55e' : '#f472b6';
  const stroke = dark ? '#86efac' : '#be185d';

  return (
    <svg width="140" height="110" viewBox="0 0 140 110" className="shape-svg" aria-label={shape}>
      {shape === 'circle' && <circle cx="70" cy="55" r="42" fill={fill} stroke={stroke} strokeWidth="5" />}
      {shape === 'square' && <rect x="28" y="13" width="84" height="84" rx="6" fill={fill} stroke={stroke} strokeWidth="5" />}
      {shape === 'rectangle' && <rect x="14" y="22" width="112" height="66" rx="6" fill={fill} stroke={stroke} strokeWidth="5" />}
      {shape === 'triangle' && <polygon points="70,12 122,96 18,96" fill={fill} stroke={stroke} strokeWidth="5" strokeLinejoin="round" />}
      {shape === 'star' && (
        <polygon
          points="70,10 85,42 120,46 94,70 101,103 70,86 39,103 46,70 20,46 55,42"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
      {shape === 'heart' && (
        <path
          d="M70 96 C25 68 18 35 40 22 C54 14 66 24 70 33 C74 24 86 14 100 22 C122 35 115 68 70 96 Z"
          fill="#fb7185"
          stroke="#be123c"
          strokeWidth="4"
        />
      )}
    </svg>
  );
};
