import React from 'react';

interface ClockSvgProps {
  hours: number;
  minutes: number;
  dark?: boolean;
}

export const ClockSvg: React.FC<ClockSvgProps> = ({ hours, minutes, dark = false }) => {
  const minuteAngle = minutes * 6;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  return (
    <svg width="160" height="160" viewBox="0 0 160 160" className="clock-svg" aria-label={`Đồng hồ ${hours} giờ ${minutes} phút`}>
      <circle
        cx="80"
        cy="80"
        r="72"
        fill={dark ? '#0f1f38' : '#ffffff'}
        stroke={dark ? '#38bdf8' : '#f472b6'}
        strokeWidth="6"
      />
      {[...Array(12)].map((_, idx) => {
        const num = idx === 0 ? 12 : idx;
        const angleRad = ((idx * 30 - 90) * Math.PI) / 180;
        const tx = 80 + Math.cos(angleRad) * 53;
        const ty = 80 + Math.sin(angleRad) * 53;
        const x1 = 80 + Math.cos(angleRad) * 63;
        const y1 = 80 + Math.sin(angleRad) * 63;
        const x2 = 80 + Math.cos(angleRad) * 68;
        const y2 = 80 + Math.sin(angleRad) * 68;
        return (
          <g key={num}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={dark ? '#64748b' : '#cbd5e1'} strokeWidth="2.5" strokeLinecap="round" />
            <text
              x={tx}
              y={ty + 5}
              textAnchor="middle"
              fontSize="14"
              fontWeight="800"
              fill={dark ? '#e2e8f0' : '#334155'}
            >
              {num}
            </text>
          </g>
        );
      })}
      {/* Hour hand */}
      <line
        x1="80"
        y1="80"
        x2={80 + Math.sin((hourAngle * Math.PI) / 180) * 34}
        y2={80 - Math.cos((hourAngle * Math.PI) / 180) * 34}
        stroke={dark ? '#fbbf24' : '#ec4899'}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1="80"
        y1="80"
        x2={80 + Math.sin((minuteAngle * Math.PI) / 180) * 49}
        y2={80 - Math.cos((minuteAngle * Math.PI) / 180) * 49}
        stroke={dark ? '#38bdf8' : '#0ea5e9'}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="80" cy="80" r="6" fill={dark ? '#22c55e' : '#f59e0b'} />
    </svg>
  );
};
