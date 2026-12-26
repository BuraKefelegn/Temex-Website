'use client';

import { PARTNERS } from '../data/siteData';

export function LogoMarquee() {
  // Duplicate array for seamless continuous CSS marquee loop
  const track = [...PARTNERS, ...PARTNERS];

  return (
    <div className="marquee-wrapper overflow-hidden py-4 relative">
      <div className="animate-logo-marquee flex items-center gap-6">
        {track.map((partner, idx) => (
          <div
            key={`${partner.id}-${idx}`}
            className="w-52 sm:w-56 h-24 shrink-0 bg-white dark:bg-[#112A48] border border-slate-200/80 dark:border-white/10 px-6 flex flex-col items-center justify-center text-center transition-all duration-200 hover:border-[#00AEEF] hover:-translate-y-0.5"
          >
            {partner.logoUrl ? (
              <img
                src={partner.logoUrl}
                alt={partner.name}
                className="max-h-12 max-w-[160px] w-auto h-auto object-contain"
              />
            ) : (
              <>
                <span className="font-sans text-sm font-bold tracking-[0.04em] text-[#00529C] dark:text-white leading-tight line-clamp-2">
                  {partner.name}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {partner.sector}
                </span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
