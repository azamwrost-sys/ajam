import React from 'react';

interface ConfettiPiece {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  color: string;
  w: number;
  h: number;
}

const COLORS = ['#E0B454', '#F0D28B', '#8A1538', '#FAF6F0', '#56042C', '#D4A138'];

interface ConfettiBurstProps {
  trigger: number;
  className?: string;
}

export const ConfettiBurst: React.FC<ConfettiBurstProps> = ({ trigger, className = '' }) => {
  const [pieces, setPieces] = React.useState<ConfettiPiece[]>([]);

  React.useEffect(() => {
    if (trigger === 0) return;
    const generated: ConfettiPiece[] = Array.from({ length: 24 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 24 + (Math.random() - 0.5) * 0.35;
      const dist = 70 + Math.random() * 110;
      const tx = `${Math.cos(angle) * dist}px`;
      const ty = `${Math.sin(angle) * dist - 45}px`;
      const rot = `${Math.round((Math.random() - 0.5) * 720)}deg`;
      return {
        id: trigger * 100 + i,
        tx,
        ty,
        rot,
        color: COLORS[i % COLORS.length],
        w: 6 + (i % 4) * 2,
        h: 4 + (i % 3) * 2,
      };
    });
    setPieces(generated);
    const timer = window.setTimeout(() => setPieces([]), 1150);
    return () => window.clearTimeout(timer);
  }, [trigger]);

  if (pieces.length === 0) return null;

  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 ${className}`}
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece absolute rounded-[2px]"
          style={
            {
              width: `${p.w}px`,
              height: `${p.h}px`,
              backgroundColor: p.color,
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': p.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
