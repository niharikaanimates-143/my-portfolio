import React, { useState } from 'react';
import { ArrowUpRight, Menu, Play, X } from 'lucide-react';
import { AboutAndContact } from './components/AboutAndContact';
import { BentoShowcase } from './components/BentoShowcase';
import { DisciplineCraftSection } from './components/DisciplineCraftSection';
import { KineticHeading, MarqueeRibbon, ParallaxLayer } from './components/MotionPrimitives';
import { ProjectLightbox } from './components/ProjectLightbox';
import { HERO_METRICS, PORTFOLIO_PROJECTS, PortfolioProject } from './data/portfolioData';

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    project: PortfolioProject | null;
    slideIndex: number;
  }>({ project: null, slideIndex: 0 });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<{
    discipline: string;
    referenceProject: string;
  } | null>(null);

  const showreelProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === 'kinetic-type-showreel') || PORTFOLIO_PROJECTS[0];

  const openLightbox = (project: PortfolioProject, slideIndex = 0) => {
    setLightboxState({ project, slideIndex });
  };

  const handleBookSimilar = (discipline: string, referenceProject: string) => {
    setBookingPrefill({ discipline, referenceProject });
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07040F] text-[#FAF5FF] flex flex-col">
      {/* TOP BAR CONTRACT: Exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-16 bg-[#07040F]/95 border-b border-[#2E1E4F]">
        <div className="max-w-[1360px] h-full mx-auto px-6 sm:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#FAF5FF] hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0"
          >
            Niharika Animates
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#C4B5FD]"
          >
            <a
              href="#showcase"
              className="hover:text-[#FAF5FF] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Showcase
            </a>
            <a
              href="#craft"
              className="hover:text-[#FAF5FF] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Craft
            </a>
            <a
              href="#motion"
              className="hover:text-[#FAF5FF] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Motion & UGC
            </a>
            <a
              href="#about"
              className="hover:text-[#FAF5FF] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-[#FAF5FF] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] text-white rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
            >
              Book Project
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#10091F] border border-[#2E1E4F] text-[#FAF5FF]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#10091F] border-b border-[#2E1E4F] px-6 py-4 space-y-3">
            {[
              { id: 'showcase', label: 'Showcase' },
              { id: 'craft', label: 'Craft' },
              { id: 'motion', label: 'Motion & UGC' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="block w-full text-left py-2 text-sm font-medium text-[#E9D5FF] hover:text-[#C084FC]"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* HERO SPLIT SECTION */}
        <section className="relative pt-12 pb-14 sm:pt-16 sm:pb-20 overflow-hidden">
          <div
            className="pointer-events-none absolute top-0 right-1/4 w-[680px] h-[440px] rounded-full bg-[#9333EA]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Typographic Hierarchy & CTAs */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-[#C084FC] mb-4">
                    Graphic Design · Anime Creation · 2D/3D Animation · Commercial Film
                  </p>
                  <KineticHeading
                    text="Directing Visual Worlds Across Frame, Motion & Brand"
                    as="h1"
                    immediate={true}
                    accentWord="Motion"
                    className="text-4xl sm:text-5xl xl:text-[58px] font-bold tracking-tight text-[#FAF5FF] leading-[1.05]"
                  />
                  <p className="mt-6 text-base sm:text-lg text-[#C4B5FD] leading-relaxed max-w-xl">
                    A multidisciplinary creative studio crafting architectural brand identities, original anime character art, procedural 2D/3D animation, kinetic motion graphics, UGC social reels, and high-converting commercial advertisements.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#showcase"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] text-white rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
                  >
                    Explore Showcase
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => openLightbox(showreelProject, 0)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-[#10091F] hover:bg-[#19102E] text-[#FAF5FF] border border-[#3B2667] hover:border-[#A855F7] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Play className="w-4 h-4 text-[#C084FC]" />
                    Watch 2026 Showreel
                  </button>
                </div>
              </div>

              {/* Right Column: Matching-Height Studio Visual Container */}
              <div className="lg:col-span-6">
                <div
                  onClick={() => openLightbox(showreelProject, 0)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openLightbox(showreelProject, 0);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label="Play 2026 Creative Showreel in fullscreen lightbox"
                  className="group relative w-full h-full min-h-[320px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-[#3B2667] hover:border-[#C084FC] bg-[#10091F] radiant-card-glow transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  {!heroImageFailed ? (
                    <ParallaxLayer speed={0.05} className="w-full h-full">
                      <img
                        src="/src/assets/images/hero_director_showreel_1796575595977.jpg"
                        alt="Creative animation and color grading studio workstation showing anime storyboard and 3D rig"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroImageFailed(true)}
                        className="w-full h-[112%] -mt-[6%] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </ParallaxLayer>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[#19102E] p-8">
                      <span className="font-display text-2xl font-bold text-[#FAF5FF]">
                        2026 Studio Showreel
                      </span>
                    </div>
                  )}

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#07040F]/92 via-[#1E0B3B]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-xs font-mono text-[#C084FC]">
                        Master Reel · 60fps
                      </span>
                      <div className="text-base sm:text-lg font-bold text-[#FAF5FF]">
                        Motion, Anime, 3D & Commercial Cuts
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#10091F]/90 border border-[#3B2667] text-xs font-semibold text-[#FAF5FF] group-hover:bg-[#9333EA] group-hover:text-white group-hover:border-[#C084FC] transition-colors whitespace-nowrap shrink-0">
                      <Play className="w-3.5 h-3.5" />
                      Launch Reel
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Metric Proof Strip Below Hero Split */}
            <div className="mt-10 pt-8 border-t border-[#2E1E4F] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-bold font-display tabular-nums text-[#FAF5FF]">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm text-[#C4B5FD]">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Marquee Editorial Section Divider */}
        <MarqueeRibbon
          items={[
            'Graphic & Logo Designing',
            'Anime Creation & Character Development',
            '2D & 3D Animation',
            'Video Editing & Motion Graphics',
            'UGC Video Production',
            'Commercial Advertisements & Brand Promotions',
          ]}
        />

        {/* FEATURED PROJECTS & INTERACTIVE BENTO SHOWCASE */}
        <BentoShowcase onSelectProject={openLightbox} />

        {/* DISCIPLINE CRAFT LABS + MOTION/UGC/COMMERCIAL CINEMA */}
        <DisciplineCraftSection onSelectProject={openLightbox} />

        {/* ABOUT ME, STUDIO PIPELINE, TESTIMONIALS & CONTACT */}
        <AboutAndContact preselectedScope={bookingPrefill} />
      </main>

      {/* CLEAN EDITORIAL FOOTER */}
      <footer className="border-t border-[#2E1E4F] bg-[#07040F] py-10">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#A78BFA]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm font-semibold text-[#FAF5FF]">
              Niharika Animates
            </span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Niharika Animates</span>
            <span aria-hidden="true">·</span>
            <span>Tokyo & Los Angeles</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a href="#showcase" className="hover:text-[#FAF5FF] transition-colors">
              Showcase
            </a>
            <a href="#craft" className="hover:text-[#FAF5FF] transition-colors">
              Disciplines
            </a>
            <a href="#motion" className="hover:text-[#FAF5FF] transition-colors">
              Motion & UGC
            </a>
            <a href="#about" className="hover:text-[#FAF5FF] transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-[#FAF5FF] transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* FULLSCREEN INTERACTIVE LIGHTBOX (IMAGES, MOTION VIDEO & 3D VIEWER) */}
      <ProjectLightbox
        project={lightboxState.project}
        initialSlideIndex={lightboxState.slideIndex}
        onClose={() => setLightboxState({ project: null, slideIndex: 0 })}
        onBookSimilar={handleBookSimilar}
      />
    </div>
  );
}
