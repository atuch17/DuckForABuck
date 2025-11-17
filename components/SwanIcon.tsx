import React from 'react';

export const SwanIcon: React.FC = () => {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(3px 5px 2px rgb(0 0 0 / 0.2))' }}>
      <g>
        {/* Body */}
        <path d="M20,65 C5,50 30,25 55,30 C75,25 95,45 85,65 C100,75 90,95 75,95 C55,100 35,90 20,65 Z" fill="#FFFFFF" stroke="#e0e0e0" strokeWidth="1" />
        {/* Neck */}
        <path d="M55,30 C45,10 70,-10 80,15 C90,40 75,45 75,45" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
        <path d="M55,30 C45,10 70,-10 80,15 C90,40 75,45 75,45" fill="none" stroke="#e0e0e0" strokeWidth="15" strokeLinecap="round" />
        <path d="M55,30 C45,10 70,-10 80,15 C90,40 75,45 75,45" fill="none" stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round" />

        {/* Head */}
        <circle cx="80" cy="15" r="8" fill="#FFFFFF" />
        {/* Beak */}
        <path d="M85,12 C95,10 98,18 90,20 Z" fill="#FFA500" />
        <path d="M85,12 C87,10 90,12 90,14" fill="#2c2c2c" />
        {/* Eye */}
        <circle cx="83" cy="13" r="2" fill="#2c2c2c" />
      </g>
    </svg>
  );
};