'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ResilientImage } from './ResilientImage';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  breadcrumbs: BreadcrumbItem[];
  image: string;
  variant?: 'photo' | 'blueprint';
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  breadcrumbs,
  image,
  variant = 'photo',
}: PageHeroProps) {
  return (
    <section className="relative bg-[#00529C] dark:bg-[#071525] text-white overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={image}
          alt={title}
          variant={variant}
          label={title}
          className="w-full h-full object-cover opacity-28"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(100deg, rgba(0,58,112,0.96) 0%, rgba(0,82,156,0.85) 55%, rgba(7,21,37,0.78) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-16 lg:pt-20 lg:pb-24">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-white/75 mb-7">
          {breadcrumbs.map((crumb, idx) => (
            <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-[#00AEEF]" aria-hidden="true" />}
              {crumb.to ? (
                <Link href={crumb.to} className="hover:text-[#F8EF22] transition-colors">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-white font-medium">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00AEEF] mb-3.5">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.01em] text-white">
            {title}
          </h1>
          <div className="w-14 h-[3px] bg-[#ED1C24] my-6" />
          <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}
