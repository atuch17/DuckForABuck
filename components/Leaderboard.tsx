import React, { useMemo, useState } from 'react';
import type { DonorSummary } from '../types';
import { formatEuros, levelForVariant } from '../levels';

interface LeaderboardProps {
  donors: DonorSummary[];
  latestDonorName: string | null;
}

const MEDALS = ['🥇', '🥈', '🥉'];

const normalize = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const Leaderboard: React.FC<LeaderboardProps> = ({ donors, latestDonorName }) => {
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const ranked = donors.map((donor, index) => ({ ...donor, rank: index + 1 }));
    const needle = normalize(query.trim());
    if (!needle) return ranked;
    return ranked.filter((donor) => normalize(donor.name).includes(needle));
  }, [donors, query]);

  return (
    <section className="card" aria-labelledby="ranking-title">
      <h2 id="ranking-title">🏆 Ranking de donantes</h2>
      <label className="search-box">
        <span aria-hidden="true">🔎</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Buscar donante…"
          aria-label="Buscar donante en el ranking"
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label="Limpiar búsqueda">
            ✕
          </button>
        )}
      </label>

      {donors.length === 0 ? (
        <p className="empty-note">Nadie ha donado todavía. El trono está libre 👑</p>
      ) : visible.length === 0 ? (
        <p className="empty-note">Ningún donante coincide con «{query}». ¿Seguro que ha donado? 🤔</p>
      ) : (
        <ol className="ranking-list">
          {visible.map((donor) => {
            const level = levelForVariant(donor.bestVariant);
            return (
              <li
                key={donor.name}
                className={`ranking-row${donor.name === latestDonorName ? ' ranking-row--latest' : ''}`}
              >
                <span className="ranking-medal" aria-label={`Puesto ${donor.rank}`}>
                  {MEDALS[donor.rank - 1] ?? `#${donor.rank}`}
                </span>
                <span className="ranking-name">
                  {donor.name}
                  <small>
                    {level.emoji} {level.name} · {donor.ducks}{' '}
                    {donor.ducks === 1 ? 'pato' : 'patos'}
                  </small>
                </span>
                <span className="ranking-amount">{formatEuros(donor.total)}</span>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
};
