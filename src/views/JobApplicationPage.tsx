'use client';

import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Upload } from 'lucide-react';
import { getVacancyBySlug, MEDIA_ASSETS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';

interface JobApplicationPageProps {
  slug?: string;
}

export function JobApplicationPage({ slug }: JobApplicationPageProps) {
  const { t, pick } = useLanguage();
  const vacancy = slug ? getVacancyBySlug(slug) : undefined;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [fileName, setFileName] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('Please attach a CV file smaller than 5 MB.');
      return;
    }
    setError('');
    setFileName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setError('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please confirm your consent for recruitment review.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const title = vacancy ? pick(vacancy.title) : 'General Application';

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navCareers')}
        title={title}
        subtitle={vacancy ? `${pick(vacancy.companyName)} · ${pick(vacancy.location)}` : 'Submit your application across Tsemex Business Group companies.'}
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navCareers'), to: '/careers' }, { label: t('applyNow') }]}
        image={MEDIA_ASSETS.corporateAtrium}
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <aside className="lg:col-span-4 space-y-6 order-2 lg:order-1">
            <Link href="/careers" className="inline-flex items-center gap-2 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF]">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t('exploreVacancies')}</span>
            </Link>
            {vacancy && (
              <div className="bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200 dark:border-white/10 p-7 space-y-5">
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00529C] dark:text-[#00AEEF] mb-3">
                    Responsibilities
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {vacancy.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2"><span className="text-[#ED1C24]">—</span><span>{pick(r)}</span></li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-200 dark:border-white/10">
                  <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#00529C] dark:text-[#00AEEF] mb-3">
                    Qualifications
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                    {vacancy.qualifications.map((q, i) => (
                      <li key={i} className="flex items-start gap-2"><span className="text-[#ED1C24]">—</span><span>{pick(q)}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </aside>

          <div className="lg:col-span-8 order-1 lg:order-2">
            {submitted ? (
              <div className="p-10 bg-[#F4F6F9] dark:bg-[#0D223B] border border-[#00AEEF] text-center">
                <CheckCircle2 className="w-10 h-10 text-[#00AEEF] mx-auto mb-4" />
                <h2 className="font-display text-3xl font-semibold text-[#00529C] dark:text-white">Application Validated</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 max-w-md mx-auto">
                  Thank you, {fullName}. Backend persistence and email delivery will connect when Phase 2 launches.
                </p>
                <Link href="/careers" className="inline-block mt-7 px-6 py-3 bg-[#00529C] text-white text-xs font-semibold">
                  {t('exploreVacancies')}
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] p-8 sm:p-10 space-y-5">
                <h2 className="font-display text-3xl font-semibold text-[#00529C] dark:text-white">Candidate Details</h2>
                {error && <div role="alert" className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-200">{error}</div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input type="text" placeholder="Full Name *" value={fullName} onChange={(e) => setFullName(e.target.value)} required className="w-full px-4 py-3 bg-white dark:bg-[#0D223B] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                  <input type="email" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 bg-white dark:bg-[#0D223B] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                </div>
                <input type="tel" placeholder="Telephone Number *" value={phone} onChange={(e) => setPhone(e.target.value)} required className="w-full px-4 py-3 bg-white dark:bg-[#0D223B] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                <label htmlFor="cv-upload" className="flex items-center justify-between gap-4 px-4 py-4 border border-dashed border-slate-300 dark:border-white/25 bg-[#F4F6F9] dark:bg-[#0D223B] cursor-pointer">
                  <span className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <Upload className="w-4 h-4 text-[#00AEEF]" />
                    {fileName || 'Attach CV / Resume (PDF or DOC, max 5 MB)'}
                  </span>
                  <span className="text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] underline">Browse</span>
                </label>
                <input id="cv-upload" type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="sr-only" />
                <textarea rows={4} placeholder="Cover note / summary" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-[#0D223B] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 accent-[#00529C]" />
                  <span>I confirm that the submitted details are accurate.</span>
                </label>
                <button type="submit" className="px-8 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-colors cursor-pointer">
                  {t('applyNow')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
