'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { COMPANIES, MEDIA_ASSETS, PROJECTS, ProjectStatus } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface ProjectsPageProps {
  mode: 'all' | ProjectStatus;
}

export function ProjectsPage({ mode }: ProjectsPageProps) {
  const { t, pick } = useLanguage();
  const [companyFilter, setCompanyFilter] = useState<string>('all');

  const baseList = mode === 'all' ? PROJECTS : PROJECTS.filter((p) => p.status === mode);
  const visibleProjects =
    companyFilter === 'all' ? baseList : baseList.filter((p) => p.companySlug === companyFilter);

  const title =
    mode === 'completed'
      ? t('navCompleted')
      : mode === 'ongoing'
        ? t('navOngoing')
        : t('navProjects');

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navProjects')}
        title={title}
        subtitle="Key infrastructure, wastewater treatment, water supply, construction, and hospitality projects migrated from tsemex.com."
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navProjects') }, { label: title }]}
        image={mode === 'ongoing' ? MEDIA_ASSETS.rayconConstruction : MEDIA_ASSETS.globalEnterprise}
      />

      <section className="py-5 bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 self-start">
            <Link href="/projects" className={`px-4 py-2 text-xs font-semibold ${mode === 'all' ? 'bg-[#00529C] text-white' : 'text-slate-600 dark:text-slate-300'}`}>
              {t('filterAll')}
            </Link>
            <Link href="/projects/completed" className={`px-4 py-2 text-xs font-semibold ${mode === 'completed' ? 'bg-[#00529C] text-white' : 'text-slate-600 dark:text-slate-300'}`}>
              {t('filterCompleted')}
            </Link>
            <Link href="/projects/ongoing" className={`px-4 py-2 text-xs font-semibold ${mode === 'ongoing' ? 'bg-[#00529C] text-white' : 'text-slate-600 dark:text-slate-300'}`}>
              {t('filterOngoing')}
            </Link>
          </div>

          <select
            aria-label="Filter projects by company"
            value={companyFilter}
            onChange={(e) => setCompanyFilter(e.target.value)}
            className="bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/15 px-3 py-2 text-xs text-[#0B1F35] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#00AEEF]"
          >
            <option value="all">All Companies &amp; Units</option>
            {COMPANIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {pick(c.name)}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {visibleProjects.length === 0 ? (
            <div className="py-16 text-center bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200 dark:border-white/10 px-6">
              <p className="font-display text-2xl text-[#00529C] dark:text-white">No projects match this filter</p>
              <button
                type="button"
                onClick={() => setCompanyFilter('all')}
                className="mt-5 px-5 py-2.5 bg-[#00529C] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {visibleProjects.map((project, idx) => (
                <Reveal key={project.slug} delayMs={idx * 45}>
                  <article className="group h-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md">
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
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-1.5">
                        <span className="font-semibold text-[#00AEEF]">{pick(project.category)}</span>
                        <span>·</span>
                        <span className="capitalize font-semibold text-[#ED1C24]">{project.status}</span>
                      </div>
                      <h2 className="font-display text-lg font-semibold text-[#0B1F35] dark:text-white leading-snug line-clamp-2">
                        <Link href={`/projects/${project.slug}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF]">
                          {pick(project.title)}
                        </Link>
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed line-clamp-3 flex-1">
                        {pick(project.summary)}
                      </p>
                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
                        <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] group-hover:text-[#ED1C24]">
                          <span>{t('viewProject')}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
