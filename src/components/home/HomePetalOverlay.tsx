'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './HomePetalOverlay.module.css';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftAmp: number;
  driftFreq: number;
  driftPhase: number;
  angle: number;
  spin: number;
  tiltPhase: number;
  tiltSpeed: number;
  opacity: number;
  color: string;
  blurred: boolean;
}

const IVORY = '250, 249, 245';
const BLUSH = '235, 207, 206';
const CHAMPAGNE = '198, 166, 103';

function pickColor(index: number): string {
  if (index % 7 === 0) return CHAMPAGNE;
  return index % 2 === 0 ? IVORY : BLUSH;
}

function createPetal(width: number, height: number, index: number, randomY: boolean): Petal {
  const blurred = index % 5 === 0;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -24 - Math.random() * 60,
    size: blurred ? 11 + Math.random() * 5 : 7 + Math.random() * 6,
    speedY: blurred ? 0.28 + Math.random() * 0.22 : 0.36 + Math.random() * 0.34,
    driftAmp: 0.25 + Math.random() * 0.45,
    driftFreq: 0.004 + Math.random() * 0.005,
    driftPhase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.012,
    tiltPhase: Math.random() * Math.PI * 2,
    tiltSpeed: 0.015 + Math.random() * 0.018,
    opacity: blurred ? 0.24 + Math.random() * 0.16 : 0.4 + Math.random() * 0.28,
    color: pickColor(index),
    blurred,
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Petal) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  const scaleX = 0.55 + 0.45 * Math.cos(p.tiltPhase);
  ctx.scale(scaleX, 1);

  if (p.blurred) {
    ctx.shadowColor = `rgba(${p.color}, ${p.opacity * 0.7})`;
    ctx.shadowBlur = 6;
  }

  ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
  ctx.beginPath();
  const s = p.size;
  ctx.moveTo(0, -s);
  ctx.bezierCurveTo(s * 0.85, -s * 0.65, s * 0.9, s * 0.45, 0, s * 0.9);
  ctx.bezierCurveTo(-s * 0.9, s * 0.45, -s * 0.85, -s * 0.65, 0, -s);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function HomePetalOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setReducedMotion(mq.matches);
    syncMotion();
    mq.addEventListener('change', syncMotion);
    return () => mq.removeEventListener('change', syncMotion);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let paused = document.hidden;

    const getCount = (w: number) => (w < 900 ? 7 : 14);
    let petals: Petal[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getCount(width);
      if (petals.length !== targetCount) {
        petals = Array.from({ length: targetCount }, (_, i) =>
          createPetal(width, height, i, true)
        );
      }
    };

    resize();

    let tick = 0;
    const frame = () => {
      if (!paused) {
        tick += 1;
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < petals.length; i += 1) {
          const p = petals[i]!;
          p.y += p.speedY;
          p.x += Math.sin(tick * p.driftFreq + p.driftPhase) * p.driftAmp;
          p.angle += p.spin;
          p.tiltPhase += p.tiltSpeed;

          if (p.y > height + 24) {
            petals[i] = createPetal(width, height, i, false);
          } else if (p.x > width + 24) {
            p.x = -20;
          } else if (p.x < -24) {
            p.x = width + 20;
          }
          drawPetal(ctx, petals[i]!);
        }
      }
      rafId = window.requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      paused = document.hidden;
    };

    rafId = window.requestAnimationFrame(frame);
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return null;
  }

  return (
    <div className={styles.overlay} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
