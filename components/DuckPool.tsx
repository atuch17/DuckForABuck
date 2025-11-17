import React from 'react';
import type { DuckData } from '../types';
import { DuckIcon } from './DuckIcon';

interface DuckPoolProps {
  ducks: DuckData[];
}

// Keyframes are defined here, but the full animation property will be set inline on each duck
// to allow for varied durations and delays.
const PoolAnimations: React.FC = () => (
    <style>{`
        @keyframes pop-in {
            0% { transform: scale(0) rotate(-180deg); opacity: 0; }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }

        @keyframes drift {
            0% { transform: translate(0px, 0px) rotate(-2deg); }
            25% { transform: translate(4px, -6px) rotate(3deg); }
            50% { transform: translate(-5px, 5px) rotate(-1deg); }
            75% { transform: translate(6px, 3px) rotate(2deg); }
            100% { transform: translate(0px, 0px) rotate(-2deg); }
        }
    `}</style>
);


export const DuckPool: React.FC<DuckPoolProps> = ({ ducks }) => {
  return (
    <>
      <PoolAnimations />
      <div className="relative w-full max-w-lg aspect-square flex items-center justify-center">
        {/* Pool Structure */}
        <div className="absolute w-full h-full rounded-full bg-cyan-600 shadow-2xl"></div>
        <div className="absolute w-[95%] h-[95%] rounded-full bg-white shadow-inner"></div>
        <div className="absolute w-[90%] h-[90%] rounded-full bg-cyan-500 shadow-lg"></div>

        {/* Water */}
        <div className="relative w-[85%] h-[85%] rounded-full bg-cyan-400 overflow-hidden shadow-inner">
            {/* Ducks container */}
            <div className="absolute inset-0">
                {ducks.map((duck) => (
                <div
                    key={duck.id}
                    className="absolute group"
                    style={{
                        left: `${duck.x}%`,
                        top: `${duck.y}%`,
                        width: '10%',
                        height: '10%',
                        transform: `translate(-50%, -50%)`,
                        zIndex: 1,
                    }}
                >
                    <div style={{
                      transform: `rotate(${duck.rotation}deg) scale(${duck.scale})`,
                      animation: `pop-in 0.5s cubic-bezier(0.68, -0.55, 0.27, 1.55) ${duck.animationDelay} forwards, drift ${duck.animationDuration} ease-in-out ${parseFloat(duck.animationDelay.replace('s','')) + 0.5}s infinite`,
                      willChange: 'transform, opacity'
                    }}>
                      <DuckIcon />
                    </div>
                    {duck.donorName && duck.donorName !== 'Anónimo' && (
                        <div className="absolute bottom-full mb-2 w-max px-3 py-1.5 bg-gray-800/80 text-white text-xs font-semibold rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -translate-x-1/2 left-1/2 z-30">
                            {duck.donorName}
                        </div>
                    )}
                </div>
                ))}
            </div>
        </div>
      </div>
    </>
  );
};