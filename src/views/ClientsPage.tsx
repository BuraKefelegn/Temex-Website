'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, PARTNERS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { LogoMarquee } from '../components/LogoMarquee';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const SECTORS = [
  'All Sectors',
  'Water & Infrastructure',
  'International Cooperation',
  'Hospitality & Real Estate',
  'Supply & Commercial',
] as const;

export function ClientsPage() {
  const { t, pick } = useLanguage();
  const [sector, setSector] = useState<string>('All Sectors');

  const visiblePartners =
    sector === 'All Sectors' ? PARTNERS : PARTNERS.filter((p) => p.sector === sector);

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navClients')}
        title={t('partnersTitle')}
        subtitle="Proportional logo grid ready for uploaded client and partner logos via the Administration Dashboard, featuring publicly documented collaborators from tsemex.com."
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navClients') }]}
        image={MEDIA_ASSETS.rezuInvestment}
      />

      {/* Marquee Preview */}
      <section className="py-12 bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200 dark:border-white/10">
        <LogoMarquee />
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-wrap gap-2 mb-12">
            {SECTORS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSector(item)}
                className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                  sector === item
                    ? 'bg-[#00529C] text-white border-[#00529C]'
                    : 'bg-white dark:bg-[#112A48] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/15 hover:border-[#00AEEF]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {visiblePartners.map((partner, idx) => (
              <Reveal key={partner.id} delayMs={idx * 50}>
                <div className="h-full bg-white dark:bg-[#112A48] border border-slate-200/80 dark:border-white/10 p-8 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-md">
                  <div className="h-20 flex items-center justify-center bg-[#F4F6F9] dark:bg-[#0D223B] px-4 mb-6">
                    {partner.logoUrl ? (
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="max-h-14 max-w-full w-auto h-auto object-contain"
                      />
                    ) : (
                      <span className="font-mono text-sm font-bold tracking-[0.14em] text-[#00529C] dark:text-[#00AEEF] text-center">
                        {partner.code}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-[#00AEEF] mb-1">
                      {partner.sector}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white leading-snug">
                      {partner.name}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                      {pick(partner.description)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 p-10 bg-[#00529C] dark:bg-[#0D223B] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl font-semibold text-white">
                Interested in Partnering With Tsemex?
              </h3>
              <p className="text-sm text-white/80 mt-2">
                Logos uploaded through the Admin Dashboard automatically preserve their natural aspect ratio without cropping.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('navContact')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
