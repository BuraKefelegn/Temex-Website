'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Target,
  User,
} from 'lucide-react';
import {
  CLIENTS,
  COMPANIES,
  DIRECT_COMPANIES,
  GLOBAL_ENTERPRISE_UNITS,
  MEDIA_ASSETS,
  PARTNERS,
  PROJECTS,
  SITE_CONTACT,
  TEAM_MEMBERS,
} from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { LogoSlider } from '../components/LogoMarquee';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { TestimonialGallery } from '../components/TestimonialGallery';

export function HomePage() {
  const { t, pick } = useLanguage();
  const [projectFilter, setProjectFilter] = useState<'all' | 'completed' | 'ongoing'>('all');

  // Homepage Contact Form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactTarget, setContactTarget] = useState('group');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS.slice(0, 6)
      : PROJECTS.filter((p) => p.status === projectFilter);

  const featuredTeam = [...TEAM_MEMBERS].sort((a, b) => a.order - b.order).slice(0, 4);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      setContactError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      setContactError('Please enter a valid email address.');
      return;
    }
    setContactError('');
    setContactSubmitted(true);
  };

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      {/* SECTION 1: HERO SLIDESHOW (6 Company Slides, 1 Discover More Button Each) */}
      <HeroSlideshow />

      {/* SECTION 2: ABOUT US (Who We Are + Overview + Mission & Vision) */}
      <section
        id="about-us"
        className="scroll-mt-[106px] py-16 lg:py-20 bg-white dark:bg-[#071525] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <Reveal className="lg:col-span-5 relative min-h-[280px] lg:min-h-[380px] overflow-hidden bg-[#F4F6F9] dark:bg-[#0D223B]">
              <ResilientImage
                src={MEDIA_ASSETS.corporateAtrium}
                alt="Grand limestone and skylight corporate atrium"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2.5">
                {t('aboutEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.12] text-[#00529C] dark:text-white">
                {t('aboutTitle')}
              </h2>
              <div className="w-12 h-[3px] bg-[#00AEEF] my-5" />
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-[1.7]">
                {t('aboutP1')}
              </p>
              <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-[1.7] mt-3">
                {t('aboutP2')}
              </p>

              {/* Compact Mission & Vision Cards */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Target className="w-4 h-4 text-[#ED1C24] shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#00529C] dark:text-white">
                      {t('missionTitle')}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t('missionText')}
                  </p>
                </div>

                <div className="p-5 bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-2.5 mb-2">
                    <Compass className="w-4 h-4 text-[#00AEEF] shrink-0" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-[#00529C] dark:text-white">
                      {t('visionTitle')}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {t('visionText')}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003A70] dark:bg-[#00AEEF] dark:text-[#071525] dark:hover:bg-[#33c0f3] transition-colors whitespace-nowrap"
                >
                  <span>{t('readMore')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR COMPANIES (3 Direct Companies + 3 Global Enterprise Units) */}
      <section
        id="our-companies"
        className="scroll-mt-[106px] py-16 lg:py-20 bg-[#F4F6F9] dark:bg-[#0D223B] border-y border-slate-200/80 dark:border-white/10 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
                {t('navCompanies')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
                {t('directCompaniesTitle')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {t('sliderSubtitle')}
              </p>
            </div>
            <Link
              href="/companies"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('viewAllCompanies')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* 3 Compact Direct Company Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DIRECT_COMPANIES.map((company, idx) => (
              <Reveal key={company.slug} delayMs={idx * 60}>
                <article className="group h-full flex flex-col bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,82,156,0.1)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
                  <a
                    href={`/companies/${company.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block aspect-[16/10] overflow-hidden bg-[#00529C]"
                  >
                    <ResilientImage
                      src={company.coverImage}
                      alt={pick(company.name)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </a>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#00AEEF] mb-1.5">
                      0{idx + 1} · {company.badgeCode}
                    </p>
                    <h3 className="font-display text-xl font-semibold text-[#00529C] dark:text-white leading-snug">
                      <a
                        href={`/companies/${company.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#ED1C24] dark:hover:text-[#00AEEF] transition-colors"
                      >
                        {pick(company.name)}
                      </a>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2 line-clamp-3 flex-1">
                      {pick(company.summary)}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
                      <a
                        href={`/companies/${company.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] group-hover:text-[#ED1C24] transition-colors"
                      >
                        <span>{t('learnMore')}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      {company.subdomainTarget && (
                        <span className="text-[11px] text-slate-400 truncate max-w-[140px]">
                          {company.subdomainTarget}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* 3 Business Units Under Tsemex Global Enterprise Plc */}
          <div className="mt-8 pt-7 border-t border-slate-200 dark:border-white/10">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00529C] dark:text-[#00AEEF] mb-4">
              {t('businessUnitsLabel')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GLOBAL_ENTERPRISE_UNITS.map((unit) => (
                <Link
                  key={unit.slug}
                  href={`/companies/${unit.slug}`}
                  className="group p-4 bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 hover:border-[#00529C] dark:hover:border-[#00AEEF] transition-colors flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="font-display text-lg font-semibold text-[#0B1F35] dark:text-white group-hover:text-[#00529C] dark:group-hover:text-[#00AEEF] transition-colors truncate">
                      {pick(unit.name)}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                      {pick(unit.sector)}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-[#ED1C24] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR PROJECTS (Compact 3-Column Grid) */}
      <section
        id="our-projects"
        className="scroll-mt-[106px] py-16 lg:py-20 bg-white dark:bg-[#071525] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
                {t('projectsEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
                {t('projectsTitle')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div
                role="tablist"
                aria-label="Filter projects"
                className="inline-flex items-center gap-1 p-1 bg-[#F4F6F9] dark:bg-[#0D223B]"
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
                    className={`px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.slug} delayMs={idx * 45}>
                <article className="group h-full flex flex-col border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(0,82,156,0.1)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)]">
                  <Link href={`/projects/${project.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#00529C]">
                    <ResilientImage
                      src={project.coverImage}
                      alt={pick(project.title)}
                      variant={project.visualVariant}
                      label={pick(project.companyName)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                      <span className="font-semibold text-[#00AEEF]">{pick(project.category)}</span>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize font-semibold text-[#ED1C24]">{project.status}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#0B1F35] dark:text-white leading-snug line-clamp-2">
                      <Link href={`/projects/${project.slug}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors">
                        {pick(project.title)}
                      </Link>
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2 line-clamp-2 flex-1">
                      {pick(project.summary)}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] group-hover:text-[#ED1C24] transition-colors"
                      >
                        <span>{t('viewProject')}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-5 text-xs font-semibold">
              <Link href="/projects/completed" className="text-slate-600 dark:text-slate-300 hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors">
                {t('completedProjectsLink')}
              </Link>
              <Link href="/projects/ongoing" className="text-slate-600 dark:text-slate-300 hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors">
                {t('ongoingProjectsLink')}
              </Link>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003A70] transition-colors whitespace-nowrap"
            >
              <span>{t('viewAllProjects')}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR CLIENTS (Independent Logo Slider) */}
      <section
        id="our-clients"
        className="scroll-mt-[106px] py-16 bg-[#F4F6F9] dark:bg-[#0D223B] border-t border-slate-200/80 dark:border-white/10 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
              {t('ourClientsEyebrow')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
              {t('ourClientsTitle')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {t('ourClientsSubtitle')}
            </p>
          </div>
          <Link
            href="/clients#our-clients"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t('clientsLink')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <LogoSlider
          items={CLIENTS}
          ariaLabel={t('ourClientsTitle')}
          direction="left"
          speedPxPerSec={32}
          edgeFade="muted"
        />
      </section>

      {/* SECTION 6: OUR PARTNERS (Independent Logo Slider) */}
      <section
        id="our-partners"
        className="scroll-mt-[106px] py-16 bg-white dark:bg-[#071525] border-y border-slate-200/80 dark:border-white/10 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
              {t('ourPartnersEyebrow')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
              {t('ourPartnersTitle')}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {t('ourPartnersSubtitle')}
            </p>
          </div>
          <Link
            href="/clients#our-partners"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t('partnersLink')}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <LogoSlider
          items={PARTNERS}
          ariaLabel={t('ourPartnersTitle')}
          direction="right"
          speedPxPerSec={32}
          edgeFade="white"
        />
      </section>

      {/* SECTION 7: OUR TEAM (Compact 4-Column Grid) */}
      <section
        id="our-team"
        className="scroll-mt-[106px] py-16 lg:py-20 bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200/80 dark:border-white/10 transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
                {t('ourTeamEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
                {t('ourTeamTitle')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {t('ourTeamSubtitle')}
              </p>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('viewAllTeam')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {featuredTeam.map((member, idx) => (
              <Reveal key={member.id} delayMs={idx * 55}>
                <article className="group h-full bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(0,82,156,0.1)]">
                  <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#00529C] via-[#003A70] to-[#071525] flex items-center justify-center">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={pick(member.name)}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="text-center px-3">
                        <div className="w-14 h-14 mx-auto rounded-full bg-white/10 border border-[#00AEEF]/50 flex items-center justify-center mb-2.5">
                          <User className="w-7 h-7 text-[#00AEEF]" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-bold tracking-[0.18em] text-[#F8EF22]">
                          {member.monogram}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-[11px] font-semibold text-[#00AEEF] truncate">
                      {pick(member.entityName)}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#0B1F35] dark:text-white leading-snug mt-0.5 line-clamp-2">
                      {pick(member.name)}
                    </h3>
                    <p className="text-xs font-medium text-[#ED1C24] mt-1 line-clamp-1 flex-1">
                      {pick(member.roleTitle)}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-white/10 flex items-center gap-2">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          onClick={(e) => member.linkedin === '#linkedin' && e.preventDefault()}
                          aria-label="LinkedIn"
                          className="w-7 h-7 border border-slate-200 dark:border-white/20 flex items-center justify-center text-[#00529C] dark:text-slate-200 hover:bg-[#00529C] hover:text-white hover:border-[#00529C] transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label="Email"
                          className="w-7 h-7 border border-slate-200 dark:border-white/20 flex items-center justify-center text-[#00529C] dark:text-slate-200 hover:bg-[#ED1C24] hover:text-white hover:border-[#ED1C24] transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: TESTIMONIALS (Compact Image-Based Gallery + Lightbox) */}
      <section
        id="testimonials"
        className="scroll-mt-[106px] py-16 lg:py-20 bg-white dark:bg-[#071525] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
                {t('testimonialsEyebrow')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
                {t('testimonialsTitle')}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                {t('testimonialsSubtitle')}
              </p>
            </div>
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t('viewAllTestimonials')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <TestimonialGallery compact />
        </div>
      </section>

      {/* SECTION 9: CONTACT US (Info + Interactive Form) */}
      <section
        id="contact-us"
        className="scroll-mt-[106px] py-16 lg:py-20 bg-[#00529C] dark:bg-[#050F1C] text-white"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Contact Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F8EF22] mb-2.5">
                  {t('contactEyebrow')}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.1] text-white">
                  {t('contactTitle')}
                </h2>
                <p className="text-sm text-white/85 leading-relaxed mt-3 max-w-md">
                  {t('contactSubtitle')}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/15 text-sm text-white/90">
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#F8EF22] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pick(SITE_CONTACT.addressFull)}</span>
                </p>
                <p className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="tabular-nums flex flex-col gap-1">
                    {SITE_CONTACT.phonesAll.map((num) => (
                      <a key={num} href={`tel:${num.replace(/\s+/g, '')}`} className="hover:text-[#F8EF22] transition-colors">
                        {num}
                      </a>
                    ))}
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#ED1C24] shrink-0 mt-0.5" aria-hidden="true" />
                  <a href={`mailto:${SITE_CONTACT.email}`} className="hover:text-[#F8EF22] transition-colors">
                    {SITE_CONTACT.email}
                  </a>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{pick(SITE_CONTACT.hours)}</span>
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://www.tsemex.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Official Tsemex website"
                  className="w-9 h-9 border border-white/25 flex items-center justify-center text-white/90 hover:border-[#F8EF22] hover:text-[#F8EF22] transition-colors"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a
                  href="#linkedin"
                  onClick={(e) => e.preventDefault()}
                  aria-label="LinkedIn"
                  className="w-9 h-9 border border-white/25 flex items-center justify-center text-white/90 hover:border-[#00AEEF] hover:text-[#00AEEF] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Interactive Contact Form Column */}
            <div className="lg:col-span-7">
              {contactSubmitted ? (
                <div className="p-8 sm:p-10 bg-white dark:bg-[#0D223B] text-[#0B1F35] dark:text-white border-t-4 border-[#00AEEF] text-center">
                  <CheckCircle2 className="w-10 h-10 text-[#00AEEF] mx-auto mb-3" />
                  <h3 className="font-display text-2xl font-semibold text-[#00529C] dark:text-white">
                    {t('contactFormSuccess')}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-md mx-auto">
                    {contactName}, your inquiry passed validation.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactName('');
                      setContactEmail('');
                      setContactPhone('');
                      setContactMessage('');
                    }}
                    className="mt-6 px-6 py-2.5 bg-[#00529C] text-white text-xs font-semibold hover:bg-[#003A70] cursor-pointer"
                  >
                    {t('contactSendAnother')}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="bg-white dark:bg-[#0D223B] text-[#0B1F35] dark:text-slate-100 p-6 sm:p-8 border-t-4 border-[#ED1C24] space-y-4"
                >
                  {contactError && (
                    <div
                      role="alert"
                      className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-200"
                    >
                      {contactError}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder={t('fullNamePlaceholder')}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-[#F4F6F9] dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00529C] dark:focus:border-[#00AEEF]"
                    />
                    <input
                      type="email"
                      placeholder={t('emailPlaceholder')}
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-[#F4F6F9] dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00529C] dark:focus:border-[#00AEEF]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      placeholder={t('phonePlaceholder')}
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F4F6F9] dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00529C] dark:focus:border-[#00AEEF]"
                    />
                    <select
                      aria-label="Target company"
                      value={contactTarget}
                      onChange={(e) => setContactTarget(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#F4F6F9] dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00529C] dark:focus:border-[#00AEEF]"
                    >
                      <option value="group">Tsemex Business Group</option>
                      {COMPANIES.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {pick(c.name)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    rows={4}
                    placeholder={t('messagePlaceholder')}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 bg-[#F4F6F9] dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00529C] dark:focus:border-[#00AEEF]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-colors cursor-pointer"
                  >
                    <span>{t('contactButton')}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
