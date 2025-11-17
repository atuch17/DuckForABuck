import React from 'react';

interface DonationButtonProps {
  onClick: () => void;
  isLoading: boolean;
}

export const DonationButton: React.FC<DonationButtonProps> = ({ onClick, isLoading }) => {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className="relative w-full max-w-xs px-8 py-4 text-2xl font-bold text-cyan-800 bg-white rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-wait"
      style={{
        boxShadow: '0 0 0 8px #67e8f9, 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
      }}
    >
      <span className="relative z-10">
        {isLoading ? 'Donando...' : 'Añadir un Pato'}
      </span>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
            <svg className="animate-spin h-6 w-6 text-cyan-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        </div>
      )}
    </button>
  );
};