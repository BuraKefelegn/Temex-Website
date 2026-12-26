'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Share2 } from 'lucide-react';
import { getNewsBySlug, NEWS_ARTICLES } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { ResilientImage } from '../components/ResilientImage';

interface NewsDetailPageProps {
  slug: string;
}

export function NewsDetailPage({ slug }: NewsDetailPageProps) {
  const { t, pick } = useLanguage();
  const article = getNewsBySlug(slug);
  const [copied, setCopied] = useState(false);

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-28 text-center">
        <h1 className="font-display text-4xl text-[#00529C] dark:text-white">Article Not Found</h1>
        <Link href="/news" className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-[#00529C] text-white text-sm font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>{t('navNews')}</span>
        </Link>
      </div>
    );
  }

  const related = NEWS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleCopy = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <header className="bg-[#00529C] dark:bg-[#0D223B] text-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <Link href="/news" className="inline-flex items-center gap-2 text-xs text-white/80 hover:text-[#F8EF22] mb-8">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t('newsAll')}</span>
          </Link>
          <div className="flex flex-wrap items-center gap-2.5 text-xs mb-4">
            <span className="font-semibold text-[#F8EF22] uppercase tracking-[0.12em]">{article.category}</span>
            <span className="text-white/40">·</span>
            <span className="text-white/80">{pick(article.dateLabel)}</span>
            <span className="text-white/40">·</span>
            <span className="text-white/80">{article.readTime}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.1] text-white">
            {pick(article.title)}
          </h1>
          <p className="text-base sm:text-lg text-white/85 leading-relaxed mt-6">
            {pick(article.excerpt)}
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 lg:px-10 -mt-10 relative z-10">
        <div className="aspect-[16/9] overflow-hidden bg-[#00529C] shadow-2xl">
          <ResilientImage src={article.coverImage} alt={pick(article.title)} className="w-full h-full object-cover" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-16 lg:py-20">
        <div className="space-y-6 text-base sm:text-[17px] text-slate-700 dark:text-slate-200 leading-[1.85]">
          {article.paragraphs.map((p, idx) => (
            <p key={idx}>{pick(p)}</p>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-500 dark:text-slate-400">Tsemex Business Group</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 border border-slate-300 dark:border-white/20 text-xs font-semibold hover:border-[#00AEEF] cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#00AEEF]" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied' : 'Share'}</span>
          </button>
        </div>
      </div>

      <section className="py-16 bg-[#F4F6F9] dark:bg-[#0D223B] border-t border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl font-semibold text-[#00529C] dark:text-white mb-10">More Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="group bg-white dark:bg-[#112A48] border border-slate-200 dark:border-white/10 p-6 flex flex-col hover:border-[#00AEEF] transition-colors"
              >
                <span className="text-xs font-semibold text-[#ED1C24] mb-2">{item.category}</span>
                <h3 className="font-display text-xl font-semibold text-[#0B1F35] dark:text-white group-hover:text-[#00529C] dark:group-hover:text-[#00AEEF] flex-1">
                  {pick(item.title)}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529C] dark:text-[#00AEEF] mt-5">
                  {t('readArticle')}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
