'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Briefcase, Mail, MapPin, Phone } from 'lucide-react';
import {
  CAREER_VACANCIES,
  DIRECT_COMPANIES,
  MEDIA_ASSETS,
  NEWS_ARTICLES,
  PROJECTS,
  SITE_CONTACT,
} from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { CompanySlider } from '../components/CompanySlider';
import { LogoMarquee } from '../components/LogoMarquee';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

export function HomePage() {
  const { t, pick } = useLanguage();
  const [projectFilter, setProjectFilter] = useState<'all' | 'completed' | 'ongoing'>('all');

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((p) => p.status === projectFilter).slice(0, 4);

  const leadArticle = NEWS_ARTICLES[0];
  const secondaryArticles = NEWS_ARTICLES.slice(1, 4);
  const featuredVacancies = CAREER_VACANCIES.slice(0, 3);

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      {/* 1. HERO SECTION */}
      <section className="relative bg-[#003A70] dark:bg-[#071525] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={MEDIA_ASSETS.heroSkyline}
            alt="Modern glass and limestone corporate headquarters complex"
            className="w-full h-full object-cover object-right"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #003A70 0%, #00529C 27%, rgba(0,82,156,0.88) 44%, rgba(7,21,37,0.48) 70%, rgba(7,21,37,0.28) 100%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,21,37,0.2) 0%, rgba(7,21,37,0) 45%, rgba(7,21,37,0.82) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-16 lg:pt-24 lg:pb-24 min-h-[72vh] flex flex-col justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#F8EF22] mb-5">
              {t('heroEyebrow')}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4rem] font-semibold leading-[1.06] tracking-[-0.015em] text-white">
              {t('heroTitle')}
            </h1>
            <div className="w-16 h-[3px] bg-[#ED1C24] my-7" />
            <p className="text-base sm:text-lg text-white/88 leading-relaxed max-w-xl">
              {t('heroSubtitle')}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/companies"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <span>{t('heroCtaCompanies')}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/projects/completed"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-white/55 text-white text-sm font-medium hover:bg-white hover:text-[#00529C] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t('heroCtaProjects')}</span>
              </Link>
            </div>
          </div>

          {/* 3 Direct Companies Strip */}
          <div className="mt-14 pt-8 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {DIRECT_COMPANIES.map((company, idx) => (
              <a
                key={company.slug}
                href={`/companies/${company.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 pr-2"
              >
                <div>
                  <span className="text-xs font-bold text-[#00AEEF] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm font-semibold text-white group-hover:text-[#F8EF22] transition-colors mt-1">
                    {pick(company.name)}
                  </p>
                  <p className="text-xs text-white/75 mt-1">{pick(company.sector)}</p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#00AEEF] group-hover:text-[#F8EF22] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 mt-1"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. ABOUT US */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071525] transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <Reveal className="lg:col-span-6 relative min-h-[340px] lg:min-h-[460px] overflow-hidden bg-[#F4F6F9] dark:bg-[#0D223B]">
              <ResilientImage
                src={MEDIA_ASSETS.corporateAtrium}
                alt="Grand limestone and skylight corporate atrium"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-3.5">
                {t('aboutEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#00529C] dark:text-white">
                {t('aboutTitle')}
              </h2>
              <div className="w-12 h-[3px] bg-[#00AEEF] my-6" />
              <p className="text-base text-slate-600 dark:text-slate-300 leading-[1.75] max-w-xl">
                {t('aboutP1')}
              </p>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-[1.75] max-w-xl mt-4">
                {t('aboutP2')}
              </p>

              <div className="mt-8 pt-7 border-t border-slate-200 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <h3 className="text-sm font-bold text-[#00529C] dark:text-[#00AEEF]">{t('pillar1Title')}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {t('pillar1Desc')}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#00529C] dark:text-[#00AEEF]">{t('pillar2Title')}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {t('pillar2Desc')}
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#00529C] dark:text-[#00AEEF]">{t('pillar3Title')}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {t('pillar3Desc')}
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003A70] dark:bg-[#00AEEF] dark:text-[#071525] dark:hover:bg-[#33c0f3] transition-colors whitespace-nowrap"
                >
                  <span>{t('readMore')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SIX COMPANY SLIDER */}
      <CompanySlider />

      {/* 4. OUR PROJECTS */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071525] transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-3">
                {t('projectsEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.12] text-[#00529C] dark:text-white">
                {t('projectsTitle')}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex items-center gap-1 p-1 bg-[#F4F6F9] dark:bg-[#0D223B] self-start md:self-auto"
            >
              {[
                { key: 'all', label: t('filterAll') },
                { key: 'completed', label: t('filterCompleted') },
                { key: 'ongoing', label: t('filterOngoing') },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === tab.key}
                  onClick={() => setProjectFilter(tab.key as 'all' | 'completed' | 'ongoing')}
                  className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    projectFilter === tab.key
                      ? 'bg-[#00529C] text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#00529C] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 70}>
                <article className="group h-full flex flex-col border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,82,156,0.1)] dark:hover:shadow-[0_16px_36px_rgba(0,0,0,0.35)]">
                  <Link href={`/projects/${project.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#00529C]">
                    <ResilientImage
                      src={project.coverImage}
                      alt={pick(project.title)}
                      variant={project.visualVariant}
                      label={pick(project.companyName)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </Link>
                  <div className="p-7 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="font-semibold text-[#00AEEF]">{pick(project.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize font-semibold text-[#ED1C24]">{project.status}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pick(project.companyName)}</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white leading-snug">
                      <Link href={`/projects/${project.slug}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors">
                        {pick(project.title)}
                      </Link>
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3 flex-1">
                      {pick(project.summary)}
                    </p>
                    <div className="mt-6 pt-4 border-t border-slate-200 dark:border-white/10">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] group-hover:text-[#ED1C24] transition-colors"
                      >
                        <span>{t('viewProject')}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-end gap-6 pt-8 border-t border-slate-200 dark:border-white/10">
            <Link href="/projects/completed" className="text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors">
              {t('completedProjectsLink')}
            </Link>
            <Link href="/projects/ongoing" className="text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors">
              {t('ongoingProjectsLink')}
            </Link>
          </div>
        </div>
      </section>

      {/* 5. CLIENTS & PARTNERS (Continuous Logo Slider) */}
      <section className="py-20 bg-[#F4F6F9] dark:bg-[#0D223B] border-y border-slate-200/80 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2.5">
              {t('partnersEyebrow')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
              {t('partnersTitle')}
            </h2>
          </div>
          <Link href="/clients" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors">
            <span>{t('partnersLink')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <LogoMarquee />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 mt-6">
          <p className="text-xs text-slate-500 dark:text-slate-400">{t('partnersNote')}</p>
        </div>
      </section>

      {/* 6. LATEST NEWS */}
      <section className="py-20 lg:py-28 bg-white dark:bg-[#071525] transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-3">
                {t('newsEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#00529C] dark:text-white">
                {t('newsTitle')}
              </h2>
            </div>
            <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors">
              <span>{t('newsAll')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <Reveal className="lg:col-span-7">
              <article className="group flex flex-col">
                <Link href={`/news/${leadArticle.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#00529C]">
                  <ResilientImage
                    src={leadArticle.coverImage}
                    alt={pick(leadArticle.title)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="mt-6">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
                    <span className="font-semibold text-[#ED1C24]">{leadArticle.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{pick(leadArticle.dateLabel)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F35] dark:text-white leading-tight">
                    <Link href={`/news/${leadArticle.slug}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors">
                      {pick(leadArticle.title)}
                    </Link>
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mt-3 max-w-2xl">
                    {pick(leadArticle.excerpt)}
                  </p>
                  <Link
                    href={`/news/${leadArticle.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] mt-5 group-hover:text-[#ED1C24] transition-colors"
                  >
                    <span>{t('readArticle')}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>

            <div className="lg:col-span-5 divide-y divide-slate-200 dark:divide-white/10 border-t border-slate-200 dark:border-white/10 lg:border-t-0">
              {secondaryArticles.map((article, idx) => (
                <Reveal key={article.slug} delayMs={idx * 70}>
                  <article className="group py-6 first:lg:pt-0 flex gap-5">
                    <Link href={`/news/${article.slug}`} className="w-28 h-24 shrink-0 overflow-hidden bg-[#F4F6F9] hidden sm:block">
                      <ResilientImage
                        src={article.coverImage}
                        alt={pick(article.title)}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                      />
                    </Link>
                    <div className="flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                        <span className="font-semibold text-[#00AEEF]">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-[#0B1F35] dark:text-white leading-snug">
                        <Link href={`/news/${article.slug}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors">
                          {pick(article.title)}
                        </Link>
                      </h3>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CAREERS */}
      <section className="py-20 lg:py-24 bg-[#F4F6F9] dark:bg-[#0D223B] border-t border-slate-200/80 dark:border-white/10 transition-colors">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-3">
                {t('careersEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.12] text-[#00529C] dark:text-white">
                {t('careersTitle')}
              </h2>
              <div className="w-12 h-[3px] bg-[#00AEEF] my-6" />
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {t('careersSubtitle')}
              </p>
              <div className="mt-8">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003A70] transition-colors whitespace-nowrap"
                >
                  <Briefcase className="w-4 h-4 text-[#F8EF22]" aria-hidden="true" />
                  <span>{t('exploreVacancies')}</span>
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 divide-y divide-slate-200 dark:divide-white/10">
              {featuredVacancies.map((role) => (
                <div
                  key={role.slug}
                  className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F4F6F9]/70 dark:hover:bg-[#0D223B]/60 transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                      <span className="font-semibold text-[#00AEEF]">{pick(role.companyName)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pick(role.department)}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1F35] dark:text-white">
                      {pick(role.title)}
                    </h3>
                  </div>
                  <Link
                    href={`/careers/${role.slug}/apply`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ED1C24] text-white text-xs font-semibold hover:bg-[#C8141B] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                  >
                    <span>{t('applyNow')}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA */}
      <section className="py-20 lg:py-24 bg-[#00529C] dark:bg-[#050F1C] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F8EF22] mb-4">
                {t('contactEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] text-white">
                {t('contactTitle')}
              </h2>
              <p className="text-base text-white/85 leading-relaxed mt-5 max-w-xl">
                {t('contactSubtitle')}
              </p>
              <div className="mt-9">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-colors whitespace-nowrap"
                >
                  <span>{t('contactButton')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/10 dark:bg-[#0D223B] border border-white/15 p-8 space-y-5">
              <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00AEEF]">
                {t('directInquiries')}
              </h3>
              <div className="space-y-4 text-sm text-white/90">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F8EF22] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pick(SITE_CONTACT.addressFull)}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_CONTACT.phonesAll.join(' / ')}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#ED1C24] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_CONTACT.email}</span>
                </p>
              </div>
              <p className="pt-4 border-t border-white/15 text-xs text-white/70">
                {pick(SITE_CONTACT.hours)}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
