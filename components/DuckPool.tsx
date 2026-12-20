import React from 'react';
import type { DuckData } from '../types';
import { formatEuros, levelForVariant } from '../levels';
import { DuckIcon } from './DuckIcon';

interface DuckPoolProps {
  ducks: DuckData[];
  /** Pato recién añadido: muestra salpicadura y ondas extra */
  splashDuckId: number | null;
  onDuckClick?: (duck: DuckData) => void;
}

const BUBBLES = [
  { left: '18%', size: 8, delay: '0s', duration: '7s' },
  { left: '32%', size: 5, delay: '2.2s', duration: '9s' },
  { left: '55%', size: 10, delay: '1.1s', duration: '8s' },
  { left: '70%', size: 6, delay: '3.4s', duration: '10s' },
  { left: '82%', size: 7, delay: '0.6s', duration: '7.5s' },
  { left: '44%', size: 4, delay: '4.5s', duration: '11s' },
];

const DROPLETS = [-46, -28, -10, 10, 28, 46];

export const DuckPool: React.FC<DuckPoolProps> = ({ ducks, splashDuckId, onDuckClick }) => {
  const splashDuck = ducks.find((duck) => duck.id === splashDuckId) ?? null;

  return (
    <div className="pool-wrap" aria-label={`Piscina con ${ducks.length} patos`}>
      <div className="pool-rim" aria-hidden="true" />
      <div className="pool-water">
        <div className="pool-waves" aria-hidden="true" />
        <div className="pool-shine" aria-hidden="true" />
        {BUBBLES.map((bubble, index) => (
          <span
            key={index}
            className="bubble"
            aria-hidden="true"
            style={{
              left: bubble.left,
              width: bubble.size,
              height: bubble.size,
              animationDelay: bubble.delay,
              animationDuration: bubble.duration,
            }}
          />
        ))}

        {splashDuck && (
          <div
            key={`splash-${splashDuck.id}`}
            className="splash"
            aria-hidden="true"
            style={{ left: `${splashDuck.x}%`, top: `${splashDuck.y}%` }}
          >
            <span className="splash-ring" />
            <span className="splash-ring splash-ring--late" />
            {DROPLETS.map((angle) => (
              <span
                key={angle}
                className="droplet"
                style={{ ['--angle' as string]: `${angle}deg` }}
              />
            ))}
          </div>
        )}

        {ducks.length === 0 && (
          <p className="pool-empty">
            La piscina está vacía y tristísima.
            <br />
            <strong>Añade el primer pato 🦆</strong>
          </p>
        )}

        {ducks.map((duck) => {
          const level = levelForVariant(duck.variant);
          return (
            <div
              key={duck.id}
              className="duck"
              style={{
                left: `${duck.x}%`,
                top: `${duck.y}%`,
                zIndex: Math.round(duck.y) + 2,
              }}
              title={`${duck.donorName} · ${level.name} · ${formatEuros(duck.amount)}`}
              role="button"
              tabIndex={0}
              aria-label={`Pato de ${duck.donorName}, ${level.name}, ${formatEuros(duck.amount)} de mentira. Pulsa para saludarlo`}
              onClick={() => onDuckClick?.(duck)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onDuckClick?.(duck);
                }
              }}
            >
              <div
                className="duck-inner"
                style={{
                  ['--duck-rotation' as string]: `${duck.rotation}deg`,
                  ['--duck-scale' as string]: duck.scale,
                  animationDelay: `${duck.animationDelay}, ${duck.animationDelay}`,
                  animationDuration: `0.55s, ${duck.animationDuration}`,
                }}
              >
                <DuckIcon variant={duck.variant} />
              </div>
              <span className="duck-ripple" aria-hidden="true" />
              <span className="duck-tooltip" role="tooltip">
                {level.emoji} {duck.donorName}
                <small>
                  {level.name} · {formatEuros(duck.amount)}
                </small>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
