import React from 'react';

interface BrandLogoProps {
  className?: string;
}

const BrandLogo: React.FC<BrandLogoProps> = ({ className }) => {
  return (
    <svg 
      viewBox="0 0 220 90" 
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="Casa MIGMAG Logo"
    >
      {/* CASA: Top, elegant, wide spacing */}
      <text 
        x="110" 
        y="25" 
        textAnchor="middle" 
        style={{ 
          fontFamily: '"Inter", sans-serif', 
          fontSize: '11px', 
          letterSpacing: '0.5em', 
          fontWeight: 400 
        }}
      >
        CASA
      </text>
      
      {/* MIGMAG: Main, Serif, Sophisticated */}
      <text 
        x="110" 
        y="68" 
        textAnchor="middle" 
        style={{ 
          fontFamily: '"Playfair Display", serif', 
          fontSize: '38px', 
          letterSpacing: '0.08em', 
          fontWeight: 500
        }}
      >
        MIGMAG
      </text>
      
      {/* Subtle separator line to anchor the two elements */}
      <line x1="100" y1="34" x2="120" y2="34" stroke="currentColor" strokeWidth="0.5" opacity="0.6" />
      
      {/* Stylized Olive Drop replacing the dot of the 'I' in MIGMAG if possible, 
          but since it's text, we can add a subtle drop icon below or integrated. 
          For "faithful" text reproduction, we keep it clean. 
          Let's add a very subtle drop icon at the bottom center as a punctuation. */}
      
      <path 
        d="M110 78 C110 78 108 81 108 82.5 C108 83.8 108.9 85 110 85 C111.1 85 112 83.8 112 82.5 C112 81 110 78 110 78Z" 
        fill="currentColor" 
        opacity="0.8"
      />
    </svg>
  );
};

export default BrandLogo;