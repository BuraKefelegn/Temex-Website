'use client';

import { Linkedin, Mail, User } from 'lucide-react';
import { MEDIA_ASSETS, TEAM_MEMBERS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function TeamPage() {
  const { pick } = useLanguage();
  const sortedTeam = [...TEAM_MEMBERS].sort((a, b) => a.order - b.order);

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow="Leadership & Governance"
        title="Our Team & Executive Leadership"
        subtitle="Portrait-ready executive cards designed for Tsemex Business Group leadership photos, biographies, and official profiles uploaded through the Admin Dashboard."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about' },
          { label: 'Our Team' },
        ]}
        image={MEDIA_ASSETS.corporateAtrium}
      />

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {sortedTeam.map((member, idx) => (
              <Reveal key={member.id} delayMs={idx * 75}>
                <article className="group h-full bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(0,82,156,0.12)] dark:hover:shadow-[0_16px_34px_rgba(0,0,0,0.4)]">
                  {/* Consistent 3:4 Portrait Container */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-[#00529C] via-[#003A70] to-[#071525] flex flex-col items-center justify-center">
                    {member.photoUrl ? (
                      <img
                        src={member.photoUrl}
                        alt={pick(member.name)}
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="text-center px-6">
                        <div className="w-20 h-20 mx-auto rounded-full bg-white/10 border border-[#00AEEF]/50 flex items-center justify-center text-white mb-4">
                          <User className="w-9 h-9 text-[#00AEEF]" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <span className="font-mono text-sm font-bold tracking-[0.2em] text-[#F8EF22]">
                          {member.monogram}
                        </span>
                        <p className="text-[11px] text-white/70 mt-2">
                          Portrait upload slot
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-semibold text-[#00AEEF] mb-1">
                      {pick(member.entityName)}
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#0B1F35] dark:text-white leading-snug">
                      {pick(member.name)}
                    </h2>
                    <p className="text-xs font-semibold text-[#ED1C24] mt-1">
                      {pick(member.roleTitle)}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3 flex-1">
                      {pick(member.bio)}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-200 dark:border-white/10 flex items-center gap-3">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          onClick={(e) => member.linkedin === '#linkedin' && e.preventDefault()}
                          aria-label="LinkedIn"
                          className="w-8 h-8 border border-slate-200 dark:border-white/20 flex items-center justify-center text-[#00529C] dark:text-slate-200 hover:bg-[#00529C] hover:text-white hover:border-[#00529C] transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          aria-label="Email"
                          className="w-8 h-8 border border-slate-200 dark:border-white/20 flex items-center justify-center text-[#00529C] dark:text-slate-200 hover:bg-[#ED1C24] hover:text-white hover:border-[#ED1C24] transition-colors"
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

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
            Administrators will be able to upload team portraits, edit English &amp; Amharic biographies, add social links, reorder members, and publish/unpublish profiles from the Phase 2 Admin Dashboard.
          </p>
        </div>
      </section>
    </div>
  );
}
