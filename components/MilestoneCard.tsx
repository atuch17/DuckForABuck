import React from 'react';
import { MILESTONES, formatEuros, nextMilestone } from '../levels';

interface MilestoneCardProps {
  total: number;
}

export const MilestoneCard: React.FC<MilestoneCardProps> = ({ total }) => {
  const next = nextMilestone(total);
  const achieved = MILESTONES.filter((milestone) => total >= milestone.target);
  const previousTarget = achieved.length > 0 ? achieved[achieved.length - 1].target : 0;
  const progress = next
    ? Math.min(100, ((total - previousTarget) / (next.target - previousTarget)) * 100)
    : 100;

  return (
    <section className="card milestone-card" aria-labelledby="milestone-title">
      <h2 id="milestone-title">🎯 Hitos de la piscina</h2>
      {next ? (
        <>
          <p className="milestone-next">
            Siguiente hito: {next.emoji} <strong>{next.name}</strong> — faltan{' '}
            {formatEuros(next.target - total)} de mentira
          </p>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuemin={previousTarget}
            aria-valuemax={next.target}
            aria-valuenow={Math.min(total, next.target)}
            aria-label={`Progreso hacia ${next.name}`}
          >
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="milestone-scale">
            <span>{formatEuros(previousTarget)}</span>
            <span>{formatEuros(total)}</span>
            <span>{formatEuros(next.target)}</span>
          </p>
        </>
      ) : (
        <p className="milestone-next">
          🌍 <strong>¡Todos los hitos conseguidos!</strong> La dominación acuática es total.
        </p>
      )}
      <ul className="milestone-list">
        {MILESTONES.map((milestone) => {
          const done = total >= milestone.target;
          return (
            <li key={milestone.target} className={done ? 'milestone--done' : undefined}>
              <span aria-hidden="true">{done ? '✅' : milestone.emoji}</span>
              {milestone.name}
              <small>{formatEuros(milestone.target)}</small>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
