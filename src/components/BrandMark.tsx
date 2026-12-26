'use client';

import { BRAND_CONFIG } from '../data/siteData';

interface BrandMarkProps {
  tone?: 'light' | 'dark';
  showWordmark?: boolean;
}

export function BrandMark({ tone = 'dark', showWordmark = true }: BrandMarkProps) {
  // When the official uploaded Tsemex logo image is provided (via Admin Dashboard / BRAND_CONFIG),
  // render it directly without distorting or cropping its original proportions.
  if (BRAND_CONFIG.officialLogoUrl) {
    return (
      <span className="inline-flex items-center whitespace-nowrap shrink-0">
        <img
          src={BRAND_CONFIG.officialLogoUrl}
          alt="Tsemex Business Group"
          className="h-9 lg:h-10 w-auto max-w-[180px] object-contain"
        />
      </span>
    );
  }

  const textColor = tone === 'light' ? 'text-white' : 'text-[#00529C] dark:text-white';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      {/* Temporary brand-color emblem matching official Tsemex palette (#00529C, #ED1C24, #00AEEF, #F8EF22) */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="32" height="32" rx="4" fill="#00529C" />
        <path d="M8 10H28V14.5H20.2V26H15.8V14.5H8V10Z" fill="#FFFFFF" />
        <rect x="2" y="29" width="16" height="5" fill="#ED1C24" />
        <rect x="18" y="29" width="10" height="5" fill="#00AEEF" />
        <rect x="28" y="29" width="6" height="5" fill="#F8EF22" />
      </svg>
      {showWordmark && (
        <span className={`font-sans text-[1.25rem] font-bold tracking-[0.06em] leading-none ${textColor}`}>
          TSEMEX
        </span>
      )}
    </span>
  );
}
