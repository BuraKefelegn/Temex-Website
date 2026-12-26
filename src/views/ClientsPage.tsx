'use client';

import { ArrowRight } from 'lucide-react';
import { CLIENTS, MEDIA_ASSETS, PARTNERS, type PartnerItem } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { LogoSlider } from '../components/LogoMarquee';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

function LogoDirectoryGrid({ items }: { items: PartnerItem[] }) {
  const { pick } = useLanguage();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {items.map((item, idx) => (
        <Reveal key={item.id} delayMs={idx * 40}>
          <div className="h-full bg-white dark:bg-[#112A48] border border-slate-200/80 dark:border-white/10 p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className="h-18 flex items-center justify-center bg-[#F4F6F9] dark:bg-[#0D223B] px-4 mb-4">
              {item.logoUrl ? (
                <img
                  src={item.logoUrl}
                  alt={item.name}
                  className="max-h-12 max-w-full w-auto h-auto object-contain"
                />
              ) : (
                <span className="font-mono text-xs font-bold tracking-[0.14em] text-[#00529C] dark:text-[#00AEEF] text-center">
                  {item.code}
                </span>
              )}
            </div>
            <div>
              <p className="text-[11px] font-semibold text-[#00AEEF] mb-1">
                {item.sector}
              </p>
              <h3 className="font-display text-lg font-semibold text-[#0B1F35] dark:text-white leading-snug">
                {item.name}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed line-clamp-3">
                {pick(item.description)}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function ClientsPage() {
  const { t } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navClients')}
        title={t('partnersTitle')}
        subtitle="Dedicated sections for Our Clients and Our Partners — each with its own independent slider and aspect-ratio-safe logo grid ready for uploads via the Administration Dashboard."
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navClients') }]}
        image={MEDIA_ASSETS.rezuInvestment}
      />

      {/* 1. OUR CLIENTS */}
      <section
        id="our-clients"
        className="scroll-mt-28 py-20 lg:py-24 bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200 dark:border-white/10"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2.5">
            {t('ourClientsEyebrow')}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#00529C] dark:text-white">
            {t('ourClientsTitle')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl leading-relaxed">
            {t('ourClientsSubtitle')}
          </p>
        </div>

        <LogoSlider
          items={CLIENTS}
          ariaLabel={t('ourClientsTitle')}
          direction="left"
          speedPxPerSec={32}
          edgeFade="muted"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-14">
          <LogoDirectoryGrid items={CLIENTS} />
        </div>
      </section>

      {/* 2. OUR PARTNERS */}
      <section
        id="our-partners"
        className="scroll-mt-28 py-20 lg:py-24 bg-white dark:bg-[#071525]"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2.5">
            {t('ourPartnersEyebrow')}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-semibold text-[#00529C] dark:text-white">
            {t('ourPartnersTitle')}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-3 max-w-2xl leading-relaxed">
            {t('ourPartnersSubtitle')}
          </p>
        </div>

        <LogoSlider
          items={PARTNERS}
          ariaLabel={t('ourPartnersTitle')}
          direction="right"
          speedPxPerSec={32}
          edgeFade="white"
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-14">
          <LogoDirectoryGrid items={PARTNERS} />

          <div className="mt-16 p-10 bg-[#00529C] dark:bg-[#0D223B] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl font-semibold text-white">
                Interested in Partnering With Tsemex?
              </h3>
              <p className="text-sm text-white/80 mt-2">
                {t('partnersNote')}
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
