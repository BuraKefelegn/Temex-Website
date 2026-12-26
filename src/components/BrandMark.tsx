'use client';

import { BRAND_CONFIG } from '../data/siteData';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: 'nav' | 'footer';
}

export function BrandMark({ tone = 'dark', size = 'nav' }: BrandMarkProps) {
  const heightClass = size === 'footer' ? 'h-10 sm:h-11' : 'h-9 lg:h-10';
  const plateClass =
    tone === 'light'
      ? 'bg-white px-2.5 py-1.5 rounded-[2px] shadow-sm'
      : 'dark:bg-white dark:px-2.5 dark:py-1 dark:rounded-[2px]';

  if (BRAND_CONFIG.officialLogoUrl) {
    return (
      <span className={`inline-flex items-center whitespace-nowrap shrink-0 transition-colors ${plateClass}`}>
        <img
          src={BRAND_CONFIG.officialLogoUrl}
          alt="Tsemex Business Group"
          className={`${heightClass} w-auto max-w-[190px] object-contain`}
        />
      </span>
    );
  }

  const textColor = tone === 'light' ? 'text-white' : 'text-[#00529C] dark:text-white';

  return (
    <span className={`inline-flex items-center whitespace-nowrap shrink-0 font-sans text-xl font-bold tracking-[0.06em] ${textColor}`}>
      TSEMEX
    </span>
  );
}
