import React from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  BookOpen,
  ExternalLink,
  Eye,
  EyeOff,
  FolderOpen,
  Mail,
  Menu,
  MessageCircle,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT_GROUPS,
  ARC_DRIVE_FOLDER_URL,
  ARC_MODULES,
  ARC_PHASE_FOLDER_URLS,
  ARC_PHASES,
  ASSETS,
  EDUCATION_ITEMS,
  HOBBY_ITEMS,
  JOURNEY_STEPS,
  MASCOT_TIPS,
  PROJECTS,
  VLOG_ITEMS,
  type ArcGroupFilter,
  type HobbyItem,
  type ProjectItem,
  type WorkCategory,
} from './data/portfolioData';
import { IntroQatar } from './components/IntroQatar';
import { QatarMascot } from './components/QatarMascot';
import { MatchBall } from './components/MatchBall';
import { ConfettiBurst } from './components/ConfettiBurst';
import { MarqueeRibbon, StadiumFloodlights } from './components/StadiumEffects';
import { DetailModal } from './components/DetailModal';

const NAV_LINKS = [
  { href: '#tentang', label: 'Tentang', id: 'tentang' },
  { href: '#karya', label: 'Karya', id: 'karya' },
  { href: '#capaian', label: 'Capaian', id: 'capaian' },
  { href: '#perjalanan', label: 'Perjalanan', id: 'perjalanan' },
  { href: '#kontak', label: 'Kontak', id: 'kontak' },
];

const WORK_CATEGORIES: WorkCategory[] = ['Semua', 'IT', 'EN', 'DEEN', 'Mandiri'];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeCategory, setActiveCategory] = React.useState<WorkCategory>('Semua');
  const [activeSection, setActiveSection] = React.useState<string>('intro');
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [goalCount, setGoalCount] = React.useState(0);
  const [juggleKey, setJuggleKey] = React.useState(0);
  const [trophyConfetti, setTrophyConfetti] = React.useState(0);
  const [roamingVisible, setRoamingVisible] = React.useState(true);
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(null);
  const [selectedHobby, setSelectedHobby] = React.useState<HobbyItem | null>(null);
  const [walkoutKey, setWalkoutKey] = React.useState(0);
  const [heroEntered, setHeroEntered] = React.useState(false);
  const [activeSchoolId, setActiveSchoolId] = React.useState<string>('hsi');
  const [schoolGalleryVisible, setSchoolGalleryVisible] = React.useState(false);
  const [showItArcPanel, setShowItArcPanel] = React.useState(false);
  const [arcGroupFilter, setArcGroupFilter] = React.useState<ArcGroupFilter>('Semua');

  const heroRef = React.useRef<HTMLElement | null>(null);
  const schoolGalleryRef = React.useRef<HTMLDivElement | null>(null);
  const arcPanelRef = React.useRef<HTMLDivElement | null>(null);

  const activeSchool =
    EDUCATION_ITEMS.find((item) => item.id === activeSchoolId) ?? EDUCATION_ITEMS[2];

  // Track scroll progress bar
  React.useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(doc.scrollHeight - window.innerHeight, 1);
      setScrollProgress(Math.min(Math.max(window.scrollY / total, 0), 1));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Track active section for nav highlight and roaming mascot context
  React.useEffect(() => {
    const ids = ['intro', 'beranda', 'tentang', 'karya', 'capaian', 'fase', 'perjalanan', 'hobi', 'kontak'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          const id = visible[0].target.id;
          setActiveSection(id === 'beranda' ? 'hero' : id);
        }
      },
      { threshold: [0.15, 0.35, 0.6], rootMargin: '-12% 0px -25% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Trigger Starting-XI Player Walkout reveal when entering #beranda
  React.useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setHeroEntered(true);
          setWalkoutKey((k) => (k === 0 ? 1 : k));
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reveal animation for education photo gallery
  React.useEffect(() => {
    const el = schoolGalleryRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setSchoolGalleryVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const filteredProjects =
    activeCategory === 'Semua'
      ? PROJECTS
      : activeCategory === 'EN'
        ? []
        : PROJECTS.filter((p) => p.category === activeCategory);

  const showVlogPanel = activeCategory === 'Semua' || activeCategory === 'EN';
  const showItArcSection =
    showItArcPanel && (activeCategory === 'Semua' || activeCategory === 'IT');
  const filteredArcModules =
    arcGroupFilter === 'Semua'
      ? ARC_MODULES
      : ARC_MODULES.filter((item) => item.phaseCode === arcGroupFilter);

  const handleOpenArcPanel = () => {
    setShowItArcPanel(true);
    window.setTimeout(() => {
      arcPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);
  };

  const handleGoalScore = React.useCallback(() => {
    setGoalCount((c) => c + 1);
  }, []);

  const handleJuggle = () => {
    setJuggleKey((k) => k + 1);
    setGoalCount((c) => c + 1);
  };

  const handleReplayWalkout = () => {
    setHeroEntered(true);
    setWalkoutKey((k) => k + 1);
  };

  const roamingTip = MASCOT_TIPS[activeSection] ?? MASCOT_TIPS.hero;

  return (
    <div className="relative min-h-screen bg-[#14060D] text-[#FAF6F0] antialiased">
      {/* Pinned scroll-driven Qatar 2022 Opening Ceremony Intro */}
      <IntroQatar onGoalScore={handleGoalScore} />

      {/* Strict 3-zone sticky header */}
      <header className="sticky top-0 z-40 border-b border-[#E0B454]/20 bg-[#14060D]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[72px] sm:px-8">
          {/* Left: Brand mark */}
          <a
            href="#beranda"
            className="flex shrink-0 items-center gap-2.5 text-[#FAF6F0] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#E0B454]"
          >
            <img
              src={ASSETS.hsiLogo}
              alt="Logo HSI Boarding School"
              referrerPolicy="no-referrer"
              className="h-8 w-8 rounded-md bg-white/95 object-contain p-0.5"
            />
            <span className="font-display text-base font-bold tracking-tight whitespace-nowrap sm:text-lg">
              Khairul Azam
            </span>
          </a>

          {/* Center: 5 concise single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative whitespace-nowrap py-1 text-sm font-medium transition-colors hover:text-[#F0D28B] focus-visible:outline-2 focus-visible:outline-[#E0B454] ${
                    isActive ? 'text-[#E0B454]' : 'text-[#D6C3B3]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#E0B454]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: 1 primary CTA + mobile menu toggle */}
          <div className="flex shrink-0 items-center gap-3">
            <a
              href="#kontak"
              className="hidden whitespace-nowrap rounded-lg bg-[#E0B454] px-4 py-2 text-sm font-semibold text-[#14060D] transition-colors hover:bg-[#F0D28B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B454] sm:inline-flex"
            >
              Hubungi Saya
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#E0B454]/25 bg-[#220A16] text-[#FAF6F0] transition-colors hover:border-[#E0B454] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Maroon-to-gold scroll progress bar */}
        <div className="h-[2px] w-full bg-[#220A16]">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#8A1538] via-[#E0B454] to-[#F0D28B] transition-[transform] duration-100 ease-out"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E0B454]/20 bg-[#14060D]/98 px-5 py-4 md:hidden">
            <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#2E0E1E] text-[#E0B454]'
                      : 'text-[#FAF6F0]/90 hover:bg-[#220A16]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#kontak"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex justify-center rounded-lg bg-[#E0B454] px-4 py-2.5 text-sm font-semibold text-[#14060D] hover:bg-[#F0D28B]"
              >
                Hubungi Saya
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          id="beranda"
          ref={heroRef}
          className="relative overflow-hidden bg-[#14060D] pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
        >
          <img
            src={ASSETS.stadiumHero}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#14060D]/75 via-[#56042C]/40 to-[#14060D]"
          />
          <div
            aria-hidden="true"
            className="qatar-lattice pointer-events-none absolute inset-0 opacity-60"
          />
          <StadiumFloodlights />

          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
              {/* Left column: Hero typography & CTAs */}
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.14em] text-[#E0B454] uppercase sm:text-sm">
                  Web Santri Berkarya <span className="mx-1.5 text-[#E0B454]/55">·</span> Edisi Qatar 2022
                </p>

                <h1 className="font-display mt-4 text-4xl font-bold leading-[1.06] tracking-[-0.025em] text-[#FAF6F0] sm:text-5xl lg:text-6xl">
                  Belajar dengan{' '}
                  <span className="bg-gradient-to-r from-[#F0D28B] via-[#E0B454] to-[#D4A138] bg-clip-text text-transparent">
                    adab
                  </span>
                  , berkarya dengan{' '}
                  <span className="font-serif italic font-semibold text-[#F0D28B]">
                    tujuan.
                  </span>
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D6C3B3] sm:text-lg">
                  Portfolio <span className="font-medium text-[#FAF6F0]">Muhammad Khairul Azam</span>, santri{' '}
                  <span className="font-medium text-[#FAF6F0]">HSI Boarding School</span>. Kumpulan karya
                  digital, artikel diniyyah, vlog bahasa Inggris, dan perjalanan belajar 4+1 Fase ARC D.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#karya"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#E0B454] px-5 py-3 text-sm font-semibold text-[#14060D] transition-colors hover:bg-[#F0D28B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0B454]"
                  >
                    <span>Lihat Karya</span>
                    <ArrowDown className="h-4 w-4" />
                  </a>

                  <a
                    href="#perjalanan"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E0B454]/35 bg-[#220A16]/80 px-5 py-3 text-sm font-medium text-[#FAF6F0] transition-colors hover:border-[#E0B454] hover:text-[#F0D28B] focus-visible:outline-2 focus-visible:outline-[#E0B454]"
                  >
                    <span>Perjalanan Belajar</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReplayWalkout}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-[#D6C3B3] transition-colors hover:text-[#E0B454] focus-visible:outline-2 focus-visible:outline-[#E0B454]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Putar ulang intro</span>
                  </button>
                </div>
              </div>

              {/* Right column: Starting-XI Player Walkout Card (ONLY blue-shirt photo) + 3D Hero Mascot */}
              <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
                <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
                  {/* Ambient aura glow */}
                  <div
                    aria-hidden="true"
                    className="animate-walkout-aura pointer-events-none absolute -inset-4 rounded-[28px] bg-gradient-to-tr from-[#8A1538]/40 via-[#E0B454]/20 to-transparent blur-2xl"
                  />

                  {/* Expanding broadcast ring */}
                  {heroEntered && (
                    <span
                      key={`ring-${walkoutKey}`}
                      aria-hidden="true"
                      className="animate-walkout-ring pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#E0B454]/75"
                    />
                  )}

                  {/* Walkout card container */}
                  <div
                    key={`card-${walkoutKey}`}
                    className={`relative overflow-hidden rounded-2xl border border-[#E0B454]/65 bg-[#220A16] shadow-[0_26px_60px_rgba(0,0,0,0.65)] ${
                      heroEntered ? 'animate-walkout-card' : 'opacity-0'
                    }`}
                  >
                    {/* Top metadata strip inside card */}
                    <div
                      className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-gradient-to-b from-[#14060D]/90 via-[#14060D]/55 to-transparent px-4 py-3.5 text-[11px] font-medium tracking-[0.14em] text-[#F0D28B] uppercase ${
                        heroEntered ? 'animate-walkout-top-label' : ''
                      }`}
                    >
                      <span>HSI · 2022</span>
                      <span className="tabular-nums text-[#FAF6F0]/85">NO. 01</span>
                    </div>

                    {/* Portrait frame (only blue-shirt photo) */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#14060D]">
                      <img
                        src={ASSETS.profileAzam}
                        alt="Muhammad Khairul Azam"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-cover object-[center_35%] ${
                          heroEntered ? 'animate-walkout-photo' : ''
                        }`}
                      />

                      {/* Bottom dark vignette for nameplate contrast */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#14060D] via-[#14060D]/68 to-transparent"
                      />

                      {/* Diagonal metallic sheen */}
                      {heroEntered && (
                        <div
                          key={`sheen-${walkoutKey}`}
                          aria-hidden="true"
                          className="animate-walkout-sheen pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-[#F0D28B]/45 to-transparent"
                        />
                      )}

                      {/* Camera flash */}
                      {heroEntered && (
                        <div
                          key={`flash-${walkoutKey}`}
                          aria-hidden="true"
                          className="animate-walkout-flash pointer-events-none absolute inset-0 z-20 bg-[#FAF6F0]"
                        />
                      )}

                      {/* Split maroon tunnel shutters */}
                      {heroEntered && (
                        <>
                          <div
                            key={`left-${walkoutKey}`}
                            aria-hidden="true"
                            className="animate-walkout-shutter-left pointer-events-none absolute inset-y-0 left-0 z-30 w-1/2 border-r border-[#E0B454]/40 bg-gradient-to-br from-[#14060D] to-[#56042C]"
                          />
                          <div
                            key={`right-${walkoutKey}`}
                            aria-hidden="true"
                            className="animate-walkout-shutter-right pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 border-l border-[#E0B454]/40 bg-gradient-to-bl from-[#14060D] to-[#56042C]"
                          />
                        </>
                      )}
                    </div>

                    {/* Broadcast nameplate */}
                    <div
                      className={`absolute inset-x-0 bottom-0 z-20 px-4 pb-4 pt-6 ${
                        heroEntered ? 'animate-walkout-nameplate' : ''
                      }`}
                    >
                      <p className="text-[11px] font-medium tracking-[0.12em] text-[#E0B454] uppercase">
                        Starting XI · Santri
                      </p>
                      <h2 className="font-display mt-0.5 text-xl font-bold tracking-tight text-[#FAF6F0] sm:text-2xl">
                        M. Khairul Azam
                      </h2>
                      <p className="mt-1 text-xs text-[#D6C3B3]">
                        Digital Product · Poster · Vlog
                      </p>
                    </div>
                  </div>

                  {/* Hero 3D Mascot hovering beside player walkout card */}
                  <div className="absolute -right-3 bottom-10 z-30 sm:-right-8 sm:bottom-12">
                    <QatarMascot
                      variant="hero"
                      onGoalScore={handleGoalScore}
                      autoBubble
                      message={MASCOT_TIPS.hero}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom hero summary strip */}
            <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[#E0B454]/20 pt-7 sm:mt-16 sm:grid-cols-4 sm:gap-6">
              <div>
                <p className="font-display text-lg font-bold tabular-nums text-[#FAF6F0] sm:text-xl">
                  4 Karya · 8 Vlog
                </p>
                <p className="mt-0.5 text-xs text-[#D6C3B3]">IT, DEEN, EN & Mandiri</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold tabular-nums text-[#FAF6F0] sm:text-xl">
                  4+1 Fase ARC D.
                </p>
                <p className="mt-0.5 text-xs text-[#D6C3B3]">Perjalanan 1 semester</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-[#FAF6F0] sm:text-xl">
                  HSI Boarding School
                </p>
                <p className="mt-0.5 text-xs text-[#D6C3B3]">Lingkungan belajar</p>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-display text-lg font-bold tabular-nums text-[#E0B454] sm:text-xl">
                    {goalCount} Gol
                  </p>
                  <p className="mt-0.5 text-xs text-[#D6C3B3]">Tendangan gol maskot</p>
                </div>
                <button
                  type="button"
                  onClick={handleJuggle}
                  aria-label="Juggling bola Qatar 2022"
                  title="Juggling bola!"
                  className="group relative inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E0B454]/30 bg-[#220A16] transition-colors hover:border-[#E0B454]"
                >
                  <span key={juggleKey} className={juggleKey > 0 ? 'animate-ball-juggle' : ''}>
                    <MatchBall size={30} spinning={false} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stadium marquee ticker */}
        <MarqueeRibbon />

        {/* 01. TENTANG */}
        <section id="tentang" className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                  01 · Tentang Saya
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                  Kenalan singkat dengan Muhammad Khairul Azam.
                </h2>
              </div>

              <div className="space-y-5 text-[15px] leading-relaxed text-[#D6C3B3] sm:text-base lg:col-span-7">
                <p>
                  Saya adalah santri di <span className="font-medium text-[#FAF6F0]">HSI Boarding School</span>{' '}
                  yang sedang menempuh perjalanan belajar dari pengguna komputer biasa menjadi pembuat karya
                  digital yang bermanfaat.
                </p>
                <p>
                  Website ini merangkum seluruh tugas dan eksplorasi selama satu semester—mulai dari e-book,
                  artikel aqidah, desain poster, hingga vlog berbahasa Inggris. Semuanya dikemas dalam
                  suasana semangat olahraga <span className="text-[#F0D28B]">Qatar Cup 2022</span> yang penuh
                  warna marun dan emas.
                </p>
                <div className="grid gap-4 pt-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[#E0B454]/18 bg-[#220A16] p-4">
                    <p className="text-xs text-[#E0B454]">Fokus</p>
                    <p className="mt-1 text-sm font-semibold text-[#FAF6F0]">Desain & Konten Digital</p>
                  </div>
                  <div className="rounded-xl border border-[#E0B454]/18 bg-[#220A16] p-4">
                    <p className="text-xs text-[#E0B454]">Nilai Utama</p>
                    <p className="mt-1 text-sm font-semibold text-[#FAF6F0]">Adab, Rapi, Bermanfaat</p>
                  </div>
                  <div className="rounded-xl border border-[#E0B454]/18 bg-[#220A16] p-4">
                    <p className="text-xs text-[#E0B454]">Minat</p>
                    <p className="mt-1 text-sm font-semibold text-[#FAF6F0]">Sepak Bola & Poster</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="qatar-edge-line mx-auto mt-20 max-w-6xl sm:mt-24" aria-hidden="true" />
        </section>

        {/* 02. KARYA */}
        <section id="karya" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                  02 · Koleksi Karya
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                  Hasil belajar lintas bidang.
                </h2>
              </div>

              {/* Category filter tabs */}
              <div
                role="tablist"
                aria-label="Filter kategori karya"
                className="flex flex-wrap gap-2"
              >
                {WORK_CATEGORIES.map((cat) => {
                  const selected = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat)}
                      className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-[#E0B454] sm:text-sm ${
                        selected
                          ? 'bg-[#E0B454] text-[#14060D]'
                          : 'border border-[#E0B454]/22 bg-[#220A16] text-[#D6C3B3] hover:border-[#E0B454]/60 hover:text-[#FAF6F0]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Project cards */}
            {filteredProjects.length > 0 && (
              <div
                className={`mt-10 grid gap-6 ${
                  filteredProjects.length === 4
                    ? 'sm:grid-cols-2 lg:grid-cols-4'
                    : filteredProjects.length === 2
                      ? 'sm:grid-cols-2'
                      : 'sm:grid-cols-2 lg:grid-cols-3'
                }`}
              >
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#E0B454]/20 bg-[#220A16] transition-all duration-300 hover:-translate-y-1 hover:border-[#E0B454]/60 hover:shadow-[0_20px_45px_rgba(0,0,0,0.45)]"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#14060D]">
                      <img
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <p className="text-xs font-medium tracking-wide text-[#E0B454]">
                        {project.category} <span className="mx-1 text-[#E0B454]/50">·</span> {project.kind}
                      </p>
                      <h3 className="font-display mt-2 text-xl font-bold text-[#FAF6F0]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#D6C3B3]">
                        {project.summary}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        {project.id === 'arc-archive' ? (
                          <button
                            type="button"
                            onClick={handleOpenArcPanel}
                            aria-expanded={showItArcPanel}
                            className="inline-flex w-fit cursor-pointer items-center gap-1.5 rounded-lg bg-[#E0B454] px-3.5 py-2 text-xs font-semibold text-[#14060D] transition-colors hover:bg-[#F0D28B] focus-visible:outline-2 focus-visible:outline-[#E0B454]"
                          >
                            <FolderOpen className="h-3.5 w-3.5" />
                            <span>Selengkapnya</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex w-fit cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#F0D28B] transition-colors hover:text-[#E0B454] focus-visible:outline-2 focus-visible:outline-[#E0B454]"
                          >
                            <span>Lihat detail</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Expandable IT ARC 01–16 archive panel */}
            {showItArcSection && (
              <div
                ref={arcPanelRef}
                className="animate-modal-enter mt-10 rounded-2xl border border-[#E0B454]/45 bg-gradient-to-br from-[#2E0E1E] via-[#220A16] to-[#14060D] p-6 shadow-2xl sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#E0B454]">
                      IT <span className="mx-1 text-[#E0B454]/50">·</span> Arsip Google Drive
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold text-[#FAF6F0]">
                      Kategori ARC 01–16
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D6C3B3] sm:text-sm">
                      Pilih kategori fase atau langsung buka folder Google Drive untuk melihat semua file tugas.
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                    <a
                      href={
                        arcGroupFilter === 'Semua'
                          ? ARC_DRIVE_FOLDER_URL
                          : ARC_PHASE_FOLDER_URLS[arcGroupFilter]
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#E0B454] px-4 py-2 text-xs font-semibold text-[#14060D] transition-colors hover:bg-[#F0D28B] sm:text-sm"
                    >
                      <FolderOpen className="h-4 w-4" />
                      <span>
                        {arcGroupFilter === 'Semua'
                          ? 'Buka Folder Utama'
                          : `Buka ${ARC_PHASES.find((p) => p.code === arcGroupFilter)?.title ?? 'Folder'}`}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowItArcPanel(false)}
                      aria-label="Tutup daftar ARC 01 sampai 16"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E0B454]/30 bg-[#14060D]/80 px-3.5 py-2 text-xs font-medium text-[#D6C3B3] transition-colors hover:border-[#E0B454] hover:text-[#FAF6F0] sm:text-sm"
                    >
                      <X className="h-4 w-4" />
                      <span>Tutup</span>
                    </button>
                  </div>
                </div>

                {/* Phase filter tabs */}
                <div
                  role="tablist"
                  aria-label="Filter fase ARC 01 sampai 16"
                  className="mt-6 flex flex-wrap gap-2"
                >
                  {(
                    [
                      { key: 'Semua', label: 'Semua (ARC 01–16)' },
                      { key: 'P01', label: 'ARC 01–04 · Digital Fluency' },
                      { key: 'P02', label: 'ARC 05–08 · Digital Product' },
                      { key: 'P03', label: 'ARC 09–12 · Brand Design' },
                      { key: 'P04', label: 'ARC 13–16 · UI/UX Design' },
                    ] as { key: ArcGroupFilter; label: string }[]
                  ).map((tab) => {
                    const active = arcGroupFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setArcGroupFilter(tab.key)}
                        className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#E0B454] ${
                          active
                            ? 'bg-[#E0B454] text-[#14060D]'
                            : 'border border-[#E0B454]/22 bg-[#14060D]/75 text-[#D6C3B3] hover:border-[#E0B454]/60 hover:text-[#FAF6F0]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* ARC 01–16 cards */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {filteredArcModules.map((arc) => (
                    <a
                      key={arc.id}
                      href={arc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between gap-2 rounded-xl border border-[#E0B454]/20 bg-[#14060D]/80 p-3.5 transition-colors hover:border-[#E0B454]/75 hover:bg-[#2E0E1E] sm:p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-display text-sm font-bold tabular-nums text-[#F0D28B] sm:text-base">
                          {arc.code}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#D6C3B3]/70 transition-colors group-hover:text-[#E0B454]" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#FAF6F0]/90">{arc.phaseTitle}</p>
                        <p className="mt-0.5 text-[11px] text-[#D6C3B3]">{arc.month}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* English Vlog Links panel */}
            {showVlogPanel && (
              <div className="mt-10 rounded-2xl border border-[#E0B454]/22 bg-[#220A16] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-medium tracking-wide text-[#E0B454]">
                      EN <span className="mx-1 text-[#E0B454]/50">·</span> English Vlog Archive
                    </p>
                    <h3 className="font-display mt-1.5 text-2xl font-bold text-[#FAF6F0]">
                      8 Rekaman Vlog Bahasa Inggris
                    </h3>
                  </div>
                  <p className="text-xs text-[#D6C3B3] sm:text-sm">
                    Tautan langsung Google Drive
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {VLOG_ITEMS.map((vlog) => (
                    <a
                      key={vlog.id}
                      href={vlog.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[#E0B454]/18 bg-[#14060D]/80 px-4 py-3.5 transition-colors hover:border-[#E0B454]/70 hover:bg-[#2E0E1E]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#56042C] text-[#F0D28B] transition-colors group-hover:bg-[#E0B454] group-hover:text-[#14060D]">
                          <Play className="h-4 w-4 fill-current" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#FAF6F0]">{vlog.label}</p>
                          <p className="text-xs tabular-nums text-[#D6C3B3]">{vlog.size}</p>
                        </div>
                      </div>
                      <ExternalLink className="h-4 w-4 shrink-0 text-[#D6C3B3]/70 transition-colors group-hover:text-[#E0B454]" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="qatar-edge-line mx-auto mt-20 max-w-6xl sm:mt-24" aria-hidden="true" />
        </section>

        {/* 03. CAPAIAN */}
        <section id="capaian" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                  03 · Capaian & Ilmu
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                  Trofi kecil dari proses yang konsisten.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#D6C3B3] sm:text-base">
                  Rangkuman ilmu baru, keterampilan praktis, dan pencapaian hafalan yang berhasil diraih.
                </p>

                <div className="relative mt-7 overflow-hidden rounded-2xl border border-[#E0B454]/30 bg-[#220A16]">
                  <img
                    src={ASSETS.trophyShowcase}
                    alt="Ilustrasi trofi emas bergaya Qatar 2022"
                    referrerPolicy="no-referrer"
                    className="animate-trophy-shimmer aspect-[4/3] w-full object-cover"
                  />
                  <ConfettiBurst trigger={trophyConfetti} />
                  <div className="flex items-center justify-between border-t border-[#E0B454]/20 px-4 py-3.5">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#F0D28B]">
                      <Trophy className="h-4 w-4 text-[#E0B454]" />
                      Rayakan pencapaian
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setTrophyConfetti((c) => c + 1);
                        setGoalCount((g) => g + 1);
                      }}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#E0B454] px-3.5 py-1.5 text-xs font-semibold text-[#14060D] transition-colors hover:bg-[#F0D28B]"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Selebrasi
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid gap-5 lg:col-span-7">
                {ACHIEVEMENT_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-[#E0B454]/20 bg-[#220A16] p-6 transition-colors hover:border-[#E0B454]/45"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#56042C] text-[#E0B454]">
                        {group.id === 'knowledge' ? (
                          <BookOpen className="h-5 w-5" />
                        ) : group.id === 'skill' ? (
                          <Sparkles className="h-5 w-5" />
                        ) : (
                          <Award className="h-5 w-5" />
                        )}
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#FAF6F0]">
                          {group.title}
                        </h3>
                        <p className="text-xs text-[#E0B454]">{group.subtitle}</p>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#D6C3B3]">
                      {group.items.map((item, idx) => (
                        <li key={idx} className="flex gap-3">
                          <span className="font-semibold tabular-nums text-[#E0B454]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[#FAF6F0]/90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="qatar-edge-line mx-auto mt-20 max-w-6xl sm:mt-24" aria-hidden="true" />
        </section>

        {/* 04. 4+1 FASE ARC D. */}
        <section id="fase" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                  04 · Peta Jalan Belajar
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                  4+1 Fase ARC D.
                </h2>
              </div>

              <a
                href="https://arc-d.lovable.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#E0B454]/35 bg-[#220A16] px-4 py-2.5 text-sm font-medium text-[#F0D28B] transition-colors hover:border-[#E0B454] hover:text-[#FAF6F0]"
              >
                <span>Buka roadmap ARC D.</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ARC_PHASES.map((phase) => (
                <div
                  key={phase.code}
                  className={`flex flex-col rounded-2xl border p-5 transition-colors ${
                    phase.featured
                      ? 'border-[#E0B454]/65 bg-gradient-to-b from-[#56042C]/80 to-[#220A16]'
                      : 'border-[#E0B454]/18 bg-[#220A16] hover:border-[#E0B454]/45'
                  }`}
                >
                  <p className="text-xs font-semibold tabular-nums text-[#E0B454]">
                    {phase.code}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-[#FAF6F0]">
                    {phase.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#D6C3B3]">{phase.range}</p>

                  <div className="mt-4 flex-1 border-t border-[#E0B454]/15 pt-4 text-xs leading-relaxed text-[#FAF6F0]/90">
                    <p className="font-semibold text-[#F0D28B]">Output</p>
                    <p className="mt-1 text-[#D6C3B3]">{phase.output}</p>
                    <p className="mt-3 font-semibold text-[#F0D28B]">Outcome</p>
                    <p className="mt-1 text-[#D6C3B3]">{phase.outcome}</p>
                  </div>

                  {phase.folderUrl && (
                    <a
                      href={phase.folderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#F0D28B] transition-colors hover:text-[#E0B454]"
                    >
                      <FolderOpen className="h-3.5 w-3.5" />
                      <span>Buka folder</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Proof of structured Drive folder */}
            <div className="mt-8 grid items-center gap-6 overflow-hidden rounded-2xl border border-[#E0B454]/20 bg-[#220A16] p-5 sm:p-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[#E0B454]">
                  <FolderOpen className="h-4 w-4" />
                  Bukti Dokumentasi · ARC01–04
                </p>
                <h3 className="font-display mt-2 text-xl font-bold text-[#FAF6F0] sm:text-2xl">
                  Sistem folder belajar rapi di lokal & Drive.
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D6C3B3]">
                  Seluruh file tugas dikelompokkan rapi agar mudah dicari kembali saat penyusunan portofolio akhir.
                </p>
              </div>
              <div className="overflow-hidden rounded-xl border border-[#E0B454]/15 bg-[#14060D] lg:col-span-7">
                <img
                  src={ASSETS.buktiFolderArc}
                  alt="Tangkapan layar sistem folder belajar ARC D."
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          </div>
          <div className="qatar-edge-line mx-auto mt-20 max-w-6xl sm:mt-24" aria-hidden="true" />
        </section>

        {/* 05. PERJALANAN & RIWAYAT PENDIDIKAN */}
        <section id="perjalanan" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                05 · Perjalanan Belajar
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                Langkah demi langkah menuju masa depan.
              </h2>
            </div>

            {/* 3 Journey narrative steps */}
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {JOURNEY_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-2xl border border-[#E0B454]/18 bg-[#220A16] p-6 transition-colors hover:border-[#E0B454]/45"
                >
                  <p className="font-display text-2xl font-bold tabular-nums text-[#E0B454]">
                    {step.number}
                  </p>
                  <h3 className="font-display mt-2 text-lg font-bold text-[#FAF6F0]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D6C3B3]">{step.body}</p>
                </div>
              ))}
            </div>

            {/* Interactive Riwayat Pendidikan + Featured Photo */}
            <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
              {/* School selector list */}
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E0B454]/20 bg-[#220A16] p-5 sm:p-6 lg:col-span-5">
                <div>
                  <p className="text-xs font-semibold tracking-[0.12em] text-[#E0B454] uppercase">
                    Riwayat Pendidikan
                  </p>
                  <h3 className="font-display mt-1.5 text-2xl font-bold text-[#FAF6F0]">
                    Pilih jenjang untuk melihat momen
                  </h3>
                </div>

                <div className="space-y-3">
                  {EDUCATION_ITEMS.map((edu) => {
                    const isSelected = edu.id === activeSchoolId;
                    return (
                      <button
                        key={edu.id}
                        type="button"
                        onClick={() => setActiveSchoolId(edu.id)}
                        className={`flex w-full cursor-pointer items-center gap-4 rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-[#E0B454] ${
                          isSelected
                            ? 'border-[#E0B454] bg-[#56042C]/65'
                            : 'border-[#E0B454]/15 bg-[#14060D]/70 hover:border-[#E0B454]/45'
                        }`}
                      >
                        <img
                          src={edu.logo}
                          alt={`Logo ${edu.school}`}
                          referrerPolicy="no-referrer"
                          className="h-12 w-12 shrink-0 rounded-lg bg-white/95 object-contain p-1"
                        />
                        <div>
                          <p className="text-xs font-semibold tracking-wide text-[#E0B454]">
                            {edu.level}
                          </p>
                          <p className="font-display text-base font-bold text-[#FAF6F0]">
                            {edu.school}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Featured photo frame preserving native aspect ratios on mobile */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E0B454]/25 bg-[#220A16] lg:col-span-7">
                <div
                  key={activeSchool.id}
                  className={`relative w-full overflow-hidden bg-[#14060D] ${activeSchool.aspectClass} lg:flex-1 lg:aspect-auto lg:min-h-[300px]`}
                >
                  <img
                    src={activeSchool.photo}
                    alt={activeSchool.caption}
                    referrerPolicy="no-referrer"
                    className={`animate-school-photo-in h-full w-full object-cover ${
                      activeSchool.objectPosition ?? 'object-center'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="animate-school-photo-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F0D28B]/30 to-transparent"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E0B454]/18 px-5 py-4">
                  <div>
                    <p className="text-xs font-medium text-[#E0B454]">
                      {activeSchool.level} <span className="mx-1 text-[#E0B454]/50">·</span>{' '}
                      {activeSchool.school}
                    </p>
                    <p className="mt-0.5 text-sm text-[#FAF6F0]/90">{activeSchool.caption}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3-column mobile-friendly photo gallery with exact aspect ratios */}
            <div
              ref={schoolGalleryRef}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {EDUCATION_ITEMS.map((edu, index) => (
                <button
                  key={`gallery-${edu.id}`}
                  type="button"
                  onClick={() => setActiveSchoolId(edu.id)}
                  style={
                    schoolGalleryVisible ? { animationDelay: `${index * 120}ms` } : undefined
                  }
                  className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#E0B454] ${
                    activeSchoolId === edu.id
                      ? 'border-[#E0B454] bg-[#2E0E1E]'
                      : 'border-[#E0B454]/18 bg-[#220A16] hover:border-[#E0B454]/50'
                  } ${schoolGalleryVisible ? 'animate-school-photo-in opacity-0' : 'opacity-0'}`}
                >
                  <div className={`relative w-full overflow-hidden bg-[#14060D] ${edu.aspectClass}`}>
                    <img
                      src={edu.photo}
                      alt={edu.caption}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        edu.objectPosition ?? 'object-center'
                      }`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs font-medium text-[#E0B454]">
                      {edu.level} <span className="mx-1 text-[#E0B454]/50">·</span> {edu.school}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D6C3B3]">{edu.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
          <div className="qatar-edge-line mx-auto mt-20 max-w-6xl sm:mt-24" aria-hidden="true" />
        </section>

        {/* 06. HOBI (ONLY 2 ITEMS: Main bola & Buat poster) */}
        <section id="hobi" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                  06 · Hobi & Minat
                </p>
                <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                  Energi di luar jam kelas.
                </h2>
              </div>

              <button
                type="button"
                onClick={handleJuggle}
                className="inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-lg border border-[#E0B454]/35 bg-[#220A16] px-4 py-2.5 text-sm font-medium text-[#F0D28B] transition-colors hover:border-[#E0B454] hover:text-[#FAF6F0]"
              >
                <span key={`btn-juggle-${juggleKey}`} className={juggleKey > 0 ? 'animate-ball-juggle' : ''}>
                  <MatchBall size={22} spinning={false} />
                </span>
                <span>Juggling bola</span>
              </button>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {HOBBY_ITEMS.map((hobby) => (
                <article
                  key={hobby.id}
                  className="group overflow-hidden rounded-2xl border border-[#E0B454]/20 bg-[#220A16] transition-all duration-300 hover:-translate-y-1 hover:border-[#E0B454]/60"
                >
                  {hobby.image && (
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#14060D]">
                      <img
                        src={hobby.image}
                        alt={hobby.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <p className="text-xs font-semibold tabular-nums tracking-[0.12em] text-[#E0B454]">
                      {hobby.number} · Hobi
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-bold text-[#FAF6F0]">
                      {hobby.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#D6C3B3]">{hobby.short}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedHobby(hobby)}
                      className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#F0D28B] transition-colors hover:text-[#E0B454]"
                    >
                      <span>Cerita selengkapnya</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="qatar-edge-line mx-auto mt-20 max-w-6xl sm:mt-24" aria-hidden="true" />
        </section>

        {/* 07. KONTAK */}
        <section id="kontak" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="overflow-hidden rounded-3xl border border-[#E0B454]/30 bg-gradient-to-br from-[#56042C]/65 via-[#220A16] to-[#14060D] p-7 sm:p-12">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold tabular-nums tracking-[0.14em] text-[#E0B454] uppercase">
                    07 · Kontak
                  </p>
                  <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#FAF6F0] sm:text-4xl">
                    Mari berdiskusi atau berkolaborasi dengan adab.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D6C3B3] sm:text-base">
                    Terbuka untuk masukan karya, diskusi belajar, maupun proyek desain sederhana.
                  </p>
                </div>

                <div className="flex flex-col gap-3.5 lg:col-span-5">
                  <a
                    href="mailto:azamwrost@gmail.com?subject=Kolaborasi%20dari%20website%20portfolio"
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E0B454]/35 bg-[#14060D]/80 px-5 py-4 transition-colors hover:border-[#E0B454] hover:bg-[#2E0E1E]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E0B454] text-[#14060D]">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-[#E0B454]">Email</p>
                        <p className="text-sm font-semibold text-[#FAF6F0]">azamwrost@gmail.com</p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#D6C3B3]" />
                  </a>

                  <a
                    href="https://wa.me/6289517611432"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 rounded-xl border border-[#E0B454]/35 bg-[#14060D]/80 px-5 py-4 transition-colors hover:border-[#E0B454] hover:bg-[#2E0E1E]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#176B45] text-[#FAF6F0]">
                        <MessageCircle className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs text-[#E0B454]">WhatsApp</p>
                        <p className="text-sm font-semibold tabular-nums text-[#FAF6F0]">
                          +62 895-1761-1432
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#D6C3B3]" />
                  </a>

                  <div className="flex items-center gap-3.5 rounded-xl border border-[#E0B454]/20 bg-[#14060D]/60 px-5 py-3.5">
                    <span className="text-xs font-medium text-[#E0B454]">LinkedIn</span>
                    <span className="text-[#E0B454]/45">·</span>
                    <span className="text-sm font-semibold text-[#FAF6F0]">Azam Wrost</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E0B454]/20 bg-[#14060D] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center text-xs text-[#D6C3B3] sm:flex-row sm:px-8 sm:text-left">
          <p>
            © {new Date().getFullYear()} Muhammad Khairul Azam <span className="mx-1.5 text-[#E0B454]/50">·</span> HSI Boarding School
          </p>
          <p className="text-[#F0D28B]/85">Edisi Tema FIFA World Cup 2022 Qatar</p>
        </div>
      </footer>

      {/* Fixed bottom-right roaming 3D mascot (hidden during intro) */}
      {activeSection !== 'intro' && (
        <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
          {roamingVisible && (
            <QatarMascot
              variant="roaming"
              message={roamingTip}
              onGoalScore={handleGoalScore}
            />
          )}

          <button
            type="button"
            onClick={() => setRoamingVisible((v) => !v)}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[#E0B454]/30 bg-[#220A16]/92 px-3 py-1.5 text-xs font-medium text-[#D6C3B3] shadow-lg backdrop-blur-md transition-colors hover:border-[#E0B454] hover:text-[#FAF6F0] sm:inline-flex"
          >
            {roamingVisible ? (
              <>
                <EyeOff className="h-3.5 w-3.5 text-[#E0B454]" />
                <span>Sembunyikan maskot</span>
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-[#E0B454]" />
                <span>Tampilkan maskot</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Project detail modal */}
      <DetailModal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        eyebrow={selectedProject ? `${selectedProject.category} · ${selectedProject.kind}` : ''}
        title={selectedProject?.title ?? ''}
        description={selectedProject?.details ?? ''}
        image={selectedProject?.image}
        imageAlt={selectedProject?.title}
        highlights={selectedProject?.highlights}
        highlightLabel="Poin utama karya"
      />

      {/* Hobby detail modal */}
      <DetailModal
        open={Boolean(selectedHobby)}
        onClose={() => setSelectedHobby(null)}
        eyebrow={selectedHobby ? `${selectedHobby.number} · Hobi` : ''}
        title={selectedHobby?.title ?? ''}
        description={selectedHobby?.detail ?? ''}
        image={selectedHobby?.image}
        imageAlt={selectedHobby?.title}
        highlights={selectedHobby ? [selectedHobby.highlight] : undefined}
        highlightLabel="Nilai positif"
      />
    </div>
  );
}

export default App;
