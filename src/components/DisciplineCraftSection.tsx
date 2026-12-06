import React, { useState } from 'react';
import { ArrowUpRight, Box, Eye, Grid, Layers, Play, Pause, Sparkles } from 'lucide-react';
import {
  BRAND_SPECIMENS,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  UGC_CAMPAIGNS,
  MotionPreset,
} from '../data/portfolioData';
import { KineticHeading, ParallaxLayer, RevealContainer } from './MotionPrimitives';
import { ProceduralMotionCanvas } from './ProceduralMotionCanvas';
import { ThreeObjectViewer } from './ThreeObjectViewer';

interface DisciplineCraftSectionProps {
  onSelectProject: (project: PortfolioProject, initialSlideIndex?: number) => void;
}

type CraftPillar = 'graphic' | 'anime' | 'animation3d';
type AnimePass = 'composite' | 'linework' | 'ember';

export const DisciplineCraftSection: React.FC<DisciplineCraftSectionProps> = ({
  onSelectProject,
}) => {
  const [activePillar, setActivePillar] = useState<CraftPillar>('graphic');
  const [selectedBrandIdx, setSelectedBrandIdx] = useState(0);
  const [showLogoGrid, setShowLogoGrid] = useState(true);
  const [logoFinish, setLogoFinish] = useState<'violet' | 'mono'>('violet');
  const [animePass, setAnimePass] = useState<AnimePass>('composite');

  const [reelPreset, setReelPreset] = useState<MotionPreset>('commercial_sweep');
  const [reelPlaying, setReelPlaying] = useState(true);
  const [reelTimecode, setReelTimecode] = useState('00:00:00:00');
  const [reelProgress, setReelProgress] = useState(0);
  const [reelSeek, setReelSeek] = useState<number | null>(null);

  const [activeUgcId, setActiveUgcId] = useState<string>(UGC_CAMPAIGNS[0].id);

  const aethelProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'aethel-brand-identity')!;
  const kuroganeProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'kurogane-anime-pilot')!;
  const craneProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'chrono-origami-3d')!;
  const auraProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'aura-gt-commercial')!;
  const ugcProject = PORTFOLIO_PROJECTS.find((p) => p.id === 'aura-ritual-ugc')!;

  const activeBrand = BRAND_SPECIMENS[selectedBrandIdx];

  return (
    <>
      {/* PART A: Visual Craft Studio — Graphic/Logo · Anime/Characters · 2D & 3D Animation */}
      <section id="craft" className="relative py-24 sm:py-28 border-b border-[#2E1E4F]">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#C084FC] mb-3">
                Core Visual Disciplines
              </p>
              <KineticHeading
                text="Identity Design, Anime Art & Dimensional Animation"
                as="h2"
                accentWord="Dimensional"
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF5FF] leading-[1.08]"
              />
            </div>

            {/* 3-Pillar Interactive Switcher */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#10091F] border border-[#2E1E4F] rounded-xl self-start lg:self-end"
              role="tablist"
              aria-label="Inspect visual craft disciplines"
            >
              {(
                [
                  { id: 'graphic', label: '01. Graphic & Logo' },
                  { id: 'anime', label: '02. Anime & Characters' },
                  { id: 'animation3d', label: '03. 2D & 3D Animation' },
                ] as { id: CraftPillar; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activePillar === tab.id}
                  onClick={() => setActivePillar(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    activePillar === tab.id
                      ? 'bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white radiant-glow-btn'
                      : 'text-[#C4B5FD] hover:text-[#FAF5FF] hover:bg-[#19102E]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Pillar 1: Graphic & Logo Designing */}
          {activePillar === 'graphic' && (
            <RevealContainer immediate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col gap-5">
                <div className="relative rounded-2xl overflow-hidden border border-[#2E1E4F] bg-[#10091F] aspect-[16/10]">
                  <img
                    src="/src/assets/images/bento_brand_identity_1796575596524.jpg"
                    alt="Aethel Essences minimalist luxury packaging and geometric monogram"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#07040F]/90 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="text-xs font-medium text-[#C084FC]">
                        Featured Identity System
                      </span>
                      <h3 className="text-xl font-bold text-[#FAF5FF]">
                        Aethel Essences — Packaging & Monogram
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProject(aethelProject, 0)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] text-white rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
                    >
                      Open Case
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Interactive Vector Logo Construction Board */}
                <div className="rounded-2xl border border-[#2E1E4F] bg-[#10091F] p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2E1E4F]">
                    <div className="flex items-center gap-1.5">
                      {BRAND_SPECIMENS.map((b, i) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setSelectedBrandIdx(i)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                            selectedBrandIdx === i
                              ? 'bg-[#241445] text-[#D8B4FE] border border-[#A855F7]/50'
                              : 'text-[#C4B5FD] hover:text-[#FAF5FF]'
                          }`}
                        >
                          {b.name}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowLogoGrid((v) => !v)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                          showLogoGrid
                            ? 'bg-[#19102E] text-[#FAF5FF] border-[#5B21B6]'
                            : 'text-[#A78BFA] border-[#2E1E4F]'
                        }`}
                      >
                        <Grid className="w-3.5 h-3.5" />
                        Grid Guides
                      </button>
                      <button
                        type="button"
                        onClick={() => setLogoFinish((f) => (f === 'violet' ? 'mono' : 'violet'))}
                        className="px-2.5 py-1.5 text-xs font-medium rounded-md bg-[#19102E] text-[#FAF5FF] border border-[#2E1E4F] hover:border-[#A855F7]/60 transition-colors whitespace-nowrap shrink-0"
                      >
                        {logoFinish === 'violet' ? 'Orchid Foil' : 'Monochrome'}
                      </button>
                    </div>
                  </div>

                  {/* Interactive Vector Mark Canvas */}
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 relative aspect-square rounded-xl bg-[#07040F] border border-[#2E1E4F] flex items-center justify-center overflow-hidden">
                      {showLogoGrid && (
                        <svg
                          className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
                          viewBox="0 0 200 200"
                          aria-hidden="true"
                        >
                          <line x1="100" y1="0" x2="100" y2="200" stroke="#C084FC" strokeWidth="0.6" strokeDasharray="3 3" />
                          <line x1="0" y1="100" x2="200" y2="100" stroke="#C084FC" strokeWidth="0.6" strokeDasharray="3 3" />
                          <circle cx="100" cy="100" r="68" fill="none" stroke="#8B5CF6" strokeWidth="0.6" />
                          <rect x="32" y="32" width="136" height="136" fill="none" stroke="#8B5CF6" strokeWidth="0.5" />
                        </svg>
                      )}

                      {activeBrand.id === 'aethel' && (
                        <svg viewBox="0 0 120 120" className="w-28 h-28 relative z-10" aria-label="Aethel vector monogram">
                          <rect
                            x="18"
                            y="18"
                            width="84"
                            height="84"
                            fill="none"
                            stroke={logoFinish === 'violet' ? '#C084FC' : '#FAF5FF'}
                            strokeWidth="2.5"
                          />
                          <path
                            d="M34 86 L54 34 L74 86 M41 68 H67"
                            fill="none"
                            stroke={logoFinish === 'violet' ? '#C084FC' : '#FAF5FF'}
                            strokeWidth="3"
                            strokeLinecap="square"
                          />
                          <path
                            d="M66 34 H88 M66 60 H84 M66 86 H88"
                            fill="none"
                            stroke="#FAF5FF"
                            strokeWidth="2.5"
                          />
                        </svg>
                      )}

                      {activeBrand.id === 'kuroi' && (
                        <svg viewBox="0 0 120 120" className="w-28 h-28 relative z-10" aria-label="Kuroi Architects vector mark">
                          <polygon
                            points="22,94 22,26 62,26 62,54 98,26 98,54 62,82 98,94"
                            fill="none"
                            stroke={logoFinish === 'violet' ? '#C084FC' : '#FAF5FF'}
                            strokeWidth="3"
                          />
                          <line x1="22" y1="60" x2="98" y2="60" stroke="#FAF5FF" strokeWidth="1.5" />
                        </svg>
                      )}

                      {activeBrand.id === 'solstice' && (
                        <svg viewBox="0 0 120 120" className="w-28 h-28 relative z-10" aria-label="Solstice Audio vector mark">
                          <circle
                            cx="60"
                            cy="60"
                            r="38"
                            fill="none"
                            stroke={logoFinish === 'violet' ? '#C084FC' : '#FAF5FF'}
                            strokeWidth="2.5"
                          />
                          <path
                            d="M22 60 Q41 26 60 60 T98 60"
                            fill="none"
                            stroke="#FAF5FF"
                            strokeWidth="3"
                          />
                          <circle cx="60" cy="60" r="6" fill={logoFinish === 'violet' ? '#C084FC' : '#FAF5FF'} />
                        </svg>
                      )}
                    </div>

                    <div className="sm:col-span-7 space-y-3">
                      <div className="flex items-center gap-2 text-xs text-[#C4B5FD]">
                        <span>{activeBrand.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{activeBrand.year}</span>
                      </div>
                      <h4 className="text-xl font-bold text-[#FAF5FF]">{activeBrand.name}</h4>
                      <p className="text-xs sm:text-sm text-[#C4B5FD] leading-relaxed">
                        {activeBrand.notes}
                      </p>
                      <div className="pt-2 flex items-center gap-3">
                        <span className="text-xs text-[#A78BFA]">System Palette</span>
                        <div className="flex items-center gap-2">
                          {activeBrand.palette.map((hex) => (
                            <span
                              key={hex}
                              title={hex}
                              className="w-5 h-5 rounded border border-[#4C1D95]"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Graphic & Logo Capabilities Dossier */}
              <div className="lg:col-span-5 rounded-2xl border border-[#2E1E4F] bg-[#10091F] p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-medium text-[#C084FC] mb-2">
                      Graphic & Logo Designing
                    </p>
                    <h3 className="text-2xl font-bold text-[#FAF5FF] tracking-tight">
                      Precision Marks Built to Scale from Foil Stamp to 4K Broadcast
                    </h3>
                    <p className="mt-3 text-sm text-[#C4B5FD] leading-relaxed">
                      Every visual identity begins with geometric grid construction, custom kerning tables, and tactile print specifications before expanding into kinetic digital systems and 3D brand monoliths.
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#2E1E4F] space-y-4">
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-sm font-medium text-[#FAF5FF]">Logomarks & Monograms</span>
                      <span className="text-xs text-[#A78BFA]">Optical Grids & Vectors</span>
                    </div>
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-sm font-medium text-[#FAF5FF]">Packaging & Print Systems</span>
                      <span className="text-xs text-[#A78BFA]">Foil, Deboss & Dielines</span>
                    </div>
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-sm font-medium text-[#FAF5FF]">Editorial Key Art & Posters</span>
                      <span className="text-xs text-[#A78BFA]">Campaign Typography</span>
                    </div>
                    <div className="flex justify-between items-baseline gap-4">
                      <span className="text-sm font-medium text-[#FAF5FF]">3D Brand Monoliths</span>
                      <span className="text-xs text-[#A78BFA]">WebGL & Flagship Motion</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(aethelProject, 1)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#19102E] hover:bg-[#241742] text-[#FAF5FF] border border-[#3B2667] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Box className="w-4 h-4 text-[#C084FC]" />
                  Inspect 3D Brand Monolith in Lightbox
                </button>
              </div>
            </RevealContainer>
          )}

          {/* Pillar 2: Anime Creation & Character Development */}
          {activePillar === 'anime' && (
            <RevealContainer immediate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-[#2E1E4F] bg-[#10091F] overflow-hidden flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#2E1E4F] bg-[#140B26]">
                  <span className="text-xs font-mono text-[#C4B5FD]">
                    Production Cel C042 · Kurogane Pilot
                  </span>
                  <div className="flex items-center gap-1 p-0.5 bg-[#19102E] border border-[#2E1E4F] rounded-md">
                    {(
                      [
                        { id: 'composite', label: 'Final Composite' },
                        { id: 'linework', label: 'Genga Linework' },
                        { id: 'ember', label: 'Ember VFX Loop' },
                      ] as { id: AnimePass; label: string }[]
                    ).map((pass) => (
                      <button
                        key={pass.id}
                        type="button"
                        onClick={() => setAnimePass(pass.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                          animePass === pass.id
                            ? 'bg-[#9333EA] text-white'
                            : 'text-[#C4B5FD] hover:text-[#FAF5FF]'
                        }`}
                      >
                        {pass.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative flex-1 min-h-[340px] bg-[#07040F]">
                  {animePass === 'ember' ? (
                    <ProceduralMotionCanvas preset="anime_embers" isPlaying={true} fps={24} />
                  ) : (
                    <img
                      src="/src/assets/images/bento_anime_character_1796575594483.jpg"
                      alt="Kurogane Ember Ronin hand-drawn anime keyframe illustration"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover transition-all duration-300 ${
                        animePass === 'linework' ? 'grayscale contrast-150 brightness-110' : ''
                      }`}
                    />
                  )}
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 pointer-events-none">
                    <span className="px-3 py-1.5 rounded-md bg-[#07040F]/90 border border-[#3B2667] text-xs font-mono text-[#FAF5FF]">
                      {animePass === 'composite'
                        ? 'Pass 03 · 24fps Cel + Halation Composite'
                        : animePass === 'linework'
                          ? 'Pass 01 · Raw Ink Genga & Shadow Callouts'
                          : 'Pass 02 · Procedural Ember & Slash Timing'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#2E1E4F] bg-[#10091F] p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#C084FC] mb-2">
                      Anime Creation & Character Development
                    </p>
                    <h3 className="text-2xl font-bold text-[#FAF5FF] tracking-tight">
                      Character Bibles, Keyframe Genga & Theatrical Cel Compositing
                    </h3>
                    <p className="mt-3 text-sm text-[#C4B5FD] leading-relaxed">
                      From silhouette exploration and costume engineering to expressive facial turnarounds and action sakuga cuts on twos, every original character is built for narrative weight and studio-ready animation pipelines.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#19102E] border border-[#2E1E4F] space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#A78BFA]">Subject ID</span>
                      <span className="font-mono text-[#D8B4FE]">Kurogane · Unit 042</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#A78BFA]">Silhouette Language</span>
                      <span className="text-[#FAF5FF]">Asymmetric Haori + Dual Blades</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#A78BFA]">Animation Cadence</span>
                      <span className="font-mono text-[#FAF5FF]">24fps · Held Smears on Impact</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs text-[#E9D5FF]">
                    <div className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#C084FC] shrink-0" />
                      <span>Multi-angle character turnarounds & 12-pose expression sheets</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#C084FC] shrink-0" />
                      <span>Hand-drawn impact frames, cloth dynamics & atmospheric compositing</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(kuroganeProject, 0)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] text-white rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
                >
                  Open Full Anime Pilot Case
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </RevealContainer>
          )}

          {/* Pillar 3: 2D & 3D Animation */}
          {activePillar === 'animation3d' && (
            <RevealContainer immediate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-[#2E1E4F] bg-[#10091F] overflow-hidden min-h-[420px] relative">
                <ThreeObjectViewer
                  modelId="origami_crane"
                  title="Chrono Origami — Live Interactive 3D Rig"
                  className="w-full h-[460px]"
                />
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#2E1E4F] bg-[#10091F] p-7 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-medium text-[#C084FC] mb-2">
                      2D & 3D Animation
                    </p>
                    <h3 className="text-2xl font-bold text-[#FAF5FF] tracking-tight">
                      Articulated Rigs, Hard-Surface Look-Dev & Real-Time WebGL
                    </h3>
                    <p className="mt-3 text-sm text-[#C4B5FD] leading-relaxed">
                      Drag directly inside the live 3D viewport to inspect the multi-part biomechanical crane rig. Toggle between PBR obsidian/amethyst shaders, matte clay topology, and wireframe meshes in real time.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#2E1E4F] space-y-3 text-xs">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#A78BFA]">2D Pipeline</span>
                      <span className="text-[#FAF5FF] text-right">Frame-by-frame Cel & Spine 2D Mesh</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#A78BFA]">3D Pipeline</span>
                      <span className="text-[#FAF5FF] text-right">Sub-D Modeling, IK Rigging & Octane</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#A78BFA]">Interactive Delivery</span>
                      <span className="text-[#FAF5FF] text-right">Three.js WebGL & 60fps Master Loops</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(craneProject, 1)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold bg-[#19102E] hover:bg-[#241742] text-[#FAF5FF] border border-[#3B2667] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-4 h-4 text-[#C084FC]" />
                    View 4K Beauty Render
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProject(craneProject, 0)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] text-white rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
                  >
                    Fullscreen 3D Lightbox
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </RevealContainer>
          )}
        </div>
      </section>

      {/* PART B: Video Editing, Motion Graphics, UGC Production & Commercial Advertisements */}
      <section id="motion" className="relative py-24 sm:py-28 border-b border-[#2E1E4F] overflow-hidden">
        <div
          className="pointer-events-none absolute top-1/3 right-0 w-[640px] h-[420px] rounded-full bg-[#9333EA]/12 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10 space-y-20">
          <div>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#C084FC] mb-3">
                  Video Editing, Motion Graphics & Commercial Cinema
                </p>
                <KineticHeading
                  text="Commercial Advertisements & Rhythm-Driven Motion Graphics"
                  as="h2"
                  accentWord="Commercial"
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF5FF] leading-[1.08]"
                />
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(auraProject, 0)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#19102E] hover:bg-[#241742] text-[#FAF5FF] border border-[#3B2667] rounded-lg transition-colors self-start lg:self-end whitespace-nowrap shrink-0"
              >
                Explore Aura GT Commercial Case
                <ArrowUpRight className="w-4 h-4 text-[#C084FC]" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <RevealContainer className="lg:col-span-6 rounded-2xl border border-[#2E1E4F] bg-[#10091F] overflow-hidden flex flex-col">
                <ParallaxLayer speed={0.07} className="relative h-72 sm:h-80">
                  <img
                    src="/src/assets/images/bento_commercial_ad_1796575597223.jpg"
                    alt="Aura GT Electric nocturnal commercial film still"
                    referrerPolicy="no-referrer"
                    className="w-full h-[118%] -mt-[9%] object-cover"
                  />
                </ParallaxLayer>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-4 border-t border-[#2E1E4F]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#C4B5FD] mb-1.5">
                      <span className="text-[#C084FC] font-medium">Commercial Film</span>
                      <span aria-hidden="true">·</span>
                      <span>Aura Mobility Europe</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#FAF5FF]">
                      Aura GT — Broadcast & Paid-Social Launch
                    </h3>
                    <p className="mt-2 text-sm text-[#C4B5FD] leading-relaxed">
                      Full-funnel commercial production combining anamorphic location cinematography, 3D lighting extensions, and 6 high-velocity cutdowns tailored for YouTube, Meta, and cinema pre-roll.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#2E1E4F] grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-lg font-bold font-mono tabular-nums text-[#FAF5FF]">18.6M</div>
                      <div className="text-xs text-[#A78BFA]">Verified Campaign Impressions</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold font-mono tabular-nums text-[#C084FC]">-41%</div>
                      <div className="text-xs text-[#A78BFA]">Cost-Per-Lead vs. Prior Launch</div>
                    </div>
                  </div>
                </div>
              </RevealContainer>

              <RevealContainer delayMs={90} className="lg:col-span-6 rounded-2xl border border-[#2E1E4F] bg-[#10091F] overflow-hidden flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[#2E1E4F] bg-[#140B26]">
                  <span className="text-xs font-medium text-[#FAF5FF]">
                    Interactive Motion Reel Player
                  </span>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: 'commercial_sweep', label: 'Commercial Cut' },
                        { id: 'motion_type', label: 'Kinetic Type' },
                        { id: 'brand_monolith', label: 'Brand Stinger' },
                      ] as { id: MotionPreset; label: string }[]
                    ).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setReelPreset(item.id)}
                        className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                          reelPreset === item.id
                            ? 'bg-[#9333EA] text-white'
                            : 'text-[#C4B5FD] hover:text-[#FAF5FF]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative flex-1 min-h-[280px] bg-[#07040F]">
                  <ProceduralMotionCanvas
                    preset={reelPreset}
                    isPlaying={reelPlaying}
                    fps={60}
                    onTimeUpdate={(p, tc) => {
                      setReelProgress(p);
                      setReelTimecode(tc);
                    }}
                    seekProgress={reelSeek}
                  />
                </div>

                <div className="px-5 py-3.5 bg-[#140B26] border-t border-[#2E1E4F] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setReelPlaying((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#9333EA] hover:bg-[#A855F7] text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      {reelPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {reelPlaying ? 'Pause' : 'Play'}
                    </button>
                    <span className="text-xs font-mono tabular-nums text-[#E9D5FF]">
                      {reelTimecode}
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={1000}
                    value={Math.round(reelProgress * 1000)}
                    aria-label="Scrub motion reel"
                    onChange={(e) => setReelSeek(Number(e.target.value) / 1000)}
                    className="flex-1 max-w-xs accent-[#A855F7] cursor-pointer h-1.5 bg-[#2E1E4F] rounded-lg"
                  />

                  <span className="text-xs font-mono text-[#A78BFA] hidden sm:inline">60 fps</span>
                </div>
              </RevealContainer>
            </div>
          </div>

          {/* UGC Video Production Showcase */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#C084FC] mb-2">
                  UGC Video Production · 9:16 Mobile-First
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#FAF5FF]">
                  High-Retention Creator Reels Engineered for Paid Social
                </h3>
                <p className="mt-2.5 text-sm text-[#C4B5FD] leading-relaxed">
                  Scripted, shot, and edited around sub-3-second visual hooks, ASMR sound design, and editorial kinetic captions that blend organically into mobile feeds while driving measurable conversion lift.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectProject(ugcProject, 0)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#19102E] hover:bg-[#241742] text-[#FAF5FF] border border-[#3B2667] rounded-lg transition-colors self-start md:self-end whitespace-nowrap shrink-0"
              >
                Inspect UGC Retention Breakdown
                <ArrowUpRight className="w-4 h-4 text-[#C084FC]" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {UGC_CAMPAIGNS.map((ugc, idx) => {
                const isSelected = activeUgcId === ugc.id;
                return (
                  <RevealContainer key={ugc.id} delayMs={idx * 70}>
                    <div
                      onClick={() => setActiveUgcId(ugc.id)}
                      className={`rounded-2xl border bg-[#10091F] overflow-hidden flex flex-col transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#C084FC] shadow-[0_0_32px_rgba(168,85,247,0.28)]'
                          : 'border-[#2E1E4F] hover:border-[#7E22CE]'
                      }`}
                    >
                      <div className="relative aspect-[9/12] bg-[#07040F] overflow-hidden">
                        <ProceduralMotionCanvas
                          preset={ugc.preset}
                          isPlaying={isSelected}
                          fps={60}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#07040F]/90 via-transparent to-[#1E0B3B]/35 pointer-events-none" />
                        <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs">
                          <span className="font-medium text-[#C084FC]">{ugc.brand}</span>
                          <span className="font-mono tabular-nums text-[#E9D5FF]">{ugc.duration}</span>
                        </div>

                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                          <div>
                            <div className="text-[11px] font-mono text-[#C4B5FD] mb-1">
                              Hook · {ugc.hookTimestamp}
                            </div>
                            <h4 className="text-base font-bold text-[#FAF5FF]">{ugc.title}</h4>
                          </div>
                          <span className="w-9 h-9 rounded-lg bg-[#19102E]/90 border border-[#3B2667] flex items-center justify-center shrink-0">
                            {isSelected ? (
                              <Pause className="w-4 h-4 text-[#C084FC]" />
                            ) : (
                              <Play className="w-4 h-4 text-[#FAF5FF]" />
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-4">
                        <p className="text-xs text-[#C4B5FD] leading-relaxed">{ugc.hookScript}</p>
                        <div className="pt-3 border-t border-[#2E1E4F] flex items-center justify-between gap-2 text-xs">
                          <span className="text-[#E9D5FF] font-medium tabular-nums">
                            {ugc.retentionMetric}
                          </span>
                          <span className="text-[#C084FC] font-semibold tabular-nums">
                            {ugc.conversionOutcome}
                          </span>
                        </div>
                      </div>
                    </div>
                  </RevealContainer>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
