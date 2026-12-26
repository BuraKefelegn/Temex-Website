'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { TESTIMONIALS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface TestimonialGalleryProps {
  compact?: boolean;
}

export function TestimonialGallery({ compact = false }: TestimonialGalleryProps) {
  const { pick } = useLanguage();
  const imageItems = TESTIMONIALS.filter((item) => item.type === 'image' && item.imageUrl);
  const textItems = TESTIMONIALS.filter((item) => item.type === 'text');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % imageItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + imageItems.length) % imageItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, imageItems.length]);

  const activeItem = activeIndex !== null ? imageItems[activeIndex] : null;
  const shownImages = compact ? imageItems.slice(0, 3) : imageItems;
  const shownText = compact ? textItems.slice(0, 1) : textItems;

  return (
    <div className={compact ? 'space-y-6' : 'space-y-12'}>
      {/* Photo-based Testimonials Gallery (Compact balanced cards) */}
      <div>
        <div
          className={`grid gap-5 ${
            compact
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
          }`}
        >
          {shownImages.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 60}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group w-full h-full flex flex-col text-left bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(0,82,156,0.12)] cursor-pointer"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#00529C]/10">
                  <ResilientImage
                    src={item.imageUrl!}
                    alt={pick(item.imageLabel || item.personName || 'Testimonial')}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-[#071525]/0 group-hover:bg-[#071525]/35 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity w-9 h-9 bg-white/95 text-[#00529C] flex items-center justify-center shadow-md">
                      <Expand className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <p className="text-sm font-semibold text-[#0B1F35] dark:text-white leading-snug">
                    {pick(item.personName || '')}
                  </p>
                  {item.designation && (
                    <p className="text-xs text-[#00529C] dark:text-[#00AEEF] mt-1 line-clamp-1">
                      {pick(item.designation)}
                    </p>
                  )}
                  {item.organization && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
                      {pick(item.organization)}
                    </p>
                  )}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Text-based Testimonials */}
      {shownText.length > 0 && (
        <div className={`grid gap-5 ${compact ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'}`}>
          {shownText.map((item) => (
            <Reveal key={item.id}>
              <blockquote className="bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 p-6 h-full flex flex-col justify-between">
                <p className="font-display text-lg italic text-[#0B1F35] dark:text-white leading-relaxed">
                  “{pick(item.quote || '')}”
                </p>
                <footer className="mt-4 pt-3 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#0B1F35] dark:text-white">
                    {pick(item.personName || '')}
                  </p>
                  {item.designation && (
                    <p className="text-xs text-[#00AEEF]">{pick(item.designation)}</p>
                  )}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      )}

      {/* Lightbox Viewer */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Testimonial preview"
          className="fixed inset-0 z-[100] bg-[#071525]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close preview"
            className="absolute top-5 right-5 w-11 h-11 bg-white/10 text-white hover:bg-[#ED1C24] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + imageItems.length) % imageItems.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 w-11 h-11 bg-white/10 text-white hover:bg-[#00AEEF] hover:text-[#071525] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div
            className="max-w-4xl w-full bg-white dark:bg-[#0D223B] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#071525] max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={activeItem.imageUrl}
                alt={pick(activeItem.imageLabel || activeItem.personName || 'Testimonial')}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-base font-semibold text-[#0B1F35] dark:text-white">
                  {pick(activeItem.personName || '')}
                </p>
                <p className="text-xs text-[#00529C] dark:text-[#00AEEF]">
                  {pick(activeItem.designation || '')}
                </p>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {activeIndex + 1} / {imageItems.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % imageItems.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 w-11 h-11 bg-white/10 text-white hover:bg-[#00AEEF] hover:text-[#071525] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
}
