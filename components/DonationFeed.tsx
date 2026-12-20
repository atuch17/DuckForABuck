import React, { useEffect, useState } from 'react';
import type { Donation } from '../types';
import { formatEuros, levelForVariant, timeAgo } from '../levels';

interface DonationFeedProps {
  donations: Donation[];
}

export const DonationFeed: React.FC<DonationFeedProps> = ({ donations }) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const latest = donations.slice(0, 8);

  return (
    <section className="card" aria-labelledby="feed-title">
      <h2 id="feed-title">💦 Últimas donaciones</h2>
      {latest.length === 0 ? (
        <p className="empty-note">Aún no ha caído ningún pato. El agua está demasiado tranquila…</p>
      ) : (
        <ul className="feed-list">
          {latest.map((donation) => (
            <li key={donation.id} className="feed-row">
              <span className="feed-emoji" aria-hidden="true">
                {levelForVariant(donation.variant).emoji}
              </span>
              <span className="feed-text">
                <strong>{donation.name}</strong> añadió un {donation.levelName.toLowerCase()}
                <small>{timeAgo(donation.at, now)}</small>
              </span>
              <span className="feed-amount">+{formatEuros(donation.amount)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
