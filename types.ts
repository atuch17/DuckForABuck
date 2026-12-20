export type DuckVariant =
  | 'clasico'
  | 'gafas'
  | 'fiestero'
  | 'capitan'
  | 'dorado'
  | 'real'
  | 'cisne';

export interface DuckData {
  id: number;
  /** Posición dentro de la piscina, en % (0-100) */
  x: number;
  y: number;
  rotation: number;
  scale: number;
  animationDelay: string;
  animationDuration: string;
  donorName: string;
  amount: number;
  variant: DuckVariant;
  /** Timestamp de la donación que creó este pato */
  createdAt: number;
}

export interface Donation {
  id: number;
  name: string;
  amount: number;
  variant: DuckVariant;
  levelName: string;
  at: number;
}

export interface DonorSummary {
  name: string;
  total: number;
  ducks: number;
  bestVariant: DuckVariant;
}
