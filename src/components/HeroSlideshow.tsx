'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANIES } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

const SLIDE_INTERVAL_MS = 6500;

export function HeroSlideshow() {
  const { t, pick } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [progress, setProgress] = useState(0);

  const touchStartXRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);

  const totalSlides = COMPANIES.length;

  const goTo = useCallback(
    (index: number) => {
      const next = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(next);
      elapsedRef.current = 0;
      setProgress(0);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      lastTickRef.current = null;
      return;
    }

    let frameId = 0;
    const tick = (now: number) => {
      if (lastTickRef.current === null) {
        lastTickRef.current = now;
      }
      const delta = now - lastTickRef.current;
      lastTickRef.current = now;
      elapsedRef.current += delta;

      if (elapsedRef.current >= SLIDE_INTERVAL_MS) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      } else {
        setProgress((elapsedRef.current / SLIDE_INTERVAL_MS) * 100);
      }
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      lastTickRef.current = null;
    };
  }, [isPaused, prefersReducedMotion, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current !== null) {
      const diff = e.changedTouches[0].clientX - touchStartXRef.current;
      if (Math.abs(diff) > 48) {
        if (diff < 0) goNext();
        else goPrev();
      }
    }
    touchStartXRef.current = null;
    setIsPaused(false);
  };

  return (
    <section
      aria-label="Tsemex Business Group Companies Showcase"
      aria-roledescription="carousel"
      className="relative w-full h-[76vh] min-h-[540px] max-h-[820px] bg-[#002B54] text-white overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Slides */}
      {COMPANIES.map((company, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={company.slug}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <ResilientImage
              src={company.heroImage}
              alt={pick(company.name)}
              className={`w-full h-full object-cover object-[72%_center] transition-transform duration-[6800ms] ease-out ${
                isActive && !prefersReducedMotion ? 'scale-[1.04]' : 'scale-100'
              }`}
            />
            {/* Measured multi-stop scrim guaranteeing crisp AA legibility across left copy */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(92deg, rgba(0,40,80,0.92) 0%, rgba(0,58,112,0.82) 34%, rgba(7,21,37,0.48) 62%, rgba(7,21,37,0.18) 100%)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7,21,37,0.28) 0%, rgba(7,21,37,0) 35%, rgba(7,21,37,0.72) 100%)',
              }}
            />
          </div>
        );
      })}

      {/* Slide Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 h-full flex flex-col justify-between pt-20 pb-10 sm:pt-24 sm:pb-12">
        <div className="my-auto max-w-2xl">
          {COMPANIES.map((company, idx) => {
            const isActive = idx === activeIndex;
            const HeadingTag = isActive ? 'h1' : 'h2';
            const companyHref = `/companies/${company.slug}`;

            return (
              <div
                key={company.slug}
                aria-hidden={!isActive}
                className={`transition-all duration-500 ease-out ${
                  isActive
                    ? 'opacity-100 translate-y-0 relative'
                    : 'opacity-0 translate-y-4 absolute inset-0 pointer-events-none hidden'
                }`}
              >
                <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#F8EF22] mb-4">
                  {pick(company.relationshipLabel)}
                </p>

                <HeadingTag className="font-display text-4xl sm:text-5xl lg:text-[3.9rem] font-semibold leading-[1.06] tracking-[-0.015em] text-white">
                  {pick(company.name)}
                </HeadingTag>

                <div className="w-16 h-[3px] bg-[#ED1C24] my-6 sm:my-7" />

                <p className="text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
                  {pick(company.summary)}
                </p>

                <div className="mt-8 sm:mt-9">
                  {company.tier === 'direct' ? (
                    <a
                      href={companyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                    >
                      <span>{t('discoverMore')}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={companyHref}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                    >
                      <span>{t('discoverMore')}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Controls: Slide Progress Indicators + Counter + Prev/Next Arrows */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-6">
          {/* 6 Slide Progress Indicators */}
          <div className="flex items-center gap-2 sm:gap-2.5 w-full sm:w-auto max-w-xl" role="tablist" aria-label="Select company slide">
            {COMPANIES.map((company, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={company.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Slide ${idx + 1}: ${pick(company.name)}`}
                  onClick={() => goTo(idx)}
                  className="group flex-1 sm:w-14 sm:flex-none py-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]"
                >
                  <span className="block h-[3px] w-full bg-white/30 overflow-hidden">
                    <span
                      className={`block h-full bg-[#F8EF22] transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{
                        width: isActive ? `${prefersReducedMotion ? 100 : progress}%` : '0%',
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-5">
            <span className="text-xs font-semibold tracking-[0.14em] text-white/85 tabular-nums whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous slide"
                className="w-11 h-11 flex items-center justify-center border border-white/35 bg-[#002B54]/45 backdrop-blur-sm text-white hover:bg-white hover:text-[#00529C] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next slide"
                className="w-11 h-11 flex items-center justify-center border border-white/35 bg-[#002B54]/45 backdrop-blur-sm text-white hover:bg-white hover:text-[#00529C] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
