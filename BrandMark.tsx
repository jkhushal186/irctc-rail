import React, { useId } from 'react';

interface BrandMarkProps {
  compact?: boolean;
  subtitleLines?: 1 | 2;
  darkSurface?: boolean;
}

export const TrainEmblemSvg: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const hullId = `vbLogoHull-${uid}`;
  const glassId = `vbLogoGlass-${uid}`;
  const saffronId = `vbLogoSaffron-${uid}`;
  const glowId = `vbLogoGlow-${uid}`;

  return (
    <span className="train-logo-anim" aria-hidden="true">
      <svg viewBox="0 0 56 40" className="train-logo-svg">
        <defs>
          <linearGradient id={hullId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#e8f3fc" />
            <stop offset="100%" stopColor="#a7c7e2" />
          </linearGradient>
          <linearGradient id={glassId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#48b8f5" />
            <stop offset="48%" stopColor="#123d68" />
            <stop offset="100%" stopColor="#071d33" />
          </linearGradient>
          <linearGradient id={saffronId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff9b42" />
            <stop offset="100%" stopColor="#e85f0e" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fffde6" stopOpacity="1" />
            <stop offset="55%" stopColor="#ffd46b" stopOpacity="0.68" />
            <stop offset="100%" stopColor="#ffd46b" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* High-speed Vande Bharat slipstream trails */}
        <g className="train-speed-lines">
          <line x1="1" y1="12.5" x2="8" y2="12.5" stroke="#ff9138" strokeWidth="2" strokeLinecap="round" />
          <line x1="0" y1="18" x2="6.5" y2="18" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="2" y1="23.5" x2="8" y2="23.5" stroke="#28cf7a" strokeWidth="2" strokeLinecap="round" />
        </g>

        <g className="train-body-float">
          {/* Sleek roof pantograph */}
          <path
            d="M15 7.5 L19.5 3.5 L27 3.5 L23.5 7.2"
            fill="none"
            stroke="#ffd47f"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="16.5" y1="3.5" x2="30" y2="3.5" stroke="#ffe7b5" strokeWidth="1.5" strokeLinecap="round" />

          {/* Streamlined Vande Bharat Express bullet-nose shell */}
          <path
            d="M9.5 10 C15 6.8, 30 6.5, 39 11.5 L51 23.2 C53.2 26.2, 51.5 30.8, 45.8 31.4 H10.5 C7.5 31.4, 6.5 28.5, 7.2 24.5 Z"
            fill={`url(#${hullId})`}
            stroke="#0f3557"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />

          {/* Signature continuous black-and-cobalt Vande Bharat cockpit & coach window mask */}
          <path
            d="M10.2 13.8 L22 11.5 C30 10, 36.5 11, 41.5 15 L45.5 19.6 C37 21.4, 24 21.6, 9.2 20.2 Z"
            fill={`url(#${glassId})`}
            stroke="#0c2c4a"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          {/* Cockpit glass highlights */}
          <path d="M24 12.2 L32.5 12.5 L29 19 L21.5 19 Z" fill="rgba(255,255,255,0.42)" />
          <path d="M12 14.5 L17.5 13.6 L16.2 18.8 L11 19 Z" fill="rgba(130,214,255,0.34)" />

          {/* Authentic Vande Bharat Saffron & Blue aerodynamic livery stripes */}
          <path
            d="M8 22.6 C20 24, 34 24.2, 48.8 23.2 L50.5 26.2 C35 27.6, 20 27.4, 7.6 25.8 Z"
            fill={`url(#${saffronId})`}
          />
          <path
            d="M7.8 26.2 C20 27.8, 35 27.8, 49.8 26.6 L48.2 29 C34 30.2, 19.5 30, 8.2 28.4 Z"
            fill="#19528c"
          />

          {/* Lower nose coupler grille */}
          <path d="M31 29.2 L45.5 28.8 L44.2 31.2 L32 31.4 Z" fill="#0d2942" />

          {/* Twin angled Vande Bharat LED DRL headlights */}
          <circle cx="29.5" cy="27.2" r="4.2" fill={`url(#${glowId})`} className="train-headlight-pulse" />
          <circle cx="44.2" cy="26.5" r="4.2" fill={`url(#${glowId})`} className="train-headlight-pulse" />
          <path d="M27 27.6 L32 26.8" stroke="#fffde0" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M41.8 27 L46.4 25.9" stroke="#fffde0" strokeWidth="2.1" strokeLinecap="round" />
        </g>

        {/* Moving steel rail underneath */}
        <line x1="7" y1="35.8" x2="52" y2="35.8" stroke="#8dc2e8" strokeWidth="1.8" strokeLinecap="round" />
        <g className="train-track-ties">
          <line x1="10" y1="35.8" x2="16" y2="35.8" stroke="#ff943d" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="35.8" x2="31" y2="35.8" stroke="#ff943d" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="40" y1="35.8" x2="46" y2="35.8" stroke="#ff943d" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </svg>
    </span>
  );
};

export const BrandMark: React.FC<BrandMarkProps> = ({
  compact = false,
  subtitleLines = 1,
  darkSurface = false,
}) => {
  return (
    <div
      className={`brand ${compact ? 'brand-compact' : ''} ${darkSurface ? 'brand-dark' : ''}`}
    >
      <div className="mark">
        <span className="i">I</span>
        <span className="r rail-emblem" aria-label="Vande Bharat R">
          <TrainEmblemSvg />
        </span>
        <span className="ctc">CTC</span>
      </div>
      <span className="brand-divider" aria-hidden="true" />
      <div className="brand-subtitle-wrap">
        <small style={darkSurface ? { color: '#e3edf4' } : undefined}>
          {subtitleLines === 2 ? (
            <>
              INDIAN RAILWAY CATERING
              <br />
              AND TOURISM CORPORATION
            </>
          ) : (
            'INDIAN RAILWAY CATERING AND TOURISM CORPORATION'
          )}
        </small>
      </div>
    </div>
  );
};
