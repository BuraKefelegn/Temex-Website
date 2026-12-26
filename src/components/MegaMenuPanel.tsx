'use client';

import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

export interface MegaMenuColumnItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
  meta?: string;
}

interface MegaMenuPanelProps {
  id: string;
  regionLabel: string;
  isOpen: boolean;
  columns: 3 | 4;
  items: MegaMenuColumnItem[];
  footerNote?: string;
  footerLink?: { label: string; href: string };
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onNavigate: () => void;
}

export function MegaMenuPanel({
  id,
  regionLabel,
  isOpen,
  columns,
  items,
  footerNote,
  footerLink,
  onMouseEnter,
  onMouseLeave,
  onNavigate,
}: MegaMenuPanelProps) {
  const gridClass = columns === 4 ? 'grid-cols-4' : 'grid-cols-3';

  return (
    <div
      id={id}
      role="region"
      aria-label={regionLabel}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`hidden xl:block absolute left-0 right-0 top-full w-full z-40 transition-all duration-250 ease-out origin-top ${
        isOpen
          ? 'opacity-100 translate-y-0 pointer-events-auto visible'
          : 'opacity-0 -translate-y-2 pointer-events-none invisible'
      }`}
    >
      <div className="w-full bg-white dark:bg-[#0B1F35] border-t-2 border-[#ED1C24] border-b border-b-slate-200 dark:border-b-white/15 shadow-[0_24px_48px_rgba(0,40,85,0.12)] dark:shadow-[0_24px_56px_rgba(0,0,0,0.45)]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
          <div className={`grid ${gridClass} divide-x divide-slate-200 dark:divide-white/10`}>
            {items.map((item, idx) => {
              const padClass =
                idx === 0
                  ? columns === 4
                    ? 'pr-7'
                    : 'pr-10'
                  : idx === items.length - 1
                    ? columns === 4
                      ? 'pl-7'
                      : 'pl-10'
                    : columns === 4
                      ? 'px-7'
                      : 'px-10';

              const headingLink = item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                  className="hover:text-[#00529C] dark:hover:text-white transition-colors"
                >
                  {item.title}
                </a>
              ) : (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="hover:text-[#00529C] dark:hover:text-white transition-colors"
                >
                  {item.title}
                </Link>
              );

              const ctaEl = item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={onNavigate}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#C8141B] dark:hover:text-[#F8EF22] transition-colors whitespace-nowrap"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#C8141B] dark:hover:text-[#F8EF22] transition-colors whitespace-nowrap"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              );

              return (
                <div key={item.id} className={`flex flex-col justify-between ${padClass}`}>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00529C]/75 dark:text-[#00AEEF] mb-2.5">
                      {item.eyebrow}
                    </p>
                    <h3
                      className={`font-display leading-[1.18] font-semibold text-[#C8141B] dark:text-[#FF6B70] ${
                        columns === 4 ? 'text-[1.4rem]' : 'text-[1.6rem]'
                      }`}
                    >
                      {headingLink}
                    </h3>
                    <p className="mt-3.5 text-sm text-slate-600 dark:text-slate-300 leading-[1.65]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-3">
                    {ctaEl}
                    {item.meta && (
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden 2xl:inline truncate">
                        {item.meta}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {(footerNote || footerLink) && (
            <div className="mt-8 pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">{footerNote || ''}</p>
              {footerLink && (
                <Link
                  href={footerLink.href}
                  onClick={onNavigate}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#00529C] dark:text-[#00AEEF] hover:text-[#C8141B] dark:hover:text-[#F8EF22] transition-colors whitespace-nowrap"
                >
                  <span>{footerLink.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
