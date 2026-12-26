'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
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
import { MegaMenuPanel, type MegaMenuColumnItem } from './MegaMenuPanel';

export function Navbar() {
  const pathname = usePathname() || '/';
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t, pick } = useLanguage();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'about' | 'companies' | 'projects' | 'lang' | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openMenu = useCallback(
    (menu: 'about' | 'companies' | 'projects') => {
      clearCloseTimer();
      setOpenDropdown(menu);
    },
    [clearCloseTimer]
  );

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 150);
  }, [clearCloseTimer]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearCloseTimer();
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      clearCloseTimer();
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [clearCloseTimer]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const handleAnchorClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      clearCloseTimer();
      setOpenDropdown(null);
      setMobileOpen(false);

      if (pathname === '/') {
        const el = document.getElementById(sectionId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.replaceState(null, '', `/#${sectionId}`);
        }
      }
    },
    [clearCloseTimer, pathname]
  );

  const aboutMenuItems: MegaMenuColumnItem[] = [
    {
      id: 'who-we-are',
      eyebrow: '01 · Overview',
      title: t('navWhoWeAre'),
      description: t('aboutMenuWhoDesc'),
      href: '/about#who-we-are',
      ctaLabel: t('learnMore'),
    },
    {
      id: 'mission-vision',
      eyebrow: '02 · Purpose',
      title: t('navMissionVision'),
      description: t('aboutMenuMissionDesc'),
      href: '/about#mission-vision',
      ctaLabel: t('learnMore'),
    },
    {
      id: 'our-team',
      eyebrow: '03 · Leadership',
      title: t('navTeam'),
      description: t('aboutMenuTeamDesc'),
      href: '/team',
      ctaLabel: t('learnMore'),
    },
    {
      id: 'testimonials',
      eyebrow: '04 · Recognition',
      title: t('navTestimonials'),
      description: t('aboutMenuTestimonialsDesc'),
      href: '/testimonials',
      ctaLabel: t('learnMore'),
    },
  ];

  const companyMenuItems: MegaMenuColumnItem[] = DIRECT_COMPANIES.map((company, idx) => ({
    id: company.slug,
    eyebrow: `0${idx + 1} · ${t('megaMenuTitle').split(' ')[0]}`,
    title: pick(company.name),
    description: pick(company.summary),
    href: `/companies/${company.slug}`,
    ctaLabel: t('learnMore'),
    external: true,
    meta: company.subdomainTarget,
  }));

  const projectMenuItems: MegaMenuColumnItem[] = [
    {
      id: 'all-projects',
      eyebrow: '01 · Portfolio',
      title: t('navAllProjects'),
      description: t('projectsMenuAllDesc'),
      href: '/projects',
      ctaLabel: t('learnMore'),
    },
    {
      id: 'completed-projects',
      eyebrow: '02 · Delivered',
      title: t('navCompleted'),
      description: t('projectsMenuCompletedDesc'),
      href: '/projects/completed',
      ctaLabel: t('learnMore'),
    },
    {
      id: 'ongoing-projects',
      eyebrow: '03 · Active',
      title: t('navOngoing'),
      description: t('projectsMenuOngoingDesc'),
      href: '/projects/ongoing',
      ctaLabel: t('learnMore'),
    },
  ];

  const linkClass =
    'nav-underline text-[13px] font-medium whitespace-nowrap shrink-0 text-[#0B1F35] dark:text-slate-100 hover:text-[#00529C] dark:hover:text-[#00AEEF] transition-colors';

  const isAboutOpen = openDropdown === 'about';
  const isCompaniesOpen = openDropdown === 'companies';
  const isProjectsOpen = openDropdown === 'projects';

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

      {/* Main Navigation Header (relative so full-width mega menus span 100% browser width) */}
      <header className="relative bg-white/98 dark:bg-[#0B1F35]/98 backdrop-blur-sm border-b border-slate-200 dark:border-white/10 shadow-[0_2px_16px_rgba(0,82,156,0.06)] transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[70px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]"
            aria-label="Tsemex Business Group Home"
          >
            <BrandMark tone="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-5 2xl:gap-6">
            <Link href="/" data-active={pathname === '/'} className={linkClass}>
              {t('navHome')}
            </Link>

            {/* About Us Full-Width Mega Menu Trigger */}
            <div
              className="inline-flex items-center gap-1 py-2"
              onMouseEnter={() => openMenu('about')}
              onMouseLeave={scheduleClose}
            >
              <Link
                href="/#about-us"
                onClick={(e) => handleAnchorClick(e, 'about-us')}
                data-active={pathname.startsWith('/about') || pathname === '/team' || pathname === '/testimonials'}
                className={linkClass}
              >
                {t('navAbout')}
              </Link>
              <button
                type="button"
                aria-label="Toggle About Us menu"
                aria-expanded={isAboutOpen}
                aria-controls="about-mega-menu"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdown(isAboutOpen ? null : 'about');
                }}
                className="p-0.5 text-[#0B1F35] dark:text-slate-200 hover:text-[#ED1C24] transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isAboutOpen ? 'rotate-180 text-[#ED1C24]' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Our Companies Full-Width Mega Menu Trigger */}
            <div
              className="inline-flex items-center gap-1 py-2"
              onMouseEnter={() => openMenu('companies')}
              onMouseLeave={scheduleClose}
            >
              <Link
                href="/#our-companies"
                onClick={(e) => handleAnchorClick(e, 'our-companies')}
                data-active={pathname.startsWith('/companies')}
                className={linkClass}
              >
                {t('navCompanies')}
              </Link>
              <button
                type="button"
                aria-label="Toggle Our Companies menu"
                aria-expanded={isCompaniesOpen}
                aria-controls="companies-mega-menu"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdown(isCompaniesOpen ? null : 'companies');
                }}
                className="p-0.5 text-[#0B1F35] dark:text-slate-200 hover:text-[#ED1C24] transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isCompaniesOpen ? 'rotate-180 text-[#ED1C24]' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Projects Full-Width Mega Menu Trigger */}
            <div
              className="inline-flex items-center gap-1 py-2"
              onMouseEnter={() => openMenu('projects')}
              onMouseLeave={scheduleClose}
            >
              <Link
                href="/#our-projects"
                onClick={(e) => handleAnchorClick(e, 'our-projects')}
                data-active={pathname.startsWith('/projects')}
                className={linkClass}
              >
                {t('navProjects')}
              </Link>
              <button
                type="button"
                aria-label="Toggle Projects menu"
                aria-expanded={isProjectsOpen}
                aria-controls="projects-mega-menu"
                onClick={() => {
                  clearCloseTimer();
                  setOpenDropdown(isProjectsOpen ? null : 'projects');
                }}
                className="p-0.5 text-[#0B1F35] dark:text-slate-200 hover:text-[#ED1C24] transition-colors cursor-pointer"
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isProjectsOpen ? 'rotate-180 text-[#ED1C24]' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <Link
              href="/#our-clients"
              onClick={(e) => handleAnchorClick(e, 'our-clients')}
              data-active={pathname.startsWith('/clients')}
              className={linkClass}
            >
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
              href="/#contact-us"
              onClick={(e) => handleAnchorClick(e, 'contact-us')}
              className="hidden sm:inline-flex items-center px-4 py-2 bg-[#00529C] text-white text-[13px] font-semibold hover:bg-[#003A70] dark:bg-[#ED1C24] dark:hover:bg-[#C8141B] transition-colors whitespace-nowrap shrink-0"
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

        {/* Reusable Full-Width Mega Menus (Desktop) */}
        <MegaMenuPanel
          id="about-mega-menu"
          regionLabel={t('navAbout')}
          isOpen={isAboutOpen}
          columns={4}
          items={aboutMenuItems}
          footerNote={t('aboutMenuFooterNote')}
          footerLink={{ label: t('aboutMenuFooterLink'), href: '/about' }}
          onMouseEnter={() => openMenu('about')}
          onMouseLeave={scheduleClose}
          onNavigate={() => setOpenDropdown(null)}
        />

        <MegaMenuPanel
          id="companies-mega-menu"
          regionLabel={t('megaMenuTitle')}
          isOpen={isCompaniesOpen}
          columns={3}
          items={companyMenuItems}
          footerNote={t('megaMenuSubtitle')}
          footerLink={{ label: t('viewAllCompanies'), href: '/companies' }}
          onMouseEnter={() => openMenu('companies')}
          onMouseLeave={scheduleClose}
          onNavigate={() => setOpenDropdown(null)}
        />

        <MegaMenuPanel
          id="projects-mega-menu"
          regionLabel={t('navProjects')}
          isOpen={isProjectsOpen}
          columns={3}
          items={projectMenuItems}
          footerNote={t('projectsMenuFooterNote')}
          footerLink={{ label: t('projectsMenuFooterLink'), href: '/projects' }}
          onMouseEnter={() => openMenu('projects')}
          onMouseLeave={scheduleClose}
          onNavigate={() => setOpenDropdown(null)}
        />

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white dark:bg-[#0D223B] border-t border-slate-200 dark:border-white/10 shadow-xl max-h-[calc(100vh-6.5rem)] overflow-y-auto">
            <nav aria-label="Mobile Navigation" className="px-6 py-4 divide-y divide-slate-200/80 dark:divide-white/10">
              <Link href="/" className="block py-3 text-sm font-medium text-[#0B1F35] dark:text-white">
                {t('navHome')}
              </Link>

              {/* About Us Mobile Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'about' ? null : 'about')}
                  className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#0B1F35] dark:text-white cursor-pointer"
                >
                  <span>{t('navAbout')}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#00AEEF] transition-transform ${mobileExpanded === 'about' ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileExpanded === 'about' && (
                  <div className="pb-4 pl-2 pt-1 space-y-3.5">
                    {aboutMenuItems.map((item) => (
                      <div key={item.id} className="pl-3 border-l-2 border-[#ED1C24]/70 dark:border-[#00AEEF]/70">
                        <p className="text-sm font-semibold text-[#C8141B] dark:text-[#FF6B70]">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-1.5 mt-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF]"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Our Companies Mobile Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'companies' ? null : 'companies')}
                  className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#0B1F35] dark:text-white cursor-pointer"
                >
                  <span>{t('navCompanies')}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#00AEEF] transition-transform ${mobileExpanded === 'companies' ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileExpanded === 'companies' && (
                  <div className="pb-4 pl-2 pt-1 space-y-3.5">
                    {companyMenuItems.map((item) => (
                      <div key={item.id} className="pl-3 border-l-2 border-[#ED1C24]/70 dark:border-[#00AEEF]/70">
                        <p className="text-sm font-semibold text-[#C8141B] dark:text-[#FF6B70]">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 mt-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF]"
                        >
                          <span>{item.ctaLabel}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                    <Link
                      href="/companies"
                      className="inline-flex items-center gap-1.5 pt-1 pl-3 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF]"
                    >
                      <span>{t('viewAllCompanies')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Projects Mobile Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileExpanded(mobileExpanded === 'projects' ? null : 'projects')}
                  className="w-full py-3 flex items-center justify-between text-sm font-medium text-[#0B1F35] dark:text-white cursor-pointer"
                >
                  <span>{t('navProjects')}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#00AEEF] transition-transform ${mobileExpanded === 'projects' ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileExpanded === 'projects' && (
                  <div className="pb-4 pl-2 pt-1 space-y-3.5">
                    {projectMenuItems.map((item) => (
                      <div key={item.id} className="pl-3 border-l-2 border-[#ED1C24]/70 dark:border-[#00AEEF]/70">
                        <p className="text-sm font-semibold text-[#C8141B] dark:text-[#FF6B70]">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-1.5 mt-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF]"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/#our-clients"
                onClick={(e) => handleAnchorClick(e, 'our-clients')}
                className="block py-3 text-sm font-medium text-[#0B1F35] dark:text-white"
              >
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
                  href="/#contact-us"
                  onClick={(e) => handleAnchorClick(e, 'contact-us')}
                  className="block w-full text-center px-5 py-3 bg-[#00529C] text-white text-sm font-semibold"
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
