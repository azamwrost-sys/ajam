import React from 'react';
import mascot3D from '../assets/portfolio/qatar-mascot-3d.png';
import { MatchBall } from './MatchBall';
import { ConfettiBurst } from './ConfettiBurst';

interface QatarMascotProps {
  variant: 'hero' | 'roaming' | 'intro';
  message?: string;
  onGoalScore?: () => void;
  className?: string;
  autoBubble?: boolean;
}

const CHEER_LINES = [
  'GOL! Semangat berkarya!',
  'Ahlan wa sahlan!',
  'Gas terus ke target!',
  'Mantap! Tendangan cantik!',
  'Qatar 2022 vibes!',
];

export const QatarMascot: React.FC<QatarMascotProps> = ({
  variant,
  message,
  onGoalScore,
  className = '',
  autoBubble = false,
}) => {
  const [isCheering, setIsCheering] = React.useState(false);
  const [kickKey, setKickKey] = React.useState(0);
  const [confettiKey, setConfettiKey] = React.useState(0);
  const [speech, setSpeech] = React.useState<string | null>(autoBubble && message ? message : null);

  React.useEffect(() => {
    if (!autoBubble || !message) return;
    setSpeech(message);
    const timer = window.setTimeout(() => setSpeech(null), 4600);
    return () => window.clearTimeout(timer);
  }, [autoBubble, message]);

  const handleInteract = () => {
    const nextLine = CHEER_LINES[Math.floor(Math.random() * CHEER_LINES.length)];
    setIsCheering(true);
    setKickKey((k) => k + 1);
    setConfettiKey((c) => c + 1);
    setSpeech(nextLine);
    onGoalScore?.();

    window.setTimeout(() => setIsCheering(false), 920);
    window.setTimeout(() => setSpeech(null), 3200);
  };

  const sizeClass =
    variant === 'intro'
      ? 'w-44 sm:w-56 md:w-64'
      : variant === 'hero'
        ? 'w-32 sm:w-44 md:w-48'
        : 'w-20 sm:w-24';

  const floatClass =
    variant === 'roaming' ? 'animate-mascot-patrol' : 'animate-mascot-float';

  const orbitBallSize = variant === 'intro' ? 38 : variant === 'hero' ? 34 : 22;

  return (
    <div className={`relative select-none ${className}`}>
      {/* Speech bubble */}
      {speech && (
        <div
          key={speech}
          className={`animate-bubble-pop pointer-events-none absolute z-30 w-max max-w-[190px] rounded-xl border border-[#E0B454]/45 bg-[#220A16]/95 px-3 py-1.5 text-center text-[11px] font-medium leading-snug text-[#FAF6F0] shadow-xl backdrop-blur-md sm:max-w-[215px] sm:text-xs ${
            variant === 'roaming'
              ? 'bottom-[calc(100%+10px)] right-0'
              : 'bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2'
          }`}
          role="status"
          aria-live="polite"
        >
          <span>{speech}</span>
          <span
            aria-hidden="true"
            className={`absolute -bottom-1.5 h-2.5 w-2.5 rotate-45 border-b border-r border-[#E0B454]/45 bg-[#220A16] ${
              variant === 'roaming' ? 'right-7' : 'left-1/2 -translate-x-1/2'
            }`}
          />
        </div>
      )}

      {/* Confetti burst centered on mascot */}
      <ConfettiBurst trigger={confettiKey} />

      {/* Flying kicked match ball arc */}
      {kickKey > 0 && (
        <div
          key={kickKey}
          className="animate-ball-kick-arc pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
          aria-hidden="true"
        >
          <MatchBall size={variant === 'roaming' ? 28 : 36} spinning={false} />
        </div>
      )}

      {/* Interactive mascot button */}
      <button
        type="button"
        onClick={handleInteract}
        aria-label="Klik maskot Qatar 2022 untuk tendang bola dan selebrasi"
        title="Klik untuk tendang bola!"
        className={`group relative block cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E0B454] ${
          isCheering ? 'animate-mascot-cheer' : floatClass
        }`}
      >
        {/* Soft golden glow behind the 3D broadcast mascot */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-[14%] rounded-full bg-radial from-[#E0B454]/30 via-[#8A1538]/18 to-transparent blur-xl transition-opacity duration-300 group-hover:opacity-100"
        />

        <img
          src={mascot3D}
          alt="Maskot 3D edisi Qatar 2022"
          referrerPolicy="no-referrer"
          draggable={false}
          className={`relative z-10 h-auto ${sizeClass} object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-[1.04]`}
        />

        {/* Orbiting / hovering mini match ball */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute z-20 ${
            variant === 'roaming' ? '-left-2 bottom-1' : '-left-3 bottom-3 sm:-left-4 sm:bottom-4'
          }`}
        >
          <MatchBall size={orbitBallSize} spinning />
        </span>
      </button>
    </div>
  );
};
