'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PARTNERS, type PartnerItem } from '../data/siteData';

const CARD_WIDTH_STEP = 256; // card width (232px) + gap (24px)

interface LogoSliderProps {
  items?: PartnerItem[];
  ariaLabel?: string;
  speedPxPerSec?: number;
  direction?: 'left' | 'right';
  edgeFade?: 'muted' | 'white';
}

export function LogoSlider({
  items = PARTNERS,
  ariaLabel = 'Logo carousel',
  speedPxPerSec = 36,
  direction = 'left',
  edgeFade = 'muted',
}: LogoSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const pausedRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const [isPaused, setIsPaused] = useState(false);

  // Triple the list so wrapping smoothly in either direction never reveals empty space
  const repeatedItems = [...items, ...items, ...items];
  const singleSetWidthRef = useRef(items.length * CARD_WIDTH_STEP);

  const measureSingleSetWidth = useCallback(() => {
    if (items.length === 0) return;
    singleSetWidthRef.current = items.length * CARD_WIDTH_STEP;
  }, [items.length]);

  const applyTransform = useCallback((value: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.style.transform = `translate3d(${-value}px, 0, 0)`;
  }, []);

  const normalizeOffset = useCallback((value: number) => {
    const setWidth = singleSetWidthRef.current;
    if (setWidth <= 0) return 0;
    let next = value;
    while (next >= setWidth * 2) next -= setWidth;
    while (next < setWidth) next += setWidth;
    return next;
  }, []);

  useEffect(() => {
    pausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => {
      reducedMotionRef.current = mq.matches;
    };
    syncMotion();
    mq.addEventListener('change', syncMotion);

    measureSingleSetWidth();
    offsetRef.current = singleSetWidthRef.current;
    applyTransform(offsetRef.current);

    window.addEventListener('resize', measureSingleSetWidth);

    let rafId = 0;
    let lastTime: number | null = null;
    const sign = direction === 'left' ? 1 : -1;

    const animate = (now: number) => {
      if (lastTime === null) lastTime = now;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !reducedMotionRef.current) {
        offsetRef.current = normalizeOffset(offsetRef.current + sign * speedPxPerSec * dt);
        applyTransform(offsetRef.current);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', measureSingleSetWidth);
      mq.removeEventListener('change', syncMotion);
    };
  }, [applyTransform, direction, measureSingleSetWidth, normalizeOffset, speedPxPerSec]);

  const stepTrack = useCallback(
    (deltaCards: number) => {
      measureSingleSetWidth();
      const el = trackRef.current;
      const target = normalizeOffset(offsetRef.current + deltaCards * CARD_WIDTH_STEP);
      offsetRef.current = target;

      if (el && !reducedMotionRef.current) {
        el.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
        applyTransform(target);
        window.setTimeout(() => {
          if (trackRef.current) {
            trackRef.current.style.transition = 'none';
          }
        }, 390);
      } else {
        applyTransform(target);
      }
    },
    [applyTransform, measureSingleSetWidth, normalizeOffset]
  );

  return (
    <div
      className="relative group/slider"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      {/* Left Prev Button */}
      <button
        type="button"
        onClick={() => stepTrack(-1)}
        aria-label={`Previous ${ariaLabel}`}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-white/95 dark:bg-[#0B1F35]/95 border border-slate-300 dark:border-white/20 text-[#00529C] dark:text-white shadow-md hover:bg-[#00529C] hover:text-white hover:border-[#00529C] dark:hover:bg-[#00AEEF] dark:hover:text-[#071525] transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Right Next Button */}
      <button
        type="button"
        onClick={() => stepTrack(1)}
        aria-label={`Next ${ariaLabel}`}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 flex items-center justify-center bg-white/95 dark:bg-[#0B1F35]/95 border border-slate-300 dark:border-white/20 text-[#00529C] dark:text-white shadow-md hover:bg-[#00529C] hover:text-white hover:border-[#00529C] dark:hover:bg-[#00AEEF] dark:hover:text-[#071525] transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Subtle Side Fade Edges */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r ${
          edgeFade === 'white'
            ? 'from-white dark:from-[#071525]'
            : 'from-[#F4F6F9] dark:from-[#0D223B]'
        } to-transparent`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l ${
          edgeFade === 'white'
            ? 'from-white dark:from-[#071525]'
            : 'from-[#F4F6F9] dark:from-[#0D223B]'
        } to-transparent`}
      />

      <div className="overflow-hidden py-4 px-2">
        <div
          ref={trackRef}
          className="flex items-center gap-6 w-max will-change-transform"
        >
          {repeatedItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[232px] h-24 shrink-0 bg-white dark:bg-[#112A48] border border-slate-200/85 dark:border-white/10 px-6 flex flex-col items-center justify-center text-center transition-all duration-200 hover:border-[#00AEEF] hover:-translate-y-0.5"
            >
              {item.logoUrl ? (
                <img
                  src={item.logoUrl}
                  alt={item.name}
                  className="max-h-12 max-w-[168px] w-auto h-auto object-contain"
                />
              ) : (
                <>
                  <span className="font-sans text-sm font-bold tracking-[0.04em] text-[#00529C] dark:text-white leading-tight line-clamp-2">
                    {item.name}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                    {item.sector}
                  </span>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Backwards-compatible alias */
export const LogoMarquee = LogoSlider;
