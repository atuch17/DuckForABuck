import React, { useId } from 'react';
import type { DuckVariant } from '../types';

interface Palette {
  body: string;
  bodyDark: string;
  wing: string;
  beak: string;
}

const PALETTES: Record<DuckVariant, Palette> = {
  clasico: { body: '#ffd93b', bodyDark: '#f5b921', wing: '#f7c948', beak: '#ff8a1e' },
  gafas: { body: '#ffd93b', bodyDark: '#f5b921', wing: '#f7c948', beak: '#ff8a1e' },
  fiestero: { body: '#ffcf3f', bodyDark: '#f0a51f', wing: '#ffb703', beak: '#fb7185' },
  capitan: { body: '#ffe45e', bodyDark: '#eab308', wing: '#facc15', beak: '#f97316' },
  dorado: { body: '#fbbf24', bodyDark: '#d97706', wing: '#f59e0b', beak: '#b45309' },
  real: { body: '#ffdf6b', bodyDark: '#e8a90c', wing: '#fbbf24', beak: '#ea580c' },
  cisne: { body: '#ffffff', bodyDark: '#dbe7f3', wing: '#eef4fb', beak: '#ff8a1e' },
};

const Accessory: React.FC<{ variant: DuckVariant }> = ({ variant }) => {
  switch (variant) {
    case 'gafas':
      return (
        <g aria-hidden="true">
          <rect x="66" y="24" width="17" height="11" rx="5" fill="#164e63" />
          <rect x="86" y="24" width="17" height="11" rx="5" fill="#164e63" />
          <rect x="81" y="27" width="7" height="3" fill="#164e63" />
          <path d="M66 27 L54 22" stroke="#164e63" strokeWidth="3" strokeLinecap="round" />
          <path d="M70 27 l5 5 M90 27 l5 5" stroke="#a5f3fc" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
        </g>
      );
    case 'fiestero':
      return (
        <g aria-hidden="true">
          <path d="M84 2 L98 26 L70 26 Z" fill="#ec4899" />
          <path d="M77 15 L91 15 L95 22 L73 22 Z" fill="#38bdf8" opacity="0.85" />
          <circle cx="84" cy="3" r="5" fill="#facc15" />
        </g>
      );
    case 'capitan':
      return (
        <g aria-hidden="true">
          <path d="M62 24 a22 16 0 0 1 44 0 Z" fill="#ffffff" />
          <rect x="60" y="22" width="48" height="7" rx="3.5" fill="#0e4d7a" />
          <circle cx="84" cy="15" r="4" fill="#facc15" />
          <path d="M84 12 v6 M81.5 14 h5" stroke="#0e4d7a" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case 'dorado':
      return (
        <g aria-hidden="true" fill="#fff7cc">
          <path d="M30 18 l2.2 5.4 5.4 2.2 -5.4 2.2 L30 33.2 l-2.2 -5.4 -5.4 -2.2 5.4 -2.2 Z" />
          <path d="M104 52 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" />
          <circle cx="52" cy="10" r="2.4" />
        </g>
      );
    case 'real':
      return (
        <g aria-hidden="true">
          <path d="M66 24 L70 8 L79 19 L85 4 L92 19 L100 9 L102 24 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="85" cy="18" r="3" fill="#ef4444" />
          <circle cx="73" cy="19" r="2.2" fill="#38bdf8" />
          <circle cx="96" cy="19" r="2.2" fill="#a78bfa" />
        </g>
      );
    case 'cisne':
      return (
        <g aria-hidden="true">
          <path d="M58 58 C48 38 58 20 76 16" fill="none" stroke="#ffffff" strokeWidth="15" strokeLinecap="round" />
          <path d="M58 58 C48 38 58 20 76 16" fill="none" stroke="#dbe7f3" strokeWidth="15" strokeLinecap="round" opacity="0.35" strokeDasharray="2 7" />
          <circle cx="80" cy="15" r="11" fill="#ffffff" />
          <path d="M89 12 C99 10 105 15 98 19 C93 21 88 17 89 12 Z" fill="#ff8a1e" />
          <circle cx="83" cy="13" r="2.2" fill="#1e293b" />
          <path d="M28 14 l1.8 4.4 4.4 1.8 -4.4 1.8 L28 26.4 l-1.8 -4.4 -4.4 -1.8 4.4 -1.8 Z" fill="#bae6fd" />
        </g>
      );
    default:
      return null;
  }
};

export const DuckIcon: React.FC<{ variant?: DuckVariant }> = ({ variant = 'clasico' }) => {
  const palette = PALETTES[variant];
  const gradientId = useId().replace(/[^a-zA-Z0-9]/g, '');
  const isSwan = variant === 'cisne';

  return (
    <svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={palette.body} />
          <stop offset="100%" stopColor={palette.bodyDark} />
        </linearGradient>
      </defs>
      <g style={{ filter: 'drop-shadow(2px 5px 3px rgb(8 74 110 / 0.28))' }}>
        {/* Cola */}
        <path d="M22 52 C10 44 8 32 14 24 C22 32 30 36 38 38 C30 44 26 48 22 52 Z" fill={palette.bodyDark} />
        {/* Cuerpo */}
        <path
          d="M18 62 C18 46 36 36 58 38 C82 40 98 52 96 66 C94 82 76 90 55 89 C34 88 18 78 18 62 Z"
          fill={`url(#${gradientId})`}
        />
        {/* Ala */}
        <path
          d="M38 58 C48 48 66 48 76 58 C68 72 48 74 38 66 Z"
          fill={palette.wing}
          opacity="0.9"
        />
        <path d="M44 60 C52 54 64 54 70 59" fill="none" stroke={palette.bodyDark} strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        {!isSwan && (
          <>
            {/* Cabeza */}
            <circle cx="84" cy="34" r="21" fill={`url(#${gradientId})`} />
            {/* Pico */}
            <path d="M100 30 C112 27 118 33 111 39 C105 44 97 40 98 34 Z" fill={palette.beak} />
            <path d="M99 36 C104 38 108 38 112 36" fill="none" stroke="#c2410c" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
            {/* Ojo y moflete (las gafas los tapan) */}
            {variant !== 'gafas' && (
              <>
                <circle cx="90" cy="30" r="3.2" fill="#1e293b" />
                <circle cx="91.2" cy="28.8" r="1.1" fill="#ffffff" />
              </>
            )}
            <circle cx="80" cy="41" r="4.5" fill="#fb923c" opacity="0.45" />
          </>
        )}
        <Accessory variant={variant} />
      </g>
    </svg>
  );
};
