'use client';

import { Globe, Linkedin, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { COMPANIES, SITE_CONTACT } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { BrandMark } from './BrandMark';

export function Footer() {
  const { t, pick } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#071525] text-white border-t border-[#00AEEF]/25">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="Tsemex Business Group Home" className="inline-block">
              <BrandMark tone="light" size="footer" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {t('footerSummary')}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.tsemex.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Official Tsemex website"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#00AEEF] hover:text-[#00AEEF] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="LinkedIn"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#00AEEF] hover:text-[#00AEEF] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#share"
                onClick={(e) => {
                  e.preventDefault();
                  navigator.clipboard?.writeText(window.location.origin);
                }}
                aria-label="Copy link"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/80 hover:border-[#00AEEF] hover:text-[#00AEEF] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00AEEF] mb-5">
              {t('quickLinks')}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><Link href="/about" className="hover:text-white transition-colors">{t('navAbout')}</Link></li>
              <li><Link href="/team" className="hover:text-white transition-colors">{t('navTeam')}</Link></li>
              <li><Link href="/testimonials" className="hover:text-white transition-colors">{t('navTestimonials')}</Link></li>
              <li><Link href="/projects/completed" className="hover:text-white transition-colors">{t('navCompleted')}</Link></li>
              <li><Link href="/projects/ongoing" className="hover:text-white transition-colors">{t('navOngoing')}</Link></li>
              <li><Link href="/clients" className="hover:text-white transition-colors">{t('navClients')}</Link></li>
              <li><Link href="/news" className="hover:text-white transition-colors">{t('navNews')}</Link></li>
              <li><Link href="/careers" className="hover:text-white transition-colors">{t('navCareers')}</Link></li>
            </ul>
          </div>

          {/* Group Companies */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00AEEF] mb-5">
              {t('ourCompaniesFooter')}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {COMPANIES.map((company) => (
                <li key={company.slug}>
                  {company.tier === 'direct' ? (
                    <a
                      href={`/companies/${company.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {pick(company.name)}
                    </a>
                  ) : (
                    <Link
                      href={`/companies/${company.slug}`}
                      className="hover:text-white transition-colors inline-flex items-baseline gap-2"
                    >
                      <span className="text-[#00AEEF] text-xs" aria-hidden="true">—</span>
                      <span>{pick(company.name)}</span>
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#00AEEF] mb-5">
              {t('corporateDesk')}
            </h3>
            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F8EF22] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{pick(SITE_CONTACT.addressFull)}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#00AEEF] shrink-0 mt-0.5" aria-hidden="true" />
                <span className="tabular-nums space-y-1 flex flex-col">
                  {SITE_CONTACT.phonesAll.map((num) => (
                    <a key={num} href={`tel:${num.replace(/\s+/g, '')}`} className="hover:text-white transition-colors">
                      {num}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#ED1C24] shrink-0 mt-0.5" aria-hidden="true" />
                <a href={`mailto:${SITE_CONTACT.email}`} className="hover:text-white transition-colors">
                  {SITE_CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} {t('copyright')}</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-white transition-colors">{t('navContact')}</Link>
            <Link href="/careers" className="hover:text-white transition-colors">{t('navCareers')}</Link>
            <Link href="/admin" className="hover:text-[#00AEEF] transition-colors">{t('adminPortal')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
