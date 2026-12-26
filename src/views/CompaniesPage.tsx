'use client';

import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import { DIRECT_COMPANIES, GLOBAL_ENTERPRISE_UNITS, MEDIA_ASSETS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function CompaniesPage() {
  const { t, pick } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navCompanies')}
        title={t('sliderTitle')}
        subtitle={t('sliderSubtitle')}
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navCompanies') }]}
        image={MEDIA_ASSETS.heroSkyline}
      />

      {/* Organizational Hierarchy */}
      <section className="py-20 lg:py-24 bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col items-center">
            <div className="w-full max-w-md bg-[#00529C] text-white text-center px-8 py-6 border-b-4 border-[#ED1C24]">
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F8EF22]">
                Holding Group
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                Tsemex Business Group
              </h2>
            </div>

            <div className="w-px h-10 bg-[#00AEEF]" aria-hidden="true" />
            <div className="hidden md:block w-[74%] h-px bg-[#00AEEF]" aria-hidden="true" />

            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 md:pt-8">
              {DIRECT_COMPANIES.map((company) => {
                const isGlobal = company.slug === 'tsemex-global-enterprise';
                return (
                  <Reveal key={company.slug} className="flex flex-col">
                    <a
                      href={`/companies/${company.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group p-7 bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 hover:border-[#00AEEF] transition-all flex flex-col flex-1 hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="px-2.5 py-1 text-[10px] font-bold text-white tracking-wider"
                          style={{ backgroundColor: company.accentColor }}
                        >
                          {company.badgeCode}
                        </span>
                        <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#ED1C24]" />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white group-hover:text-[#00529C] dark:group-hover:text-[#00AEEF] transition-colors">
                        {pick(company.name)}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed flex-1">
                        {pick(company.sector)}
                      </p>
                      <p className="text-[11px] font-mono text-[#00AEEF] mt-4">
                        {company.subdomainTarget}
                      </p>
                    </a>

                    {isGlobal && (
                      <div className="mt-4 pl-5 border-l-2 border-[#00AEEF] space-y-3">
                        {GLOBAL_ENTERPRISE_UNITS.map((unit) => (
                          <Link
                            key={unit.slug}
                            href={`/companies/${unit.slug}`}
                            className="group block p-4 bg-[#00529C] dark:bg-[#071525] text-white border border-white/10 hover:border-[#F8EF22] transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-lg font-medium group-hover:text-[#F8EF22] transition-colors">
                                {pick(unit.name)}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#00AEEF] shrink-0" />
                            </div>
                            <p className="text-[11px] text-white/75 mt-1">{pick(unit.sector)}</p>
                          </Link>
                        ))}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Direct Companies Compact Grid */}
      <section className="py-16 lg:py-20 bg-white dark:bg-[#071525]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIRECT_COMPANIES.map((company, idx) => (
              <Reveal key={company.slug} delayMs={idx * 60}>
                <article className="group h-full flex flex-col bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
                  <a
                    href={`/companies/${company.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-[16/10] overflow-hidden bg-[#00529C]"
                  >
                    <ResilientImage
                      src={company.coverImage}
                      alt={pick(company.name)}
                      variant={company.coverVariant}
                      label={pick(company.name)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </a>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-[11px] font-semibold text-[#ED1C24] tabular-nums mb-1.5">
                      0{idx + 1}. {company.subdomainTarget}
                    </p>
                    <h2 className="font-display text-xl font-semibold text-[#00529C] dark:text-white leading-snug">
                      {pick(company.name)}
                    </h2>
                    <p className="text-xs font-medium text-[#00AEEF] mt-1">{pick(company.sector)}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2.5 line-clamp-3 flex-1">
                      {pick(company.summary)}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
                      <a
                        href={`/companies/${company.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors"
                      >
                        <span>{t('learnMore')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
