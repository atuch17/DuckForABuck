import type { DuckVariant } from './types';

export interface DuckLevel {
  min: number;
  variant: DuckVariant;
  name: string;
  emoji: string;
  blurb: string;
}

/** Niveles de pato según el importe de la donación (de mayor a menor). */
export const DUCK_LEVELS: DuckLevel[] = [
  { min: 100, variant: 'cisne', name: 'Cisne legendario', emoji: '🦢', blurb: 'Ya no es un pato. Es una leyenda con plumas.' },
  { min: 50, variant: 'real', name: 'Pato real', emoji: '👑', blurb: 'Corona, porte y cero humildad.' },
  { min: 20, variant: 'dorado', name: 'Pato dorado', emoji: '✨', blurb: 'Brilla tanto que los demás patos usan gafas.' },
  { min: 10, variant: 'capitan', name: 'Pato capitán', emoji: '⚓', blurb: 'Manda en la piscina. Nadie le discute.' },
  { min: 5, variant: 'fiestero', name: 'Pato fiestero', emoji: '🥳', blurb: 'Llega con gorro y se queda hasta que cierran.' },
  { min: 3, variant: 'gafas', name: 'Pato con gafas de sol', emoji: '😎', blurb: 'Demasiado cool para esta piscina.' },
  { min: 1, variant: 'clasico', name: 'Patito clásico', emoji: '🦆', blurb: 'El de goma de toda la vida. Nunca falla.' },
];

export const levelForAmount = (amount: number): DuckLevel =>
  DUCK_LEVELS.find((level) => amount >= level.min) ?? DUCK_LEVELS[DUCK_LEVELS.length - 1];

export const levelForVariant = (variant: DuckVariant): DuckLevel =>
  DUCK_LEVELS.find((level) => level.variant === variant) ?? DUCK_LEVELS[DUCK_LEVELS.length - 1];

export interface Milestone {
  target: number;
  name: string;
  emoji: string;
}

/** Hitos de recaudación (de mentira, como todo aquí). */
export const MILESTONES: Milestone[] = [
  { target: 10, name: 'Primer chapuzón', emoji: '💦' },
  { target: 25, name: 'Piscina animada', emoji: '🏊' },
  { target: 50, name: 'Fiesta de patos', emoji: '🎉' },
  { target: 100, name: 'Invasión plumífera', emoji: '🦆' },
  { target: 250, name: 'Leyenda del estanque', emoji: '🏆' },
  { target: 500, name: 'Imperio pato', emoji: '👑' },
  { target: 1000, name: 'Dominación mundial (acuática)', emoji: '🌍' },
];

export const nextMilestone = (total: number): Milestone | null =>
  MILESTONES.find((m) => total < m.target) ?? null;

export const formatEuros = (amount: number): string =>
  `${amount.toLocaleString('es-ES')} €`;

export const timeAgo = (timestamp: number, now: number = Date.now()): string => {
  const seconds = Math.max(0, Math.floor((now - timestamp) / 1000));
  if (seconds < 45) return 'ahora mismo';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `hace ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `hace ${hours} h`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'ayer' : `hace ${days} días`;
};
