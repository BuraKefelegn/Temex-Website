'use client';

import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANIES, getCompanyBySlug, getProjectsByCompany } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

interface CompanyProfilePageProps {
  slug: string;
}

export function CompanyProfilePage({ slug }: CompanyProfilePageProps) {
  const { t, pick } = useLanguage();
  const company = getCompanyBySlug(slug);

  if (!company) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-28 text-center">
        <h1 className="font-display text-4xl text-[#00529C] dark:text-white">Company Not Found</h1>
        <Link href="/companies" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#00529C] text-white text-sm font-semibold">
          <span>{t('navCompanies')}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  const relatedProjects = getProjectsByCompany(company.slug);
  const childUnits = company.childUnitSlugs
    ? COMPANIES.filter((c) => company.childUnitSlugs!.includes(c.slug))
    : [];

  const breadcrumbs = [
    { label: t('navHome'), to: '/' },
    { label: t('navCompanies'), to: '/companies' },
    ...(company.parentSlug && company.parentName
      ? [{ label: pick(company.parentName), to: `/companies/${company.parentSlug}` }]
      : []),
    { label: pick(company.name) },
  ];

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={company.subdomainTarget ? `${company.subdomainTarget}` : pick(company.parentName || '')}
        title={pick(company.name)}
        subtitle={pick(company.summary)}
        breadcrumbs={breadcrumbs}
        image={company.coverImage}
        variant={company.coverVariant}
      />

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24]">
              Company Overview
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
              {pick(company.sector)}
            </h2>
            <div className="w-12 h-[3px] bg-[#00AEEF] my-4" />
            {company.overview.map((paragraph, idx) => (
              <p key={idx} className="text-base text-slate-600 dark:text-slate-300 leading-[1.75]">
                {pick(paragraph)}
              </p>
            ))}
          </div>

          <aside className="lg:col-span-5 bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200 dark:border-white/10 p-8 self-start">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00529C] dark:text-[#00AEEF] mb-5">
              Core Business Activities
            </h3>
            <ul className="space-y-3 text-sm text-slate-700 dark:text-slate-200">
              {company.activities.map((activity, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[#ED1C24] font-bold" aria-hidden="true">—</span>
                  <span>{pick(activity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-slate-200 dark:border-white/10 space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-[#0B1F35] dark:text-white text-sm">{pick(company.contactDesk)}</p>
              <p className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#00AEEF] shrink-0" />
                <span className="tabular-nums">{company.phone}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#ED1C24] shrink-0" />
                <span>{company.email}</span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00529C] dark:text-[#F8EF22] shrink-0 mt-0.5" />
                <span>{pick(company.locationNote)}</span>
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 bg-[#ED1C24] text-white text-xs font-semibold hover:bg-[#C8141B] transition-colors"
              >
                <span>{t('navContact')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-20 bg-[#F4F6F9] dark:bg-[#0D223B] border-y border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white mb-12">
            Key Services &amp; Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {company.services.map((service, idx) => (
              <Reveal key={idx} delayMs={idx * 70}>
                <div className="h-full bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 p-8">
                  <span className="text-xs font-bold text-[#ED1C24] tabular-nums">0{idx + 1}.</span>
                  <h3 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white mt-3">
                    {pick(service.title)}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
                    {pick(service.description)}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {childUnits.length > 0 && (
        <section className="py-20 bg-[#00529C] dark:bg-[#071525] text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-12">
              Business Units Under {pick(company.name)}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {childUnits.map((unit) => (
                <Link
                  key={unit.slug}
                  href={`/companies/${unit.slug}`}
                  className="group bg-white/10 dark:bg-[#112A48] border border-white/15 overflow-hidden flex flex-col hover:border-[#F8EF22] transition-colors"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <ResilientImage
                      src={unit.coverImage}
                      alt={pick(unit.name)}
                      variant={unit.coverVariant}
                      label={pick(unit.shortName)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-7 flex flex-col flex-1">
                    <h3 className="font-display text-2xl font-semibold text-white group-hover:text-[#F8EF22]">
                      {pick(unit.name)}
                    </h3>
                    <p className="text-sm text-white/80 mt-2.5 flex-1">{pick(unit.summary)}</p>
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#00AEEF] mt-5">
                      <span>{t('learnMore')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="py-20 bg-white dark:bg-[#071525]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white mb-12">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedProjects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] overflow-hidden flex flex-col hover:border-[#00AEEF] transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#00529C]">
                    <ResilientImage
                      src={project.coverImage}
                      alt={pick(project.title)}
                      variant={project.visualVariant}
                      label={pick(project.companyName)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-7">
                    <p className="text-xs text-[#ED1C24] font-semibold capitalize mb-1.5">
                      {pick(project.category)} · {project.status}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white group-hover:text-[#00529C] dark:group-hover:text-[#00AEEF]">
                      {pick(project.title)}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
