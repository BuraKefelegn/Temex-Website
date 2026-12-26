'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';

interface ProjectDetailPageProps {
  slug: string;
}

export function ProjectDetailPage({ slug }: ProjectDetailPageProps) {
  const { t, pick } = useLanguage();
  const project = getProjectBySlug(slug);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-28 text-center">
        <h1 className="font-display text-4xl text-[#00529C] dark:text-white">Project Not Found</h1>
        <Link href="/projects/completed" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#00529C] text-white text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>{t('navProjects')}</span>
        </Link>
      </div>
    );
  }

  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 2);
  const currentImg = project.galleryImages[activeImageIdx] || project.coverImage;

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={`${pick(project.category)} · ${project.status}`}
        title={pick(project.title)}
        subtitle={pick(project.summary)}
        breadcrumbs={[
          { label: t('navHome'), to: '/' },
          {
            label: project.status === 'completed' ? t('navCompleted') : t('navOngoing'),
            to: project.status === 'completed' ? '/projects/completed' : '/projects/ongoing',
          },
          { label: pick(project.title) },
        ]}
        image={project.coverImage}
        variant={project.visualVariant}
      />

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8">
            <div className="aspect-[16/10] overflow-hidden bg-[#00529C]">
              <ResilientImage
                src={currentImg}
                alt={pick(project.title)}
                variant={activeImageIdx === 0 ? project.visualVariant : 'photo'}
                label={pick(project.title)}
                className="w-full h-full object-cover"
              />
            </div>

            {project.galleryImages.length > 1 && (
              <div className="flex items-center gap-3 mt-4">
                {project.galleryImages.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`w-28 aspect-[16/10] overflow-hidden border-2 cursor-pointer ${
                      activeImageIdx === idx ? 'border-[#ED1C24]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <ResilientImage src={img} alt="Gallery thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-10 space-y-4">
              {project.description.map((para, idx) => (
                <p key={idx} className="text-base text-slate-600 dark:text-slate-300 leading-[1.75]">
                  {pick(para)}
                </p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-200 dark:border-white/10">
              <h2 className="font-display text-2xl font-semibold text-[#00529C] dark:text-white mb-4">
                Scope Highlights
              </h2>
              <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {project.scopeHighlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-[#ED1C24] font-bold">—</span>
                    <span>{pick(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200 dark:border-white/10 p-8">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00529C] dark:text-[#00AEEF] mb-6">
                Project Dossier
              </h2>
              <dl className="divide-y divide-slate-200 dark:divide-white/10 text-sm">
                <div className="py-3 first:pt-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Status</dt>
                  <dd className="font-semibold text-[#ED1C24] capitalize mt-0.5">{project.status}</dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Company</dt>
                  <dd className="mt-0.5">
                    <Link href={`/companies/${project.companySlug}`} className="font-semibold text-[#00529C] dark:text-white hover:text-[#00AEEF]">
                      {pick(project.companyName)}
                    </Link>
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Location</dt>
                  <dd className="text-slate-700 dark:text-slate-200 mt-0.5">{pick(project.location)}</dd>
                </div>
                <div className="py-3 last:pb-0">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Source</dt>
                  <dd className="text-slate-700 dark:text-slate-200 mt-0.5">{pick(project.timeframeLabel)}</dd>
                </div>
              </dl>
              <Link
                href="/contact"
                className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#ED1C24] text-white text-xs font-semibold hover:bg-[#C8141B] transition-colors"
              >
                <span>{t('navContact')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 bg-[#F4F6F9] dark:bg-[#0D223B] border-t border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl font-semibold text-[#00529C] dark:text-white mb-8">More Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/projects/${item.slug}`}
                className="group bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 p-5 flex items-center gap-5 hover:border-[#00AEEF] transition-colors"
              >
                <div className="w-28 h-20 shrink-0 overflow-hidden bg-[#00529C]">
                  <ResilientImage src={item.coverImage} alt={pick(item.title)} variant={item.visualVariant} label={pick(item.companyName)} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-xs text-[#ED1C24] capitalize font-semibold">{item.status}</p>
                  <h3 className="font-display text-xl font-semibold text-[#0B1F35] dark:text-white group-hover:text-[#00529C] dark:group-hover:text-[#00AEEF] mt-1">
                    {pick(item.title)}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
