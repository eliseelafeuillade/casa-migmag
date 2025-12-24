import React from 'react';

const PortugalMap: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 300 600" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Abstract Outline of Portugal */}
      <path 
        d="M80,50 
           L120,50 L140,60 L150,90 L140,120 
           L160,140 L170,180 L160,220 
           L150,260 L160,300 L140,350 
           L120,400 L110,450 L100,500 
           L60,520 L40,500 L30,450 
           L20,350 L30,250 L40,150 
           L50,100 Z" 
        className="stroke-migmag-gold stroke-[1.5] opacity-40"
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Refined Path imitating the border roughly */}
      <path 
        d="M90 20 C 110 20, 130 30, 140 40 
           C 160 60, 150 100, 160 120
           C 180 160, 170 200, 160 250
           C 150 300, 130 350, 110 400
           C 90 450, 80 500, 60 510
           C 40 500, 30 400, 30 300
           C 30 200, 40 100, 90 20 Z" 
         className="stroke-migmag-gold stroke-[0.8] fill-transparent"
      />

      {/* Castelo Branco Marker (Approximate location relative to abstract shape) */}
      <g className="animate-[pulse_3s_ease-in-out_infinite]">
        <circle cx="125" cy="240" r="3" className="fill-migmag-gold" />
        <circle cx="125" cy="240" r="8" className="stroke-migmag-gold stroke-[0.5] opacity-50" />
      </g>

      {/* Label */}
      <text 
        x="140" 
        y="244" 
        className="fill-migmag-gold text-[10px] uppercase tracking-widest font-sans opacity-80"
        style={{ textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}
      >
        Castelo Branco
      </text>
    </svg>
  );
};

export default PortugalMap;