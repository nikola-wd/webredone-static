'use client';

import { type FC, useEffect, useRef } from 'react';
import noise from 'perlin.js';

interface AnimatedCanvasGridProps {
  /** rgb triplet, e.g. "255, 255, 255" */
  color?: string;
  /** spacing between dots in px — smaller = denser field */
  resolution?: number;
  className?: string;
}

/**
 * Signature Web Redone hero element: a field of dots driven by Perlin noise,
 * each rotating and fading with the flow. Adapted for the 2026 redesign with
 * crisp DPR rendering, noise-scaled dot sizes for depth, and a static
 * fallback when the visitor prefers reduced motion.
 */
export const AnimatedCanvasGrid: FC<AnimatedCanvasGridProps> = ({
  color = '255, 255, 255',
  resolution = 28,
  className = 'pointer-events-none absolute inset-0 z-0 h-full w-full opacity-60',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const parent = canvas.parentElement;
    const ctx = canvas.getContext('2d');
    if (!ctx || !parent) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let width = 0;
    let height = 0;

    const sizeCanvas = () => {
      width = parent.scrollWidth;
      height = parent.scrollHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    noise.seed(Math.random() * 256);

    const speed = 0.0011;
    const incN = 0.044;
    const inflate = 174;
    let zInc = 0;

    const drawNoise = () => {
      let xOff = 0;
      for (let x = -inflate; x <= width + inflate; x += resolution) {
        let yOff = 0;
        for (let y = 0; y <= height + inflate; y += resolution) {
          const n = noise.simplex3(xOff, yOff, zInc);
          const r = 1.1 + (n + 1) * 1.15; // 1.1 → 3.4px, depth via noise
          ctx.save();
          ctx.translate(x + inflate, y + inflate);
          ctx.rotate(n * (Math.PI * 0.25));
          ctx.beginPath();
          ctx.fillStyle = `rgba(${color}, ${Math.max(0, n)})`;
          ctx.arc(-inflate, -inflate, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          yOff += incN;
        }
        xOff += incN;
      }
      zInc += speed;
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      drawNoise();
    };

    // Repaint the (static) frame on resize so reduced-motion users don't end
    // up with a blank canvas after a viewport / orientation change.
    const onResize = () => {
      sizeCanvas();
      render();
    };

    sizeCanvas();
    render();
    window.addEventListener('resize', onResize);

    let raf = 0;
    if (!reduce) {
      const animate = () => {
        render();
        raf = requestAnimationFrame(animate);
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [color, resolution]);

  return <canvas ref={canvasRef} className={className} id="noise-canvas" />;
};
