import React from 'react';

const DUST_PARTICLES = [
  { left: '8%', bottom: '12%', size: 3, dx: '18px', dur: '8.5s', delay: '0s' },
  { left: '19%', bottom: '28%', size: 4, dx: '-14px', dur: '10.2s', delay: '1.4s' },
  { left: '34%', bottom: '10%', size: 2.5, dx: '22px', dur: '9.4s', delay: '2.8s' },
  { left: '49%', bottom: '22%', size: 3.5, dx: '-18px', dur: '11s', delay: '0.6s' },
  { left: '64%', bottom: '16%', size: 3, dx: '16px', dur: '8.9s', delay: '3.2s' },
  { left: '78%', bottom: '26%', size: 4, dx: '-20px', dur: '10.6s', delay: '1.9s' },
  { left: '91%', bottom: '14%', size: 2.5, dx: '-12px', dur: '9.8s', delay: '4.1s' },
];

export const StadiumFloodlights: React.FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Left sweeping golden beam */}
    <div
      className="animate-floodlight-left absolute -left-24 -top-24 h-[130%] w-80 origin-top bg-gradient-to-b from-[#F0D28B]/25 via-[#E0B454]/8 to-transparent blur-2xl"
    />
    {/* Right sweeping maroon-gold beam */}
    <div
      className="animate-floodlight-right absolute -right-20 -top-28 h-[135%] w-96 origin-top bg-gradient-to-b from-[#E0B454]/22 via-[#8A1538]/16 to-transparent blur-2xl"
    />
    {/* Floating warm dust motes */}
    {DUST_PARTICLES.map((p, idx) => (
      <span
        key={idx}
        className="dust-mote absolute rounded-full bg-[#F0D28B]"
        style={
          {
            left: p.left,
            bottom: p.bottom,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--dx': p.dx,
            '--dur': p.dur,
            '--delay': p.delay,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);

const MARQUEE_ITEMS = [
  'HSI Boarding School',
  'Artikel & E-book',
  'Desain Poster',
  'Vlog Bahasa Inggris',
  'Fase ARC D.',
  'Qatar 2022 Edition',
  'Muhammad Khairul Azam',
];

export const MarqueeRibbon: React.FC = () => {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-[#E0B454]/20 bg-[#220A16]/85 py-3.5"
      aria-label="Ringkasan tema dan karya"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-xs font-medium tracking-wide text-[#F0D28B]/90">
        {repeated.map((label, idx) => (
          <React.Fragment key={`${label}-${idx}`}>
            <span>{label}</span>
            <span aria-hidden="true" className="text-[#8A1538]">
              ◆
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};
