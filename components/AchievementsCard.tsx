import React from 'react';
import type { Donation, DuckData } from '../types';

interface Props { ducks: DuckData[]; donations: Donation[]; donorCount: number; total: number; }

export const AchievementsCard: React.FC<Props> = ({ ducks, donations, donorCount, total }) => {
  const badges = [
    { emoji: '🐣', name: 'Primer chapuzón', hint: '1 pato en el agua', done: ducks.length >= 1 },
    { emoji: '🦆', name: 'Bandada seria', hint: '10 patos', done: ducks.length >= 10 },
    { emoji: '🌊', name: 'Marea plumífera', hint: '25 patos', done: ducks.length >= 25 },
    { emoji: '🙋', name: 'Esto es un grupo', hint: '5 donantes', done: donorCount >= 5 },
    { emoji: '👑', name: 'Realeza acuática', hint: 'un pato real', done: donations.some((d) => d.variant === 'real') },
    { emoji: '🦢', name: 'Leyenda viva', hint: 'un cisne legendario', done: donations.some((d) => d.variant === 'cisne') },
    { emoji: '💰', name: 'Cien de mentira', hint: '100 € acumulados', done: total >= 100 },
    { emoji: '🏆', name: 'Imperio pato', hint: '500 € acumulados', done: total >= 500 },
  ];
  const unlocked = badges.filter((b) => b.done).length;
  return (
    <section className="card achievements-card" aria-labelledby="achievements-title">
      <h2 id="achievements-title">🏅 Logros <small>{unlocked}/{badges.length}</small></h2>
      <ul className="badge-grid">
        {badges.map((badge) => (
          <li key={badge.name} className={badge.done ? 'badge-item badge-item--done' : 'badge-item'} aria-label={`${badge.name}: ${badge.done ? 'conseguido' : `pendiente, ${badge.hint}`}`}>
            <span className="badge-emoji" aria-hidden="true">{badge.done ? badge.emoji : '🔒'}</span>
            <strong>{badge.name}</strong>
            <small>{badge.hint}</small>
          </li>
        ))}
      </ul>
    </section>
  );
};
