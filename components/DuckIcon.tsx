
import React from 'react';

export const DuckIcon: React.FC = () => {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(3px 5px 2px rgb(0 0 0 / 0.2))' }}>
      <g>
        {/* Body */}
        <path d="M20,60 C5,45 25,20 50,25 C70,20 90,40 80,60 C95,70 85,90 70,90 C50,95 30,85 20,60 Z" fill="#FFD700" />
        {/* Head */}
        <circle cx="75" cy="40" r="20" fill="#FFD700" />
        {/* Beak */}
        <path d="M90,40 C95,35 105,40 100,45 C95,50 88,45 90,40 Z" fill="#FFA500" />
        {/* Eye */}
        <circle cx="82" cy="38" r="3" fill="#2c2c2c" />
      </g>
    </svg>
  );
};
