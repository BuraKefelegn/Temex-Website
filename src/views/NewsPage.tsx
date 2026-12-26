'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, NEWS_ARTICLES } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';

const CATEGORIES = ['All', 'Corporate', 'Water & MEP', 'Real Estate', 'Construction'] as const;

export function NewsPage() {
  const { t, pick } = useLanguage();
  const [category, setCategory] = useState<string>('All');

  const visible = category === 'All' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.category === category);

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('newsEyebrow')}
        title={t('newsTitle')}
        subtitle="Corporate announcements, water & electromechanical engineering highlights, and hospitality developments."
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navNews') }]}
        image={MEDIA_ASSETS.heroSkyline}
      />

      <section className="py-5 bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold cursor-pointer transition-colors ${
                category === cat
                  ? 'bg-[#00529C] text-white'
                  : 'bg-white dark:bg-[#112A48] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/15 hover:border-[#00AEEF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((article, idx) => (
            <Reveal key={article.slug} delayMs={idx * 50}>
              <article className="group h-full border border-slate-200 dark:border-white/10 bg-white dark:bg-[#112A48] overflow-hidden flex flex-col transition-all hover:-translate-y-0.5 hover:shadow-md">
                <Link href={`/news/${article.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#00529C]">
                  <ResilientImage
                    src={article.coverImage}
                    alt={pick(article.title)}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </Link>
                <div className="p-5 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mb-2">
                    <span className="font-semibold text-[#ED1C24]">{article.category}</span>
                    <span>·</span>
                    <span>{pick(article.dateLabel)}</span>
                    <span>·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-semibold text-[#0B1F35] dark:text-white leading-snug line-clamp-2">
                    <Link href={`/news/${article.slug}`} className="hover:text-[#00529C] dark:hover:text-[#00AEEF]">
                      {pick(article.title)}
                    </Link>
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2 line-clamp-3 flex-1">
                    {pick(article.excerpt)}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/10">
                    <Link href={`/news/${article.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] group-hover:text-[#ED1C24]">
                      <span>{t('readArticle')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
