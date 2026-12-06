import React, { useEffect, useRef, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

interface KineticHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  immediate?: boolean;
  staggerMs?: number;
  accentWord?: string;
}

/**
 * Kinetic Typography Reveal: masks words cleanly and animates strictly via
 * GPU-composited transform + opacity with cubic-bezier(0.16, 1, 0.3, 1).
 */
export const KineticHeading: React.FC<KineticHeadingProps> = ({
  text,
  as = 'h2',
  className = '',
  immediate = false,
  staggerMs = 42,
  accentWord,
}) => {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(' ');
  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,:—]/g, '');
        const isAccent = accentWord && cleanWord.toLowerCase() === accentWord.toLowerCase();
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span className="kinetic-mask">
              <span
                className={`kinetic-word ${isAccent ? 'text-[#C084FC] drop-shadow-[0_0_24px_rgba(168,85,247,0.45)]' : ''}`}
                data-visible={visible ? 'true' : 'false'}
                style={{ transitionDelay: `${idx * staggerMs}ms` }}
              >
                {word}
              </span>
            </span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};

interface RevealContainerProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
}

/**
 * Project Container Entrance: IntersectionObserver-triggered fade + subtle vertical
 * settle (translate3d + opacity only, zero layout thrashing).
 */
export const RevealContainer: React.FC<RevealContainerProps> = ({
  children,
  className = '',
  delayMs = 0,
  immediate = false,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(immediate);

  useEffect(() => {
    if (immediate) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={`reveal-container ${className}`}
      data-visible={visible ? 'true' : 'false'}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // subtle range like -0.12 to 0.12
  className?: string;
}

/**
 * Cinematic Parallax Layer: requestAnimationFrame scroll listener driving
 * GPU-composited translate3d transforms without layout geometry mutation.
 */
export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  children,
  speed = 0.08,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let ticking = false;

    const update = () => {
      ticking = false;
      const container = containerRef.current;
      const target = targetRef.current;
      if (!container || !target) return;

      const rect = container.getBoundingClientRect();
      const viewportCenter = window.innerHeight * 0.5;
      const elementCenter = rect.top + rect.height * 0.5;
      const delta = elementCenter - viewportCenter;
      const offset = Math.max(-44, Math.min(44, delta * speed));
      target.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed, reducedMotion]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <div
        ref={targetRef}
        className="w-full h-full will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        {children}
      </div>
    </div>
  );
};

interface MarqueeRibbonProps {
  items: string[];
}

export const MarqueeRibbon: React.FC<MarqueeRibbonProps> = ({ items }) => {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="w-full border-y border-[#2E1E4F] bg-[#0D071A] py-3.5 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="marquee-track flex items-center gap-8 text-xs font-medium tracking-wider text-[#C4B5FD]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8 whitespace-nowrap shrink-0">
            <span>{item}</span>
            <span className="text-[#C084FC]">·</span>
          </div>
        ))}
      </div>
    </div>
  );
};
