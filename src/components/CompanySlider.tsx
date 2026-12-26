'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { COMPANIES } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { ResilientImage } from './ResilientImage';

export function CompanySlider() {
  const { t, pick } = useLanguage();
  const [perView, setPerView] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  const maxIndex = Math.max(0, COMPANIES.length - perView);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const next = useCallback(() => {
    setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(next, 5200);
    return () => window.clearInterval(timer);
  }, [paused, maxIndex, next]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const slideWidthPct = 100 / perView;

  return (
    <section
      className="py-20 lg:py-28 bg-[#F4F6F9] dark:bg-[#0D223B] transition-colors"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-3">
              {t('sliderEyebrow')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#00529C] dark:text-white">
              {t('sliderTitle')}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-xl">
              {t('sliderSubtitle')}
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                prev();
              }}
              aria-label="Previous company slide"
              className="w-11 h-11 flex items-center justify-center border border-[#00529C]/25 dark:border-white/25 bg-white dark:bg-[#112A48] text-[#00529C] dark:text-white hover:bg-[#00529C] hover:text-white dark:hover:bg-[#00AEEF] dark:hover:text-[#071525] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPaused(true);
                next();
              }}
              aria-label="Next company slide"
              className="w-11 h-11 flex items-center justify-center border border-[#00529C]/25 dark:border-white/25 bg-white dark:bg-[#112A48] text-[#00529C] dark:text-white hover:bg-[#00529C] hover:text-white dark:hover:bg-[#00AEEF] dark:hover:text-[#071525] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewport */}
        <div
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] -mx-3"
            style={{ transform: `translate3d(-${index * slideWidthPct}%, 0, 0)` }}
          >
            {COMPANIES.map((company) => (
              <div
                key={company.slug}
                className="shrink-0 px-3"
                style={{ width: `${slideWidthPct}%` }}
              >
                <article className="group h-full bg-white dark:bg-[#112A48] border border-slate-200/90 dark:border-white/10 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,82,156,0.12)] dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.35)]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#00529C]">
                    <ResilientImage
                      src={company.coverImage}
                      alt={pick(company.name)}
                      variant={company.coverVariant}
                      label={pick(company.shortName)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs mb-2">
                      <span className="font-semibold text-[#00AEEF]">
                        {company.tier === 'direct' ? 'Direct Company' : 'Business Unit'}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {company.badgeCode}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white leading-snug">
                      {pick(company.name)}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2.5 flex-1">
                      {pick(company.summary)}
                    </p>
                    <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/10">
                      <Link
                        href={`/companies/${company.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] group-hover:text-[#ED1C24] dark:group-hover:text-[#F8EF22] transition-colors whitespace-nowrap"
                      >
                        <span>{t('learnMore')}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Dots & Link */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Company slider pagination">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                role="tab"
                aria-selected={index === dotIdx}
                aria-label={`Slide ${dotIdx + 1}`}
                onClick={() => {
                  setPaused(true);
                  setIndex(dotIdx);
                }}
                className={`h-2 transition-all duration-200 cursor-pointer ${
                  index === dotIdx
                    ? 'w-8 bg-[#ED1C24]'
                    : 'w-2.5 bg-[#00529C]/25 dark:bg-white/25 hover:bg-[#00AEEF]'
                }`}
              />
            ))}
          </div>

          <Link
            href="/companies"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors whitespace-nowrap"
          >
            <span>{t('viewAllCompanies')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
