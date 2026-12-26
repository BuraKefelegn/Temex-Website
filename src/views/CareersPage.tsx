'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CAREER_VACANCIES, COMPANIES, MEDIA_ASSETS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function CareersPage() {
  const { t, pick } = useLanguage();
  const [companyFilter, setCompanyFilter] = useState<string>('all');

  const visibleVacancies =
    companyFilter === 'all'
      ? CAREER_VACANCIES
      : CAREER_VACANCIES.filter((v) => v.companySlug === companyFilter);

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navCareers')}
        title={t('careersTitle')}
        subtitle={t('careersSubtitle')}
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navCareers') }]}
        image={MEDIA_ASSETS.corporateAtrium}
      />

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
              {t('exploreVacancies')}
            </h2>

            <select
              aria-label="Filter vacancies by company"
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
              className="bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/15 px-3 py-2 text-xs text-[#0B1F35] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00AEEF]"
            >
              <option value="all">All Group Companies</option>
              {COMPANIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {pick(c.name)}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-5">
            {visibleVacancies.map((role, idx) => (
              <Reveal key={role.slug} delayMs={idx * 60}>
                <article className="border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] p-7 sm:p-8 hover:border-[#00AEEF] transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="max-w-3xl">
                      <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                        <span className="font-semibold text-[#00AEEF]">{pick(role.companyName)}</span>
                        <span>·</span>
                        <span>{pick(role.department)}</span>
                        <span>·</span>
                        <span>{pick(role.employmentType)}</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F35] dark:text-white">
                        {pick(role.title)}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                        {pick(role.summary)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{pick(role.location)}</p>
                    </div>

                    <Link
                      href={`/careers/${role.slug}/apply`}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center"
                    >
                      <span>{t('applyNow')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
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
