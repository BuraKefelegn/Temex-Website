'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { DIRECT_COMPANIES, SITE_CONTACT } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const pathname = usePathname() || '/';
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t, pick } = useLanguage();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'companies' | 'projects' | 'lang' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const aboutLinks = [
    { label: t('navWhoWeAre'), to: '/about#who-we-are' },
    { label: t('navMissionVision'), to: '/about#mission-vision' },
    { label: t('navTeam'), to: '/team' },
    { label: t('navTestimonials'), to: '/testimonials' },
  ];

  const projectLinks = [
    { label: t('navCompleted'), to: '/projects/completed' },
    { label: t('navOngoing'), to: '/projects/ongoing' },
  ];

  const linkClass =
    'nav-underline text-[13px] font-medium whitespace-nowrap shrink-0 text-[#0B1F35] dark:text-slate-100 hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors';

  return (
    <div ref={navRef} className="sticky top-0 z-50">
      {/* Slim Top Contact Information Bar */}
      <div className="bg-[#00529C] dark:bg-[#050F1C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[11px] sm:text-xs">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0 overflow-hidden">
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/90 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#F8EF22] shrink-0" aria-hidden="true" />
              <span className="truncate">{pick(SITE_CONTACT.addressShort)}</span>
            </span>
            <a
              href={`tel:${SITE_CONTACT.phonePrimary.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-[#F8EF22] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#00AEEF] shrink-0" aria-hidden="true" />
              <span>{SITE_CONTACT.phonePrimary}</span>
            </a>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 text-white/95 hover:text-[#F8EF22] transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5 text-[#00AEEF] shrink-0" aria-hidden="true" />
              <span>{SITE_CONTACT.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://www.tsemex.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official Tsemex website"
              className="text-white/80 hover:text-[#F8EF22] transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
            <a
              href="#linkedin"
              onClick={(e) => e.preventDefault()}
              aria-label="LinkedIn"
              title="LinkedIn URL configurable via Admin Dashboard"
              className="text-white/80 hover:text-[#F8EF22] transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header className="bg-white/98 dark:bg-[#0B1F35]/98 backdrop-blur-sm border-b border-slate-200 dark:border-white/10 shadow-[0_2px_16px_rgba(0,82,156,0.06)] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[70px] flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]" aria-label="Tsemex Business Group Home">
            <BrandMark tone="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-5 2xl:gap-6">
            <Link href="/" data-active={pathname === '/'} className={linkClass}>
              {t('navHome')}
            </Link>

            {/* About Us Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('about')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'about' ? null : 'about')}
                aria-expanded={openDropdown === 'about'}
                data-active={pathname.startsWith('/about') || pathname === '/team' || pathname === '/testimonials'}
                className={`${linkClass} inline-flex items-center gap-1 cursor-pointer`}
              >
                {t('navAbout')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {openDropdown === 'about' && (
                <div className="absolute left-0 top-full pt-3 w-52">
                  <div className="bg-white dark:bg-[#0D223B] border border-slate-200 dark:border-white/15 shadow-xl py-1.5">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.to}
                        href={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-[13px] text-[#0B1F35] dark:text-slate-100 hover:bg-[#F4F6F9] dark:hover:bg-[#112A48] hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors whitespace-nowrap"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Our Companies Dropdown (EXACTLY 3 direct companies, opening in NEW TAB!) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('companies')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'companies' ? null : 'companies')}
                aria-expanded={openDropdown === 'companies'}
                data-active={pathname.startsWith('/companies')}
                className={`${linkClass} inline-flex items-center gap-1 cursor-pointer`}
              >
                {t('navCompanies')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'companies' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {openDropdown === 'companies' && (
                <div className="absolute left-0 top-full pt-3 w-72">
                  <div className="bg-white dark:bg-[#0D223B] border border-slate-200 dark:border-white/15 shadow-xl py-2">
                    {DIRECT_COMPANIES.map((company) => (
                      <a
                        key={company.slug}
                        href={`/companies/${company.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenDropdown(null)}
                        className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-[#F4F6F9] dark:hover:bg-[#112A48] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className="w-8 h-8 shrink-0 text-[10px] font-bold text-white flex items-center justify-center tracking-wider"
                            style={{ backgroundColor: company.accentColor }}
                          >
                            {company.badgeCode}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-[#0B1F35] dark:text-white group-hover:text-[#00529C] dark:group-hover:text-[#00AEEF] truncate">
                              {pick(company.name)}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {company.subdomainTarget || t('opensNewTab')}
                            </p>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#ED1C24] shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Projects Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('projects')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'projects' ? null : 'projects')}
                aria-expanded={openDropdown === 'projects'}
                data-active={pathname.startsWith('/projects')}
                className={`${linkClass} inline-flex items-center gap-1 cursor-pointer`}
              >
                {t('navProjects')}
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${openDropdown === 'projects' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              {openDropdown === 'projects' && (
                <div className="absolute left-0 top-full pt-3 w-52">
                  <div className="bg-white dark:bg-[#0D223B] border border-slate-200 dark:border-white/15 shadow-xl py-1.5">
                    {projectLinks.map((item) => (
                      <Link
                        key={item.to}
                        href={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className="block px-4 py-2.5 text-[13px] text-[#0B1F35] dark:text-slate-100 hover:bg-[#F4F6F9] dark:hover:bg-[#112A48] hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors whitespace-nowrap"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link href="/clients" data-active={pathname.startsWith('/clients')} className={linkClass}>
              {t('navClients')}
            </Link>

            <Link href="/news" data-active={pathname.startsWith('/news')} className={linkClass}>
              {t('navNews')}
            </Link>

            <Link href="/careers" data-active={pathname.startsWith('/careers')} className={linkClass}>
              {t('navCareers')}
            </Link>
          </nav>

          {/* Right Utility Controls: Language, Dark Mode, Contact CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'lang' ? null : 'lang')}
                aria-expanded={openDropdown === 'lang'}
                aria-label="Select language"
                className="inline-flex items-center gap-1 h-9 px-2.5 border border-slate-200 dark:border-white/20 text-xs font-semibold text-[#00529C] dark:text-white hover:border-[#00AEEF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#00AEEF]" aria-hidden="true" />
                <span>{lang === 'en' ? 'EN' : 'አማ'}</span>
                <ChevronDown className="w-3 h-3" aria-hidden="true" />
              </button>
              {openDropdown === 'lang' && (
                <div className="absolute right-0 top-full pt-2 w-36 z-50">
                  <div className="bg-white dark:bg-[#0D223B] border border-slate-200 dark:border-white/15 shadow-xl py-1">
                    <button
                      type="button"
                      onClick={() => {
                        setLang('en');
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        lang === 'en'
                          ? 'bg-[#00529C] text-white'
                          : 'text-[#0B1F35] dark:text-slate-100 hover:bg-[#F4F6F9] dark:hover:bg-[#112A48]'
                      }`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLang('am');
                        setOpenDropdown(null);
                      }}
                      className={`w-full text-left px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        lang === 'am'
                          ? 'bg-[#00529C] text-white'
                          : 'text-[#0B1F35] dark:text-slate-100 hover:bg-[#F4F6F9] dark:hover:bg-[#112A48]'
                      }`}
                    >
                      አማርኛ (Amharic)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('switchToLight') : t('switchToDark')}
              title={theme === 'dark' ? t('switchToLight') : t('switchToDark')}
              className="inline-flex items-center justify-center w-9 h-9 border border-slate-200 dark:border-white/20 text-[#00529C] dark:text-[#F8EF22] hover:border-[#00AEEF] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center px-4 py-2 bg-[#ED1C24] text-white text-[13px] font-semibold hover:bg-[#C8141B] transition-colors whitespace-nowrap shrink-0"
            >
              {t('navContact')}
            </Link>

            {/* Mobile Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-[#00529C] dark:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white dark:bg-[#0D223B] border-t border-slate-200 dark:border-white/10 shadow-xl max-h-[calc(100vh-6.5rem)] overflow-y-auto">
            <nav aria-label="Mobile Navigation" className="px-6 py-4 divide-y divide-slate-200/80 dark:divide-white/10">
              <Link href="/" className="block py-3 text-sm font-medium text-[#0B1F35] dark:text-white">
                {t('navHome')}
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'about' ? null : 'about')}
                  className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#0B1F35] dark:text-white cursor-pointer"
                >
                  <span>{t('navAbout')}</span>
                  <ChevronDown className={`w-4 h-4 text-[#00AEEF] transition-transform ${mobileExpanded === 'about' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'about' && (
                  <div className="pb-3 pl-4 space-y-2">
                    {aboutLinks.map((item) => (
                      <Link key={item.to} href={item.to} className="block py-1 text-sm text-slate-600 dark:text-slate-300">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'companies' ? null : 'companies')}
                  className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#0B1F35] dark:text-white cursor-pointer"
                >
                  <span>{t('navCompanies')}</span>
                  <ChevronDown className={`w-4 h-4 text-[#00AEEF] transition-transform ${mobileExpanded === 'companies' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'companies' && (
                  <div className="pb-3 pl-4 space-y-2.5">
                    {DIRECT_COMPANIES.map((company) => (
                      <a
                        key={company.slug}
                        href={`/companies/${company.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between py-1 text-sm text-slate-600 dark:text-slate-300"
                      >
                        <span>{pick(company.name)}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#ED1C24]" />
                      </a>
                    ))}
                    <Link href="/companies" className="block py-1 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF]">
                      {t('viewAllCompanies')}
                    </Link>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'projects' ? null : 'projects')}
                  className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#0B1F35] dark:text-white cursor-pointer"
                >
                  <span>{t('navProjects')}</span>
                  <ChevronDown className={`w-4 h-4 text-[#00AEEF] transition-transform ${mobileExpanded === 'projects' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'projects' && (
                  <div className="pb-3 pl-4 space-y-2">
                    {projectLinks.map((item) => (
                      <Link key={item.to} href={item.to} className="block py-1 text-sm text-slate-600 dark:text-slate-300">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/clients" className="block py-3 text-sm font-medium text-[#0B1F35] dark:text-white">
                {t('navClients')}
              </Link>
              <Link href="/news" className="block py-3 text-sm font-medium text-[#0B1F35] dark:text-white">
                {t('navNews')}
              </Link>
              <Link href="/careers" className="block py-3 text-sm font-medium text-[#0B1F35] dark:text-white">
                {t('navCareers')}
              </Link>

              <div className="pt-4">
                <Link
                  href="/contact"
                  className="block w-full text-center px-5 py-3 bg-[#ED1C24] text-white text-sm font-semibold"
                >
                  {t('navContact')}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </div>
  );
}
