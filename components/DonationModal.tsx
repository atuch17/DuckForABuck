import React, { useEffect } from 'react';
import { DUCK_LEVELS, formatEuros, levelForAmount } from '../levels';
import { DuckIcon } from './DuckIcon';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (amount: number) => void;
  name: string;
  setName: (name: string) => void;
  amount: number;
  setAmount: (amount: number) => void;
}

const PRESETS = [1, 3, 5, 10, 20, 50, 100];
const MAX_AMOUNT = 500;
const ALIASES = ['Capitán Cuac','La vecina del 3º','Pato Mareado','Sir Chapuzón','La Reina del Estanque','Pato Ninja','El primo de Cuenca','Doña Plumas','Pato Turbo','El Socorrista','Pato Misterioso','La Leyenda de la Piscina'];

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  name,
  setName,
  amount,
  setAmount,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const level = levelForAmount(amount);
  const nextLevel = [...DUCK_LEVELS].reverse().find((candidate) => candidate.min > amount);

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(event.target.value, 10);
    if (Number.isNaN(value)) {
      setAmount(1);
      return;
    }
    setAmount(Math.min(MAX_AMOUNT, Math.max(1, value)));
  };

  const handleConfirm = (event: React.FormEvent) => {
    event.preventDefault();
    onConfirm(amount);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="donation-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>
        <form onSubmit={handleConfirm}>
          <h2 id="donation-modal-title">¡A la piscina! 🦆</h2>
          <p className="modal-demo-note">
            🎭 Esto es una <strong>demo</strong>: no se cobra nada, no hay pagos reales ni se
            piden datos de tarjeta. Solo patos.
          </p>

          <div className="duck-preview" aria-live="polite">
            <div className="duck-preview-icon">
              <DuckIcon variant={level.variant} />
            </div>
            <div>
              <p className="duck-preview-name">
                {level.emoji} {level.name}
              </p>
              <p className="duck-preview-blurb">{level.blurb}</p>
              {nextLevel && (
                <p className="duck-preview-next">
                  Con {formatEuros(nextLevel.min)} sería un {nextLevel.name.toLowerCase()}{' '}
                  {nextLevel.emoji}
                </p>
              )}
            </div>
          </div>

          <label className="field">
            <span>Tu nombre (o tu alias de pato)</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Pato Anónimo"
              maxLength={30}
              autoFocus
            />
            <button
              type="button"
              className="alias-dice"
              onClick={() => setName(ALIASES[Math.floor(Math.random() * ALIASES.length)])}
            >
              🎲 Dame un alias de pato
            </button>
          </label>

          <fieldset className="field preset-field">
            <legend>Importe de mentira</legend>
            <div className="preset-grid">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={`preset${amount === preset ? ' preset--active' : ''}`}
                  onClick={() => setAmount(preset)}
                  aria-pressed={amount === preset}
                >
                  {formatEuros(preset)}
                  <small>{levelForAmount(preset).emoji}</small>
                </button>
              ))}
              <label className="preset preset--custom">
                <span className="sr-only">Importe personalizado en euros</span>
                <input
                  type="number"
                  value={amount}
                  onChange={handleAmountChange}
                  min={1}
                  max={MAX_AMOUNT}
                  inputMode="numeric"
                  aria-label="Importe personalizado en euros"
                />
                <span aria-hidden="true">€</span>
              </label>
            </div>
          </fieldset>

          <div className="modal-actions">
            <button type="button" className="button button--ghost" onClick={onClose}>
              Mejor no
            </button>
            <button type="submit" className="button button--primary">
              Lanzar mi {level.name.toLowerCase()} · {formatEuros(amount)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
