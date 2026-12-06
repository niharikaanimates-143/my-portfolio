import React, { useEffect, useRef } from 'react';
import { MotionPreset } from '../data/portfolioData';
import { usePrefersReducedMotion } from './MotionPrimitives';

interface ProceduralMotionCanvasProps {
  preset: MotionPreset;
  isPlaying?: boolean;
  fps?: number;
  colorGrade?: 'director' | 'raw' | 'noir';
  className?: string;
  onTimeUpdate?: (progress: number, timecode: string) => void;
  seekProgress?: number | null;
}

/**
 * High-performance 60fps HTML5 Canvas motion-video renderer simulating real-time
 * animation reels, anime ember cel-shading, kinetic typography, and 9:16 UGC motion cuts
 * with zero external video dependencies.
 */
export const ProceduralMotionCanvas: React.FC<ProceduralMotionCanvasProps> = ({
  preset,
  isPlaying = true,
  fps = 60,
  colorGrade = 'director',
  className = '',
  onTimeUpdate,
  seekProgress = null,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef<number>(0);
  const reducedMotion = usePrefersReducedMotion();
  const loopDuration = 12; // 12-second seamless cinema loop

  useEffect(() => {
    if (seekProgress !== null && !Number.isNaN(seekProgress)) {
      timeRef.current = Math.max(0, Math.min(1, seekProgress)) * loopDuration;
    }
  }, [seekProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const formatTimecode = (sec: number) => {
      const clamped = sec % loopDuration;
      const wholeSec = Math.floor(clamped);
      const frame = Math.floor((clamped - wholeSec) * fps);
      const s = String(wholeSec).padStart(2, '0');
      const f = String(frame).padStart(2, '0');
      return `00:00:${s}:${f}`;
    };

    const drawFrame = (t: number) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width * dpr));
      const h = Math.max(180, Math.floor(rect.height * dpr));

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.save();
      ctx.clearRect(0, 0, w, h);

      // Base radiant violet-obsidian cinema canvas
      const bgGrad = ctx.createRadialGradient(
        w * (0.5 + Math.sin(t * 0.4) * 0.12),
        h * 0.45,
        w * 0.05,
        w * 0.5,
        h * 0.5,
        w * 0.85,
      );
      if (colorGrade === 'noir') {
        bgGrad.addColorStop(0, '#221836');
        bgGrad.addColorStop(1, '#07040F');
      } else if (colorGrade === 'raw') {
        bgGrad.addColorStop(0, '#1B1430');
        bgGrad.addColorStop(1, '#090514');
      } else {
        bgGrad.addColorStop(0, '#32145C');
        bgGrad.addColorStop(0.52, '#140929');
        bgGrad.addColorStop(1, '#06030E');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const accentColor = colorGrade === 'noir' ? '#E9D5FF' : '#C084FC';
      const secondaryColor = colorGrade === 'noir' ? '#8B5CF6' : '#E879F9';

      if (preset === 'anime_embers') {
        // Theatrical cel-shaded horizon & swirling violet-orchid embers
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.22)';
        ctx.lineWidth = 1.5 * dpr;
        for (let i = 0; i < 6; i++) {
          const yBase = h * (0.25 + i * 0.11);
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24 * dpr) {
            const wave = Math.sin(x * 0.005 + t * 1.4 + i) * 18 * dpr;
            if (x === 0) ctx.moveTo(x, yBase + wave);
            else ctx.lineTo(x, yBase + wave);
          }
          ctx.stroke();
        }

        // Dynamic ink slash arcs
        const slashPhase = (t * 0.7) % 1;
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(-0.35 + Math.sin(t * 0.6) * 0.15);
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = (3 + Math.sin(t * 3) * 1.5) * dpr;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(w, h) * 0.28, slashPhase * Math.PI * 2, slashPhase * Math.PI * 2 + 2.2);
        ctx.stroke();

        ctx.strokeStyle = secondaryColor;
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.arc(0, 0, Math.min(w, h) * 0.34, -slashPhase * Math.PI * 2, -slashPhase * Math.PI * 2 + 1.6);
        ctx.stroke();
        ctx.restore();

        // Swirling radiant violet ember particles
        for (let i = 0; i < 36; i++) {
          const seed = i * 137.5;
          const px = ((seed * 3.1 + t * (45 + (i % 5) * 14)) % (w + 60)) - 30;
          const py = h - (((seed * 2.3 + t * (32 + (i % 4) * 18)) % (h + 40)) - 20);
          const radius = (1.5 + (i % 4) * 0.9) * dpr;
          ctx.fillStyle = i % 3 === 0 ? secondaryColor : accentColor;
          ctx.globalAlpha = 0.35 + 0.5 * Math.abs(Math.sin(t * 2 + i));
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      } else if (preset === 'motion_type' || preset === 'brand_monolith') {
        // Precision editorial grid + kinetic typography animation
        const cols = 6;
        const rows = 4;
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.1)';
        ctx.lineWidth = 1 * dpr;
        for (let c = 1; c < cols; c++) {
          ctx.beginPath();
          ctx.moveTo((w / cols) * c, 0);
          ctx.lineTo((w / cols) * c, h);
          ctx.stroke();
        }
        for (let r = 1; r < rows; r++) {
          ctx.beginPath();
          ctx.moveTo(0, (h / rows) * r);
          ctx.lineTo(w, (h / rows) * r);
          ctx.stroke();
        }

        // Animated geometric rings & kinetic headline
        const pulse = Math.sin(t * 1.8) * 0.08 + 1;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2 * dpr;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.24 * pulse, t * 0.8, t * 0.8 + Math.PI * 1.45);
        ctx.stroke();

        const words =
          preset === 'brand_monolith'
            ? ['AETHEL', 'MONOLITH', 'IDENTITY']
            : ['FRAME', 'RHYTHM', 'KINETIC'];
        const activeIndex = Math.floor((t / 2) % words.length);
        const subProgress = (t % 2) / 2;
        const slideY = (subProgress < 0.2 ? (1 - subProgress * 5) * 28 * dpr : 0);

        ctx.fillStyle = '#FAF5FF';
        ctx.font = `700 ${Math.floor(Math.min(w, h) * 0.13)}px "Bricolage Grotesque", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(words[activeIndex], w * 0.5, h * 0.5 + slideY);

        ctx.fillStyle = accentColor;
        ctx.font = `500 ${Math.floor(11 * dpr)}px "JetBrains Mono", monospace`;
        ctx.fillText(
          `KEYFRAME EASING · BEZIER(0.16, 1.0, 0.3, 1.0)`,
          w * 0.5,
          h * 0.5 + Math.min(w, h) * 0.12,
        );
      } else if (preset === 'ugc_vertical') {
        // 9:16 mobile frame motion simulation with waveform & hook beat indicator
        const beat = Math.abs(Math.sin(t * 3.14));
        const cx = w * 0.5;
        const cy = h * 0.44;

        // Floating glass monolith product silhouette
        ctx.save();
        ctx.translate(cx, cy + Math.sin(t * 1.6) * 8 * dpr);
        ctx.rotate(Math.sin(t * 0.9) * 0.06);
        const boxW = w * 0.34;
        const boxH = h * 0.32;
        const bottleGrad = ctx.createLinearGradient(-boxW / 2, -boxH / 2, boxW / 2, boxH / 2);
        bottleGrad.addColorStop(0, 'rgba(168, 85, 247, 0.48)');
        bottleGrad.addColorStop(0.5, 'rgba(243, 232, 255, 0.18)');
        bottleGrad.addColorStop(1, 'rgba(232, 121, 249, 0.25)');
        ctx.fillStyle = bottleGrad;
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.78)';
        ctx.lineWidth = 1.5 * dpr;
        ctx.beginPath();
        ctx.roundRect(-boxW / 2, -boxH / 2, boxW, boxH, 14 * dpr);
        ctx.fill();
        ctx.stroke();

        // Cap detail
        ctx.fillStyle = '#19102E';
        ctx.strokeStyle = 'rgba(216, 180, 254, 0.35)';
        ctx.beginPath();
        ctx.roundRect(-boxW * 0.28, -boxH * 0.66, boxW * 0.56, boxH * 0.14, 6 * dpr);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Audio waveform bars along lower third
        const barCount = 24;
        const barAreaW = w * 0.72;
        const startX = (w - barAreaW) / 2;
        const barSpacing = barAreaW / barCount;
        for (let i = 0; i < barCount; i++) {
          const amp = (0.25 + 0.75 * Math.abs(Math.sin(t * 5 + i * 0.55))) * (0.7 + beat * 0.3);
          const bh = amp * h * 0.085;
          ctx.fillStyle = i % 4 === 0 ? accentColor : 'rgba(233, 213, 255, 0.45)';
          ctx.fillRect(
            startX + i * barSpacing,
            h * 0.76 - bh / 2,
            Math.max(2 * dpr, barSpacing * 0.45),
            bh,
          );
        }

        // Dynamic mobile hook caption line
        const captions = [
          '00:01 · Pattern-Interrupt Hook',
          '00:08 · Macro Texture Proof',
          '00:19 · Social Proof & Offer',
        ];
        const capIdx = Math.floor((t / 4) % captions.length);
        ctx.fillStyle = '#FAF5FF';
        ctx.font = `600 ${Math.floor(13 * dpr)}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(captions[capIdx], cx, h * 0.87);
      } else {
        // Commercial sweep & showreel kinetic perspective tunnel
        const rings = 14;
        const cx = w * 0.5;
        const cy = h * 0.5;
        for (let i = 0; i < rings; i++) {
          const depth = ((i / rings + t * 0.14) % 1);
          const scale = Math.pow(depth, 1.8);
          const rw = w * 0.92 * scale;
          const rh = h * 0.76 * scale;
          ctx.strokeStyle = i % 3 === 0 ? accentColor : 'rgba(216, 180, 254, 0.32)';
          ctx.globalAlpha = Math.sin(depth * Math.PI) * 0.82;
          ctx.lineWidth = (1 + scale * 1.8) * dpr;
          ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
        }
        ctx.globalAlpha = 1;

        // Anamorphic horizontal flare line
        const flareY = cy + Math.sin(t * 0.8) * h * 0.08;
        const flareGrad = ctx.createLinearGradient(0, flareY, w, flareY);
        flareGrad.addColorStop(0, 'rgba(168, 85, 247, 0)');
        flareGrad.addColorStop(0.5, 'rgba(192, 132, 252, 0.82)');
        flareGrad.addColorStop(1, 'rgba(168, 85, 247, 0)');
        ctx.fillStyle = flareGrad;
        ctx.fillRect(0, flareY - 1 * dpr, w, 2 * dpr);
      }

      // Subtle film grain / cinema letterbox guide marks
      ctx.strokeStyle = 'rgba(216, 180, 254, 0.22)';
      ctx.lineWidth = 1 * dpr;
      const m = 18 * dpr;
      const tick = 10 * dpr;
      // Top-left & bottom-right viewfinders
      ctx.beginPath();
      ctx.moveTo(m, m + tick);
      ctx.lineTo(m, m);
      ctx.lineTo(m + tick, m);
      ctx.moveTo(w - m - tick, h - m);
      ctx.lineTo(w - m, h - m);
      ctx.lineTo(w - m, h - m - tick);
      ctx.stroke();

      ctx.restore();
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (isPlaying && !reducedMotion) {
        timeRef.current = (timeRef.current + dt) % loopDuration;
      }

      drawFrame(timeRef.current);

      if (onTimeUpdate) {
        onTimeUpdate(timeRef.current / loopDuration, formatTimecode(timeRef.current));
      }

      if (isPlaying && !reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [preset, isPlaying, fps, colorGrade, reducedMotion, onTimeUpdate]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full block ${className}`}
      aria-label={`Interactive motion preview for ${preset}`}
    />
  );
};
