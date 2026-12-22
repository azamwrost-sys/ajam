import React from 'react';

interface MatchBallProps {
  className?: string;
  size?: number;
  spinning?: boolean;
}

/**
 * Geometric pearl-white, maroon, and gold football inspired by Qatar 2022 match balls.
 */
export const MatchBall: React.FC<MatchBallProps> = ({
  className = '',
  size = 44,
  spinning = true,
}) => {
  const id = React.useId().replace(/:/g, '');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={`${spinning ? 'animate-ball-spin' : ''} ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`ballGrad-${id}`} cx="34%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F4ECE1" />
          <stop offset="88%" stopColor="#CFC0AE" />
          <stop offset="100%" stopColor="#9B8976" />
        </radialGradient>
        <clipPath id={`ballClip-${id}`}>
          <circle cx="50" cy="50" r="46" />
        </clipPath>
      </defs>

      <circle cx="50" cy="50" r="46" fill={`url(#ballGrad-${id})`} stroke="#E0B454" strokeWidth="1.5" />

      <g clipPath={`url(#ballClip-${id})`}>
        {/* Flowing Al Annabi maroon ribbons */}
        <path
          d="M-6 28 C22 14, 44 48, 72 34 C88 26, 98 18, 108 24 L108 40 C92 34, 80 46, 62 52 C34 62, 18 32, -6 46 Z"
          fill="#8A1538"
        />
        <path
          d="M-4 68 C22 82, 46 56, 78 72 C92 78, 102 72, 108 66 L108 82 C92 88, 78 88, 60 80 C34 68, 18 90, -4 80 Z"
          fill="#56042C"
        />
        {/* Brushed gold accent streaks */}
        <path
          d="M12 -2 C24 22, 36 30, 56 26 C72 22, 82 10, 92 -2 L82 -4 C72 8, 60 18, 46 18 C32 18, 22 8, 18 -4 Z"
          fill="#E0B454"
        />
        <path
          d="M-4 50 C18 46, 38 66, 64 58 C82 52, 92 44, 106 48"
          fill="none"
          stroke="#E0B454"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M20 98 C34 80, 50 72, 72 86 C82 92, 90 96, 96 102"
          fill="none"
          stroke="#E0B454"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Subtle geometric panel seams */}
        <path
          d="M50 4 L38 30 L64 40 L84 22 M38 30 L14 48 L28 76 L60 72 L64 40 M60 72 L86 68 M28 76 L46 96"
          fill="none"
          stroke="#14060D"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
      </g>

      {/* Specular highlight */}
      <ellipse cx="35" cy="27" rx="16" ry="9" transform="rotate(-24 35 27)" fill="#FFFFFF" fillOpacity="0.45" />
      <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(20,6,13,0.35)" strokeWidth="2" />
    </svg>
  );
};
