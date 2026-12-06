import React, { useCallback, useEffect, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Box,
  Film,
  Image as ImageIcon,
  ArrowUpRight,
} from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { ProceduralMotionCanvas } from './ProceduralMotionCanvas';
import { ThreeObjectViewer } from './ThreeObjectViewer';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  initialSlideIndex?: number;
  onClose: () => void;
  onBookSimilar: (disciplineLabel: string, projectTitle: string) => void;
}

export const ProjectLightbox: React.FC<ProjectLightboxProps> = ({
  project,
  initialSlideIndex = 0,
  onClose,
  onBookSimilar,
}) => {
  const [slideIndex, setSlideIndex] = useState(initialSlideIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [colorGrade, setColorGrade] = useState<'director' | 'raw' | 'noir'>('director');
  const [timecode, setTimecode] = useState('00:00:00:00');
  const [progress, setProgress] = useState(0);
  const [seekTarget, setSeekTarget] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSlideIndex(initialSlideIndex);
    setIsPlaying(true);
    setColorGrade('director');
    setSeekTarget(null);
  }, [project?.id, initialSlideIndex]);

  const slides = project?.mediaSlides ?? [];
  const activeSlide = slides[slideIndex] || slides[0];

  const handlePrev = useCallback(() => {
    if (slides.length <= 1) return;
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleNext = useCallback(() => {
    if (slides.length <= 1) return;
    setSlideIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
      else if (e.key === ' ' && activeSlide?.type === 'motion') {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, handlePrev, handleNext, activeSlide?.type]);

  const handleTimeUpdate = useCallback((p: number, tc: string) => {
    setProgress(p);
    setTimecode(tc);
  }, []);

  if (!project || !activeSlide) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04020A]/95 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} showcase modal`}
    >
      {/* Backdrop click closes */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[1380px] h-[92vh] bg-[#0D071A] border border-[#3B2667] rounded-2xl overflow-hidden flex flex-col lg:flex-row shadow-[0_0_60px_rgba(147,51,234,0.28)]">
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-30 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#19102E] hover:bg-[#2E1E4F] text-[#FAF5FF] border border-[#3B2667] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left / Main Stage Area */}
        <div className="relative flex-1 min-h-[340px] lg:min-h-0 flex flex-col bg-[#07040F] border-b lg:border-b-0 lg:border-r border-[#2E1E4F]">
          {/* Media Mode & Slide Switcher Bar */}
          <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#2E1E4F] bg-[#10091F]">
            <div className="flex items-center gap-2 overflow-x-auto pr-12 lg:pr-0">
              {slides.map((slide, idx) => {
                const active = idx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#9333EA] text-white radiant-glow-btn'
                        : 'bg-[#19102E] text-[#C4B5FD] hover:text-[#FAF5FF] border border-[#2E1E4F]'
                    }`}
                  >
                    {slide.type === '3d' && <Box className="w-3.5 h-3.5" />}
                    {slide.type === 'motion' && <Film className="w-3.5 h-3.5" />}
                    {slide.type === 'image' && <ImageIcon className="w-3.5 h-3.5" />}
                    {slide.label}
                  </button>
                );
              })}
            </div>

            {slides.length > 1 && (
              <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="p-1.5 rounded-md bg-[#19102E] hover:bg-[#2E1E4F] text-[#FAF5FF] border border-[#2E1E4F] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono tabular-nums text-[#C4B5FD] px-1.5">
                  {slideIndex + 1} / {slides.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="p-1.5 rounded-md bg-[#19102E] hover:bg-[#2E1E4F] text-[#FAF5FF] border border-[#2E1E4F] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Active Media Viewport */}
          <div key={activeSlide.id} className="relative flex-1 min-h-0 overflow-hidden lightbox-media-enter">
            {activeSlide.type === 'image' && activeSlide.imageUrl && !failedImages[activeSlide.id] ? (
              <div className="relative w-full h-full flex items-center justify-center bg-[#07040F] p-4 sm:p-8">
                <img
                  src={activeSlide.imageUrl}
                  alt={`${project.title} — ${activeSlide.label}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
                  }
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                />
              </div>
            ) : activeSlide.type === '3d' && activeSlide.threeModelId ? (
              <ThreeObjectViewer
                modelId={activeSlide.threeModelId}
                title={project.title}
                className="w-full h-full"
              />
            ) : (
              <div className="relative w-full h-full flex flex-col">
                <div className="relative flex-1 min-h-0">
                  <ProceduralMotionCanvas
                    preset={activeSlide.motionPreset || 'showreel'}
                    isPlaying={isPlaying}
                    fps={activeSlide.fps || 60}
                    colorGrade={colorGrade}
                    onTimeUpdate={handleTimeUpdate}
                    seekProgress={seekTarget}
                  />
                </div>

                {/* Motion Video Playback Scrubber Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 bg-[#10091F] border-t border-[#2E1E4F]">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#9333EA] hover:bg-[#A855F7] text-white rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {isPlaying ? 'Pause' : 'Play'}
                    </button>
                    <span className="text-xs font-mono tabular-nums text-[#FAF5FF]">
                      {timecode}
                    </span>
                    <span className="text-xs font-mono text-[#A78BFA]">
                      {activeSlide.fps || 60} fps
                    </span>
                  </div>

                  {/* Interactive Scrub Timeline */}
                  <div className="flex-1 min-w-[140px] max-w-md flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={1000}
                      value={Math.round(progress * 1000)}
                      aria-label="Scrub video timeline"
                      onChange={(e) => {
                        const val = Number(e.target.value) / 1000;
                        setSeekTarget(val);
                      }}
                      className="w-full accent-[#A855F7] cursor-pointer h-1.5 bg-[#2E1E4F] rounded-lg"
                    />
                  </div>

                  {/* Color Grade Look Toggle */}
                  <div className="flex items-center gap-1 p-0.5 bg-[#19102E] border border-[#2E1E4F] rounded-md">
                    {(
                      [
                        { id: 'director', label: 'Director Grade' },
                        { id: 'raw', label: 'Log C' },
                        { id: 'noir', label: '35mm Noir' },
                      ] as const
                    ).map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setColorGrade(g.id)}
                        className={`px-2 py-1 text-[11px] font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                          colorGrade === g.id
                            ? 'bg-[#3B2667] text-[#E9D5FF]'
                            : 'text-[#C4B5FD] hover:text-[#FAF5FF]'
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Caption Bar */}
          <div className="px-5 py-3 bg-[#10091F] border-t border-[#2E1E4F] flex items-center justify-between gap-4">
            <p className="text-xs text-[#C4B5FD] truncate">{activeSlide.caption}</p>
            <span className="text-[11px] font-mono text-[#A78BFA] whitespace-nowrap shrink-0">
              ESC to close
            </span>
          </div>
        </div>

        {/* Right Dossier Sidebar */}
        <aside className="w-full lg:w-[390px] shrink-0 overflow-y-auto bg-[#10091F] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#C4B5FD] mb-2">
                <span className="text-[#C084FC] font-medium">{project.disciplineLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{project.year}</span>
                <span aria-hidden="true">·</span>
                <span>{project.client}</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-[#FAF5FF] pr-8">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E9D5FF]">{project.summary}</p>
            </div>

            <div className="pt-5 border-t border-[#2E1E4F] space-y-2.5 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#A78BFA]">Role</span>
                <span className="text-[#FAF5FF] text-right font-medium">{project.role}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#A78BFA]">Format</span>
                <span className="text-[#FAF5FF] text-right font-mono">{project.durationOrScope}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#A78BFA]">Tools</span>
                <span className="text-[#E9D5FF] text-right">{project.tools.join(' · ')}</span>
              </div>
            </div>

            <div className="pt-5 border-t border-[#2E1E4F]">
              <h4 className="text-xs font-semibold text-[#FAF5FF] mb-2">Production & Craft Notes</h4>
              <p className="text-xs leading-relaxed text-[#C4B5FD]">{project.executionNotes}</p>
            </div>

            <div className="pt-5 border-t border-[#2E1E4F]">
              <h4 className="text-xs font-semibold text-[#FAF5FF] mb-2.5">Key Deliverables</h4>
              <ul className="space-y-1.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="text-xs text-[#E9D5FF] flex items-start gap-2">
                    <span className="text-[#C084FC] mt-0.5" aria-hidden="true">
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-[#19102E] border border-[#3B2667] rounded-xl">
              <div className="text-[11px] font-medium text-[#A78BFA] mb-1">Measured Outcome</div>
              <div className="text-sm font-medium text-[#FAF5FF]">{project.outcomeMetric}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onBookSimilar(project.disciplineLabel, project.title);
              onClose();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#9333EA] to-[#A855F7] hover:from-[#A855F7] hover:to-[#C084FC] rounded-lg transition-all radiant-glow-btn whitespace-nowrap shrink-0"
          >
            Commission Similar Work
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </aside>
      </div>
    </div>
  );
};
