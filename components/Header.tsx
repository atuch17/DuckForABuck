import React from 'react';

interface HeaderProps {
    totalAmountRaised: number;
    duckCount: number;
}

export const Header: React.FC<HeaderProps> = ({ totalAmountRaised, duckCount }) => {
  return (
    <header className="text-center z-10 mb-8">
      <h1 className="text-4xl md:text-5xl font-bold text-cyan-800" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}>
        Duck Pool
      </h1>
      <p className="text-slate-600 mt-2 max-w-md">
        ¡Cada donación añade un pato a la piscina! Ayúdanos a llenar la piscina y crear un adorable caos.
      </p>
      <div className="mt-4 flex flex-wrap justify-center items-center gap-4">
        <div className="text-xl font-bold text-yellow-500 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-md inline-flex items-center gap-2">
          <span role="img" aria-label="Money bag">💰</span>
          <span>${totalAmountRaised} Recaudados</span>
        </div>
        <div className="text-xl font-bold text-cyan-800 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-md inline-flex items-center gap-2">
          <span role="img" aria-label="Duck">🦆</span>
          <span>{duckCount} {duckCount === 1 ? 'Pato' : 'Patos'}</span>
        </div>
      </div>
    </header>
  );
};