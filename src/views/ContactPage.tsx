'use client';

import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANIES, MEDIA_ASSETS, SITE_CONTACT } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';

export function ContactPage() {
  const { t, pick } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [targetEntity, setTargetEntity] = useState('group');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navContact')}
        title={t('contactTitle')}
        subtitle={t('contactSubtitle')}
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navContact') }]}
        image={MEDIA_ASSETS.heroSkyline}
      />

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
              {t('directInquiries')}
            </h2>
            <div className="space-y-5 pt-4 border-t border-slate-200 dark:border-white/10 text-sm text-slate-700 dark:text-slate-200">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#ED1C24] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F35] dark:text-white">Head Office</p>
                  <p className="mt-1">{pick(SITE_CONTACT.addressFull)}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F35] dark:text-white">Telephone</p>
                  <div className="mt-1 tabular-nums space-y-1 flex flex-col">
                    {SITE_CONTACT.phonesAll.map((num) => (
                      <a key={num} href={`tel:${num.replace(/\s+/g, '')}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF]">
                        {num}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#00529C] dark:text-[#F8EF22] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F35] dark:text-white">Email</p>
                  <a href={`mailto:${SITE_CONTACT.email}`} className="mt-1 inline-block hover:text-[#00529C] dark:hover:text-[#00AEEF]">
                    {SITE_CONTACT.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#00AEEF] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#0B1F35] dark:text-white">Hours</p>
                  <p className="mt-1">{pick(SITE_CONTACT.hours)}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-10 bg-[#F4F6F9] dark:bg-[#0D223B] border border-[#00AEEF] text-center">
                <CheckCircle2 className="w-10 h-10 text-[#00AEEF] mx-auto mb-4" />
                <h2 className="font-display text-3xl font-semibold text-[#00529C] dark:text-white">Message Received</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 max-w-md mx-auto">
                  Thank you, {name}. Your inquiry passed validation. Backend inbox storage will connect in Phase 2.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setMessage('');
                  }}
                  className="mt-7 px-6 py-3 bg-[#00529C] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-[#F4F6F9] dark:bg-[#0D223B] border border-slate-200 dark:border-white/10 p-8 sm:p-10 space-y-5">
                <h2 className="font-display text-3xl font-semibold text-[#00529C] dark:text-white">
                  {t('contactButton')}
                </h2>
                {error && <div role="alert" className="p-3 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-200">{error}</div>}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input type="text" placeholder="Full Name *" value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-3 bg-white dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                  <input type="email" placeholder="Email Address *" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full px-4 py-3 bg-white dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input type="tel" placeholder="Telephone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-4 py-3 bg-white dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                  <select
                    aria-label="Target company"
                    value={targetEntity}
                    onChange={(e) => setTargetEntity(e.target.value)}
                    className="w-full px-4 py-3 bg-white dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]"
                  >
                    <option value="group">Tsemex Business Group</option>
                    {COMPANIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {pick(c.name)}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea rows={5} placeholder="Message *" value={message} onChange={(e) => setMessage(e.target.value)} required className="w-full px-4 py-3 bg-white dark:bg-[#112A48] border border-slate-300 dark:border-white/20 text-sm focus:outline-none focus:border-[#00AEEF]" />
                <button type="submit" className="px-8 py-3.5 bg-[#ED1C24] text-white text-sm font-semibold hover:bg-[#C8141B] transition-colors cursor-pointer">
                  {t('contactButton')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
