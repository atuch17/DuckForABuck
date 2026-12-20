import React from 'react';

interface DonationButtonProps {
  onClick: () => void;
  isLoading: boolean;
}

export const DonationButton: React.FC<DonationButtonProps> = ({ onClick, isLoading }) => (
  <button type="button" className="donate-button" onClick={onClick} disabled={isLoading}>
    {isLoading ? (
      <>
        <span className="spinner" aria-hidden="true" /> Lanzando tu pato…
      </>
    ) : (
      <>🦆 Añadir un pato</>
    )}
  </button>
);
