import React from 'react';
import { ChevronDown } from 'lucide-react';
import { ASSETS } from '../data/portfolioData';
import { QatarMascot } from './QatarMascot';
import { StadiumFloodlights } from './StadiumEffects';

const TYPED_PHRASE = 'Web Santri Berkarya';

interface IntroQatarProps {
  onGoalScore?: () => void;
}

export const IntroQatar: React.FC<IntroQatarProps> = ({ onGoalScore }) => {
  const wrapperRef = React.useRef<HTMLElement | null>(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = wrapperRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
      const raw = -rect.top / scrollable;
      const clamped = Math.min(Math.max(raw, 0), 1);
      setProgress(clamped);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Scroll-driven typing without auto-scroll: starts after initial mascot view
  const typeStart = 0.08;
  const typeEnd = 0.66;
  const typeRatio = Math.min(Math.max((progress - typeStart) / (typeEnd - typeStart), 0), 1);
  const typedCount = Math.round(typeRatio * TYPED_PHRASE.length);
  const typedText = TYPED_PHRASE.slice(0, typedCount);

  const showSubtitle = progress >= 0.72;
  const showCaret = progress >= 0.03;

  return (
    <section
      id="intro"
      ref={wrapperRef}
      aria-label="Intro pembukaan edisi Qatar Cup 2022"
      className="relative min-h-[215vh] bg-[#14060D]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
        {/* Stadium background with deep Al Annabi scrim */}
        <img
          src={ASSETS.stadiumHero}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14060D]/80 via-[#56042C]/55 to-[#14060D]"
        />
        <div
          aria-hidden="true"
          className="qatar-lattice pointer-events-none absolute inset-0 opacity-60"
        />
        <StadiumFloodlights />

        {/* Subtle top bar inside intro */}
        <div className="animate-intro-title absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-6">
          <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.14em] text-[#F0D28B]/90 uppercase sm:text-xs">
            <span>Qatar Cup 2022</span>
            <span aria-hidden="true" className="text-[#E0B454]/60">
              ·
            </span>
            <span className="text-[#FAF6F0]/80">Kick-Off</span>
          </div>

          <a
            href="#beranda"
            className="text-xs font-medium text-[#D6C3B3] transition-colors hover:text-[#E0B454] focus-visible:outline-2 focus-visible:outline-[#E0B454]"
          >
            Lewati intro
          </a>
        </div>

        {/* Center stage: rings + 3D mascot + locked-center typewriter */}
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center text-center">
          <div className="relative flex items-center justify-center">
            {/* Expanding golden broadcast rings */}
            <span
              aria-hidden="true"
              className="animate-intro-ring pointer-events-none absolute h-52 w-52 rounded-full border border-[#E0B454]/45 sm:h-64 sm:w-64"
            />
            <span
              aria-hidden="true"
              className="animate-intro-ring pointer-events-none absolute h-52 w-52 rounded-full border border-[#8A1538]/65 sm:h-64 sm:w-64"
              style={{ animationDelay: '1.1s' }}
            />
            <div className="animate-intro-mascot">
              <QatarMascot
                variant="intro"
                onGoalScore={onGoalScore}
                autoBubble
                message="Selamat datang! Scroll pelan ya..."
              />
            </div>
          </div>

          {/* Single clean divider line */}
          <div
            aria-hidden="true"
            className="animate-intro-bar mt-6 h-[1px] w-44 origin-center bg-gradient-to-r from-transparent via-[#E0B454] to-transparent sm:mt-8 sm:w-64"
          />

          {/* Scroll-driven typewriter locked dead-center with invisible full-phrase spacer */}
          <div className="mt-6 flex w-full flex-col items-center sm:mt-7">
            <h1
              aria-label={TYPED_PHRASE}
              className="font-display relative inline-flex items-baseline justify-center whitespace-nowrap text-[clamp(1.65rem,5.4vw,3.75rem)] font-bold leading-none tracking-[-0.02em] text-[#FAF6F0]"
            >
              <span aria-hidden="true" className="invisible select-none">
                {TYPED_PHRASE}
              </span>
              <span aria-hidden="true" className="absolute left-0 top-0 flex items-baseline">
                <span className="bg-gradient-to-r from-[#FAF6F0] via-[#F0D28B] to-[#E0B454] bg-clip-text text-transparent">
                  {typedText}
                </span>
                {showCaret && (
                  <span
                    className={`ml-[2px] inline-block h-[0.86em] w-[3px] translate-y-[0.04em] bg-[#E0B454] ${
                      typeRatio >= 1 ? 'animate-caret-blink' : ''
                    }`}
                  />
                )}
              </span>
            </h1>

            {/* Subtitle revealed after typing finishes */}
            <div
              className={`mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs text-[#D6C3B3] transition-all duration-500 sm:mt-5 sm:text-sm ${
                showSubtitle ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              }`}
            >
              <img
                src={ASSETS.hsiLogo}
                alt="Logo HSI Boarding School"
                referrerPolicy="no-referrer"
                className="h-5 w-5 rounded object-contain bg-white/95 p-0.5"
              />
              <span>Muhammad Khairul Azam</span>
              <span aria-hidden="true" className="text-[#E0B454]/60">
                ·
              </span>
              <span>HSI Boarding School</span>
            </div>
          </div>
        </div>

        {/* Manual scroll cue & subtle progress bar (never auto-scrolls) */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-3 pb-7 sm:pb-9">
          <div className="flex flex-col items-center gap-1.5 text-[11px] font-medium tracking-wide text-[#D6C3B3]/90 sm:text-xs">
            <span>
              {progress < 0.08
                ? 'Scroll ke bawah untuk mulai'
                : progress < 0.72
                  ? 'Terus scroll...'
                  : 'Lanjut ke halaman utama'}
            </span>
            <ChevronDown className="animate-scroll-nudge h-4 w-4 text-[#E0B454]" aria-hidden="true" />
          </div>

          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[#FAF6F0]/15 sm:w-52">
            <div
              className="h-full origin-left bg-gradient-to-r from-[#8A1538] via-[#E0B454] to-[#F0D28B] transition-[transform] duration-150 ease-out"
              style={{ transform: `scaleX(${Math.max(progress, 0.02)})` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
