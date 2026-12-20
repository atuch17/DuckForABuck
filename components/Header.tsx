import React from 'react';
import { formatEuros } from '../levels';

interface HeaderProps {
  totalAmountRaised: number;
  duckCount: number;
  donorCount: number;
}

export const Header: React.FC<HeaderProps> = ({ totalAmountRaised, duckCount, donorCount }) => (
  <header className="hero">
    <p className="demo-badge">🎭 Demo sin pagos reales</p>
    <h1>
      Duck<span className="hero-accent">ForA</span>Buck <span aria-hidden="true">🦆</span>
    </h1>
    <p className="hero-subtitle">
      Cada donación añade un pato a la piscina. Cuanto más donas, más grande, raro y
      orgulloso es tu pato. Llena el estanque y crea un adorable caos plumífero.
    </p>
    <div className="stat-row" aria-label="Resumen de la piscina">
      <span className="stat stat--money">💰 {formatEuros(totalAmountRaised)} de mentira</span>
      <span className="stat">
        🦆 {duckCount} {duckCount === 1 ? 'pato' : 'patos'}
      </span>
      <span className="stat">
        🙋 {donorCount} {donorCount === 1 ? 'donante' : 'donantes'}
      </span>
    </div>
  </header>
);
