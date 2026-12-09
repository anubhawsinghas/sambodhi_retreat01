'use client';

import { useEffect, useRef } from 'react';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import styles from './CustomCursor.module.css';

type CursorMode = 'default' | 'pointer' | 'view' | 'image-label';

interface CursorState {
  mode: CursorMode;
  label: string;
}

const BURST_COLORS = ['#c6a667', '#faf9f5', '#cfd3bd', '#a98a4a'] as const;
const PARTICLE_COUNT = 16;

function getCursorState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) return { mode: 'default', label: '' };
  if (target.closest('[data-cursor="view"]')) {
    return { mode: 'view', label: 'VIEW' };
  }
  const labeledEl = target.closest('[data-cursor-label]');
  if (labeledEl) {
    const label = labeledEl.getAttribute('data-cursor-label')?.trim() ?? '';
    if (label) return { mode: 'image-label', label };
  }
  if (target.closest('a, button, [role="button"], input, select, textarea')) {
    return { mode: 'pointer', label: '' };
  }
  return { mode: 'default', label: '' };
}

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion() ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    const ringEl = ringRef.current;
    const labelEl = labelRef.current;
    const dotEl = dotRef.current;
    if (!ringEl || !labelEl || !dotEl) return;

    const { gsap } = getGsapPlugins();
    let visible = false;
    let currentMode: CursorMode = 'default';
    let currentLabel = '';
    const activeBursts = new Set<HTMLDivElement>();

    document.documentElement.classList.add('custom-cursor-active');

    let onPointerMove: ((e: PointerEvent) => void) | undefined;
    let onPointerDown: ((e: PointerEvent) => void) | undefined;
    let onMouseLeave: (() => void) | undefined;
    let onMouseOver: ((e: MouseEvent) => void) | undefined;
    let onMouseOut: ((e: MouseEvent) => void) | undefined;

    const ctx = gsap.context(() => {
      gsap.set([ringEl, dotEl], {
        xPercent: -50,
        yPercent: -50,
        autoAlpha: 0,
      });
      gsap.set(labelEl, { autoAlpha: 0 });

      const ringX = gsap.quickTo(ringEl, 'x', {
        duration: 0.28,
        ease: 'power3.out',
      });
      const ringY = gsap.quickTo(ringEl, 'y', {
        duration: 0.28,
        ease: 'power3.out',
      });
      const dotX = gsap.quickTo(dotEl, 'x', {
        duration: 0.08,
        ease: 'power2.out',
      });
      const dotY = gsap.quickTo(dotEl, 'y', {
        duration: 0.08,
        ease: 'power2.out',
      });

      const applyState = (nextState: CursorState) => {
        const { mode: nextMode, label: nextLabel } = nextState;
        if (nextMode === currentMode && nextLabel === currentLabel) return;
        currentMode = nextMode;
        currentLabel = nextLabel;

        if (nextMode === 'view') {
          ringEl.classList.remove(styles.ringGlass ?? '');
          labelEl.textContent = 'VIEW';
          gsap.to(ringEl, {
            width: 72,
            minWidth: 0,
            height: 72,
            paddingLeft: 0,
            paddingRight: 0,
            borderRadius: '50%',
            backgroundColor: '#17291e',
            borderColor: '#c6a667',
            duration: 0.26,
            ease: 'power3.out',
            overwrite: 'auto',
          });
          gsap.to(labelEl, {
            autoAlpha: 1,
            duration: 0.18,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          gsap.to(dotEl, {
            scale: 0,
            autoAlpha: 0,
            duration: 0.18,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        } else if (nextMode === 'image-label') {
          ringEl.classList.add(styles.ringGlass ?? '');
          labelEl.textContent = nextLabel;
          gsap.to(ringEl, {
            width: 'auto',
            minWidth: 96,
            height: 38,
            paddingLeft: 16,
            paddingRight: 16,
            borderRadius: 6,
            backgroundColor: 'rgba(23, 41, 30, 0.58)',
            borderColor: 'rgba(198, 166, 103, 0.72)',
            duration: 0.24,
            ease: 'power3.out',
            overwrite: 'auto',
          });
          gsap.to(labelEl, {
            autoAlpha: 1,
            duration: 0.16,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          gsap.to(dotEl, {
            scale: 0,
            autoAlpha: 0,
            duration: 0.16,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        } else if (nextMode === 'pointer') {
          ringEl.classList.remove(styles.ringGlass ?? '');
          gsap.to(ringEl, {
            width: 48,
            minWidth: 0,
            height: 48,
            paddingLeft: 0,
            paddingRight: 0,
            borderRadius: '50%',
            backgroundColor: 'rgba(198, 166, 103, 0.16)',
            borderColor: 'rgba(198, 166, 103, 0.92)',
            duration: 0.24,
            ease: 'power3.out',
            overwrite: 'auto',
          });
          gsap.to(labelEl, {
            autoAlpha: 0,
            duration: 0.14,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          gsap.to(dotEl, {
            scale: 0.5,
            autoAlpha: 1,
            duration: 0.2,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        } else {
          ringEl.classList.remove(styles.ringGlass ?? '');
          gsap.to(ringEl, {
            width: 34,
            minWidth: 0,
            height: 34,
            paddingLeft: 0,
            paddingRight: 0,
            borderRadius: '50%',
            backgroundColor: 'rgba(23, 41, 30, 0)',
            borderColor: 'rgba(198, 166, 103, 0.78)',
            duration: 0.24,
            ease: 'power3.out',
            overwrite: 'auto',
          });
          gsap.to(labelEl, {
            autoAlpha: 0,
            duration: 0.14,
            ease: 'power2.out',
            overwrite: 'auto',
          });
          gsap.to(dotEl, {
            scale: 1,
            autoAlpha: 1,
            duration: 0.2,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }
      };

      onPointerMove = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.set([ringEl, dotEl], { x: e.clientX, y: e.clientY });
          gsap.to([ringEl, dotEl], {
            autoAlpha: 1,
            duration: 0.2,
            ease: 'power2.out',
          });
        } else {
          ringX(e.clientX);
          ringY(e.clientY);
          dotX(e.clientX);
          dotY(e.clientY);
        }
      };

      onMouseLeave = () => {
        if (!visible) return;
        visible = false;
        gsap.to([ringEl, dotEl], {
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };

      onMouseOver = (e: MouseEvent) => {
        applyState(getCursorState(e.target));
      };

      onMouseOut = (e: MouseEvent) => {
        applyState(getCursorState(e.relatedTarget));
      };

      onPointerDown = (e: PointerEvent) => {
        const burstEl = document.createElement('div');
        burstEl.setAttribute('aria-hidden', 'true');
        burstEl.style.position = 'fixed';
        burstEl.style.left = `${e.clientX}px`;
        burstEl.style.top = `${e.clientY}px`;
        burstEl.style.width = '0px';
        burstEl.style.height = '0px';
        burstEl.style.pointerEvents = 'none';
        burstEl.style.zIndex = '9998';

        const shockwaveEl = document.createElement('div');
        shockwaveEl.style.position = 'absolute';
        shockwaveEl.style.left = '-18px';
        shockwaveEl.style.top = '-18px';
        shockwaveEl.style.width = '36px';
        shockwaveEl.style.height = '36px';
        shockwaveEl.style.borderRadius = '50%';
        shockwaveEl.style.border = '1.5px solid #c6a667';
        shockwaveEl.style.pointerEvents = 'none';
        burstEl.appendChild(shockwaveEl);

        const particles: {
          el: HTMLDivElement;
          tx: number;
          ty: number;
          duration: number;
        }[] = [];

        for (let i = 0; i < PARTICLE_COUNT; i++) {
          const isStreak = i % 2 === 1;
          const color = BURST_COLORS[i % BURST_COLORS.length]!;
          const angle =
            (i / PARTICLE_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.24;
          const dist = 34 + Math.random() * 44;
          const tx = Math.cos(angle) * dist;
          const ty = Math.sin(angle) * dist + 12;
          const duration = 0.52 + Math.random() * 0.2;

          const pEl = document.createElement('div');
          pEl.style.position = 'absolute';
          pEl.style.pointerEvents = 'none';
          pEl.style.backgroundColor = color;

          if (isStreak) {
            pEl.style.left = '-6px';
            pEl.style.top = '-1px';
            pEl.style.width = '12px';
            pEl.style.height = '2px';
            pEl.style.borderRadius = '999px';
            pEl.style.transform = `rotate(${(angle * 180) / Math.PI}deg)`;
          } else {
            pEl.style.left = '-2.5px';
            pEl.style.top = '-2.5px';
            pEl.style.width = '5px';
            pEl.style.height = '5px';
            pEl.style.borderRadius = '50%';
          }

          burstEl.appendChild(pEl);
          particles.push({ el: pEl, tx, ty, duration });
        }

        document.body.appendChild(burstEl);
        activeBursts.add(burstEl);

        const tl = gsap.timeline({
          onComplete: () => {
            activeBursts.delete(burstEl);
            burstEl.remove();
          },
        });

        tl.fromTo(
          shockwaveEl,
          { scale: 0.2, opacity: 0.85 },
          { scale: 1.9, opacity: 0, duration: 0.48, ease: 'power2.out' },
          0
        );

        particles.forEach(({ el, tx, ty, duration }) => {
          tl.fromTo(
            el,
            { x: 0, y: 0, scale: 1, opacity: 1 },
            {
              x: tx,
              y: ty,
              scale: 0,
              opacity: 0,
              duration,
              ease: 'power3.out',
            },
            0
          );
        });
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      document.addEventListener('mouseleave', onMouseLeave);
      document.addEventListener('mouseover', onMouseOver, { passive: true });
      document.addEventListener('mouseout', onMouseOut, { passive: true });
    });

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      if (onPointerMove) window.removeEventListener('pointermove', onPointerMove);
      if (onPointerDown) window.removeEventListener('pointerdown', onPointerDown);
      if (onMouseLeave) document.removeEventListener('mouseleave', onMouseLeave);
      if (onMouseOver) document.removeEventListener('mouseover', onMouseOver);
      if (onMouseOut) document.removeEventListener('mouseout', onMouseOut);
      activeBursts.forEach((el) => el.remove());
      activeBursts.clear();
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className={styles.ring} aria-hidden="true">
        <span ref={labelRef} className={styles.label}>
          VIEW
        </span>
      </div>
      <div ref={dotRef} className={styles.dot} aria-hidden="true" />
    </>
  );
}
