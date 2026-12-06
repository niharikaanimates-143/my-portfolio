import React, { useState } from 'react';
import { ArrowUpRight, Box, Film, Play } from 'lucide-react';
import {
  DISCIPLINE_FILTERS,
  DisciplineId,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from '../data/portfolioData';
import { KineticHeading, RevealContainer } from './MotionPrimitives';
import { ProceduralMotionCanvas } from './ProceduralMotionCanvas';

interface BentoShowcaseProps {
  onSelectProject: (project: PortfolioProject, initialSlideIndex?: number) => void;
}

export const BentoShowcase: React.FC<BentoShowcaseProps> = ({ onSelectProject }) => {
  const [activeFilter, setActiveFilter] = useState<DisciplineId>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeFilter === 'all'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.discipline === activeFilter);

  return (
    <section
      id="showcase"
      className="relative py-24 sm:py-28 border-b border-[#2E1E4F] overflow-hidden"
    >
      {/* Subtle radiant purple ambient wash */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full bg-[#7E22CE]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#C084FC] mb-3">
              Selected Projects · 2025–2026
            </p>
            <KineticHeading
              text="Featured Works & Interactive Showcase"
              as="h2"
              accentWord="Interactive"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#FAF5FF] leading-[1.08]"
            />
            <p className="mt-4 text-sm sm:text-base text-[#C4B5FD] leading-relaxed max-w-xl">
              Click any production tile to launch the fullscreen cinema lightbox—inspect keyframe stills, scrub auto-playing motion cuts, or orbit real-time 3D rigs.
            </p>
          </div>

          {/* Interactive Filter Segmented Bar */}
          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#10091F] border border-[#2E1E4F] rounded-xl self-start lg:self-end"
            role="tablist"
            aria-label="Filter projects by creative discipline"
          >
            {DISCIPLINE_FILTERS.map((tab) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-gradient-to-r from-[#9333EA] to-[#A855F7] text-white radiant-glow-btn'
                      : 'text-[#C4B5FD] hover:text-[#FAF5FF] hover:bg-[#19102E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-[300px] sm:auto-rows-[330px] gap-5">
          {filteredProjects.map((project, index) => {
            const isLarge = activeFilter === 'all' && project.featuredSize === 'large';
            const isWide = activeFilter === 'all' && project.featuredSize === 'wide';

            const spanClasses = isLarge
              ? 'md:col-span-2 lg:col-span-2 lg:row-span-2'
              : isWide
                ? 'md:col-span-2 lg:col-span-2'
                : 'col-span-1';

            const hasImage = Boolean(project.coverImage && !failedImages[project.id]);
            const has3D = project.mediaSlides.some((s) => s.type === '3d');
            const hasMotion = project.mediaSlides.some((s) => s.type === 'motion');

            return (
              <RevealContainer
                key={project.id}
                delayMs={Math.min(index * 60, 240)}
                className={spanClasses}
              >
                <article
                  onClick={() => onSelectProject(project, 0)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProject(project, 0);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open ${project.title} in interactive lightbox`}
                  className="group relative w-full h-full rounded-2xl overflow-hidden bg-[#10091F] border border-[#2E1E4F] hover:border-[#A855F7] radiant-card-glow transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  {/* Visual Media Layer */}
                  {hasImage ? (
                    <img
                      src={project.coverImage}
                      alt={`${project.title} — ${project.disciplineLabel}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full">
                      <ProceduralMotionCanvas
                        preset={project.coverMotionPreset || 'showreel'}
                        isPlaying={true}
                        fps={60}
                      />
                    </div>
                  )}

                  {/* Measured Contrast Scrim (>= 4.5:1 text legibility) */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#07040F]/95 via-[#07040F]/45 to-[#1E0B3B]/20 pointer-events-none"
                    aria-hidden="true"
                  />

                  {/* Top Corner Media Capability Cues */}
                  <div className="absolute top-4 left-5 right-5 flex items-center justify-between gap-3 pointer-events-none">
                    <span className="text-xs font-mono text-[#E9D5FF] tracking-tight">
                      {project.durationOrScope}
                    </span>

                    <div className="flex items-center gap-3 text-xs text-[#FAF5FF]">
                      {has3D && (
                        <span className="inline-flex items-center gap-1 text-[#D8B4FE] font-medium">
                          <Box className="w-3.5 h-3.5" />
                          3D Rig
                        </span>
                      )}
                      {hasMotion && (
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Film className="w-3.5 h-3.5" />
                          Motion
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Bottom Editorial Caption & Action */}
                  <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4B5FD] mb-1.5">
                        <span className="text-[#C084FC] font-medium">
                          {project.disciplineLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.year}</span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-[#FAF5FF] tracking-tight truncate">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#E9D5FF] line-clamp-2 max-w-xl">
                        {project.summary}
                      </p>
                    </div>

                    <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#19102E]/90 border border-[#3B2667] text-[#FAF5FF] group-hover:bg-[#9333EA] group-hover:text-white group-hover:border-[#C084FC] transition-colors">
                      {hasMotion && !hasImage ? (
                        <Play className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </article>
              </RevealContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
};
