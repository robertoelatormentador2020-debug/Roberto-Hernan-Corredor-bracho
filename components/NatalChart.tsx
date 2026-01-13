
import React from 'react';
import { NatalChartData, PlanetPosition } from '../types';

interface NatalChartProps {
  data: NatalChartData;
}

const ZODIAC_SYMBOLS: Record<string, string> = {
  'Aries': '♈', 'Taurus': '♉', 'Gemini': '♊', 'Cancer': '♋', 
  'Leo': '♌', 'Virgo': '♍', 'Libra': '♎', 'Scorpio': '♏', 
  'Sagittarius': '♐', 'Capricorn': '♑', 'Aquarius': '♒', 'Pisces': '♓'
};

const PLANET_SYMBOLS: Record<string, string> = {
  'Sun': '☉', 'Moon': '☽', 'Mercury': '☿', 'Venus': '♀', 
  'Mars': '♂', 'Jupiter': '♃', 'Saturn': '♄', 'Uranus': '♅', 
  'Neptune': '♆', 'Pluto': '♇', 'Chiron': '⚷', 'North Node': '☊', 'South Node': '☋',
  'Sol': '☉', 'Luna': '☽', 'Mercurio': '☿', 'Marte': '♂', 
  'Júpiter': '♃', 'Saturno': '♄', 'Urano': '♅', 'Neptuno': '♆', 
  'Plutón': '♇', 'Quirón': '⚷', 'Nodo Norte': '☊', 'Nodo Sur': '☋'
};

const SIGNS = [
  'Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 
  'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'
];

export const NatalChart: React.FC<NatalChartProps> = ({ data }) => {
  if (!data || !data.planets) return null;

  const size = 600;
  const center = size / 2;
  const radius = center - 60;
  const signsRadius = radius + 25;
  const innerRadius = radius - 70;
  const planetsRadiusBase = innerRadius - 35;

  const getPos = (absoluteDegree: number, r: number) => {
    const ascDeg = data.ascendantDegree || 0;
    const angle = (180 + (ascDeg - absoluteDegree)) % 360;
    const rad = (angle * Math.PI) / 180;
    return {
      x: center + r * Math.cos(rad),
      y: center + r * Math.sin(rad),
      angle
    };
  };

  const getAbsoluteDegree = (p: { sign: string; degree: number }) => {
    const signIdx = SIGNS.indexOf(p.sign);
    const signOffset = signIdx === -1 ? 0 : signIdx * 30;
    return (signOffset + (p.degree || 0)) % 360;
  };

  const sortedPlanets = [...data.planets]
    .map(p => ({ ...p, absDeg: getAbsoluteDegree(p) }))
    .sort((a, b) => a.absDeg - b.absDeg);

  const planetPlacements = sortedPlanets.map((p, i) => {
    let rOffset = 0;
    const prev = sortedPlanets[i - 1];
    if (prev && Math.abs(p.absDeg - prev.absDeg) < 4) {
      rOffset = (i % 2 === 0) ? 20 : -20;
    }
    return { ...p, r: planetsRadiusBase + rOffset };
  });

  return (
    <div className="relative group p-4 glass rounded-full shadow-[0_0_120px_rgba(59,130,246,0.15)] scale-90 sm:scale-100">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="animate-in fade-in duration-1000">
        <defs>
          <radialGradient id="innerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(59,130,246,0.1)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>

        <circle cx={center} cy={center} r={innerRadius} fill="url(#innerGlow)" />

        {/* Zodiac Ring */}
        {SIGNS.map((sign, i) => {
          const startDeg = i * 30;
          const endDeg = (i + 1) * 30;
          const midDeg = i * 30 + 15;
          
          const p1 = getPos(startDeg, radius);
          const p2 = getPos(endDeg, radius);
          const textPos = getPos(midDeg, signsRadius);
          
          return (
            <g key={sign}>
              <path
                d={`M ${center} ${center} L ${p1.x} ${p1.y} A ${radius} ${radius} 0 0 0 ${p2.x} ${p2.y} Z`}
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
              <text
                x={textPos.x} y={textPos.y}
                fill="rgba(255,255,255,0.3)"
                fontSize="18"
                textAnchor="middle"
                dominantBaseline="middle"
                transform={`rotate(${textPos.angle + 90}, ${textPos.x}, ${textPos.y})`}
              >
                {ZODIAC_SYMBOLS[sign] || '?'}
              </text>
            </g>
          );
        })}

        {/* Aspects */}
        {planetPlacements.map((p1, idx) => {
          return planetPlacements.slice(idx + 1).map((p2, j) => {
            const diff = Math.abs(p1.absDeg - p2.absDeg);
            const normDiff = diff > 180 ? 360 - diff : diff;
            
            let color = "";
            if (Math.abs(normDiff - 90) < 5 || Math.abs(normDiff - 180) < 5) color = "rgba(239,68,68,0.15)";
            if (Math.abs(normDiff - 120) < 5 || Math.abs(normDiff - 60) < 5) color = "rgba(59,130,246,0.15)";
            
            if (color) {
              const pos1 = getPos(p1.absDeg, planetsRadiusBase);
              const pos2 = getPos(p2.absDeg, planetsRadiusBase);
              return <line key={`${idx}-${j}`} x1={pos1.x} y1={pos1.y} x2={pos2.x} y2={pos2.y} stroke={color} strokeWidth="1" />;
            }
            return null;
          });
        })}

        {/* House Lines */}
        {(data.houses || []).map((degree, i) => {
          const pos = getPos(degree, radius);
          const isAngular = i === 0 || i === 3 || i === 6 || i === 9;
          return (
            <g key={`house-${i}`}>
              <line 
                x1={center} y1={center} x2={pos.x} y2={pos.y} 
                stroke={isAngular ? "rgba(59,130,246,0.4)" : "rgba(255,255,255,0.08)"} 
                strokeWidth={isAngular ? "2" : "1"} 
              />
              {(() => {
                const nextCusp = data.houses[(i + 1) % 12];
                const diff = (nextCusp - degree + 360) % 360;
                const midHouse = (degree + diff / 2) % 360;
                const hPos = getPos(midHouse, innerRadius - 15);
                return <text x={hPos.x} y={hPos.y} fontSize="8" fill="rgba(255,255,255,0.2)" textAnchor="middle">{i + 1}</text>;
              })()}
            </g>
          );
        })}

        <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <circle cx={center} cy={center} r={innerRadius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />

        {/* Planets and Nodes */}
        {planetPlacements.map((p, i) => {
          const pos = getPos(p.absDeg, p.r);
          const degStr = p.degree != null ? p.degree.toFixed(1) : '0.0';
          return (
            <g key={`${p.name}-${i}`} className="cursor-help group/planet">
              <circle 
                cx={pos.x} cy={pos.y} r="12" 
                className="fill-[#05070a] stroke-blue-500/40 group-hover/planet:stroke-blue-400 transition-all shadow-glow" 
                strokeWidth="1" 
              />
              <text 
                x={pos.x} y={pos.y} 
                textAnchor="middle" 
                dominantBaseline="middle" 
                fill="white" 
                fontSize="14"
              >
                {PLANET_SYMBOLS[p.name] || p.symbol || (p.name ? p.name[0] : '?')}
              </text>
              <title>{`${p.name || 'Planeta'} en ${p.sign || 'Signo'} ${degStr}° (Casa ${p.house || '?'})`}</title>
            </g>
          );
        })}

        {/* Main Axes */}
        <line x1={getPos(data.ascendantDegree || 0, radius).x} y1={getPos(data.ascendantDegree || 0, radius).y} x2={getPos(((data.ascendantDegree || 0) + 180)%360, radius).x} y2={getPos(((data.ascendantDegree || 0) + 180)%360, radius).y} stroke="#3b82f6" strokeWidth="2" opacity="0.6" />
        <line x1={getPos(data.midheavenDegree || 0, radius).x} y1={getPos(data.midheavenDegree || 0, radius).y} x2={getPos(((data.midheavenDegree || 0) + 180)%360, radius).x} y2={getPos(((data.midheavenDegree || 0) + 180)%360, radius).y} stroke="#8b5cf6" strokeWidth="2" opacity="0.4" />
      </svg>
    </div>
  );
};
