'use client';

import { ArrowRight, Compass, ShieldCheck, Target } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/siteData';
import { useLanguage } from '../context/LanguageContext';
import Link from 'next/link';
import { PageHero } from '../components/PageHero';
import { ResilientImage } from '../components/ResilientImage';
import { Reveal } from '../components/Reveal';
import { TestimonialGallery } from '../components/TestimonialGallery';

export function AboutPage() {
  const { t, lang } = useLanguage();

  return (
    <div className="bg-white dark:bg-[#071525] text-[#0B1F35] dark:text-slate-100 transition-colors">
      <PageHero
        eyebrow={t('navAbout')}
        title={
          lang === 'am'
            ? 'ከ2001 ጀምሮ የላቀ ጥራት፣ የንግድ ስነ-ምግባር እና እድገት'
            : 'Quality, Ethics & Multi-Sector Growth Since 2001'
        }
        subtitle={
          lang === 'am'
            ? 'ስለ ጸሜክስ ቢዝነስ ግሩፕ ታሪክ፣ ተልዕኮ፣ ራዕይ፣ አመራር እና የደንበኞች ምስክርነት ይወቁ።'
            : 'Official corporate overview, Mission & Vision preserved from tsemex.com, executive structure, and stakeholder testimonials.'
        }
        breadcrumbs={[{ label: t('navHome'), to: '/' }, { label: t('navAbout') }]}
        image={MEDIA_ASSETS.corporateAtrium}
      />

      {/* Anchor Bar */}
      <div className="bg-[#F4F6F9] dark:bg-[#0D223B] border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center gap-6 overflow-x-auto py-3.5 text-xs font-semibold text-[#00529C] dark:text-slate-200">
          <a href="#who-we-are" className="hover:text-[#ED1C24] whitespace-nowrap">{t('navWhoWeAre')}</a>
          <a href="#mission-vision" className="hover:text-[#ED1C24] whitespace-nowrap">{t('navMissionVision')}</a>
          <Link href="/team" className="hover:text-[#ED1C24] whitespace-nowrap">{t('navTeam')}</Link>
          <a href="#testimonials" className="hover:text-[#ED1C24] whitespace-nowrap">{t('navTestimonials')}</a>
        </div>
      </div>

      {/* Who We Are */}
      <section id="who-we-are" className="py-20 lg:py-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-3">
              01. {t('navWhoWeAre')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white leading-tight">
              {t('aboutTitle')}
            </h2>
            <div className="w-12 h-[3px] bg-[#00AEEF] my-6" />
            <div className="space-y-4 text-base text-slate-600 dark:text-slate-300 leading-[1.75]">
              <p>{t('aboutP1')}</p>
              <p>{t('aboutP2')}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Source: Verified corporate profile migrated from tsemex.com.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/team"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00529C] text-white text-sm font-semibold hover:bg-[#003A70] transition-colors"
              >
                <span>{t('navTeam')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/companies"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#00529C] dark:border-[#00AEEF] text-[#00529C] dark:text-[#00AEEF] text-sm font-semibold hover:bg-[#00529C] hover:text-white transition-colors"
              >
                <span>{t('navCompanies')}</span>
              </Link>
            </div>
          </Reveal>
          <Reveal delayMs={100} className="lg:col-span-6 min-h-[320px] overflow-hidden bg-[#F4F6F9]">
            <ResilientImage
              src={MEDIA_ASSETS.globalEnterprise}
              alt="Tsemex Global Enterprise Plc complex"
              className="w-full h-full object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision (Preserved from tsemex.com) */}
      <section id="mission-vision" className="py-20 lg:py-24 bg-[#00529C] dark:bg-[#0D223B] text-white scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#F8EF22] mb-3">
              02. {t('navMissionVision')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
              {lang === 'am' ? 'ተልዕኮ፣ ራዕይ እና እሴቶቻችን' : 'Official Mission, Vision & Ethics'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal>
              <div className="h-full p-8 bg-white/10 dark:bg-[#112A48] border border-white/15">
                <Target className="w-7 h-7 text-[#F8EF22] mb-5" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-semibold text-white mb-3">
                  {lang === 'am' ? 'ተልዕኮአችን' : 'Our Mission'}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  {lang === 'am'
                    ? 'በላቀ ጥራት፣ በጠንካራ ምህንድስና፣ በንግድ ስነ-ምግባር፣ በግልጽነት እና በከፍተኛ የደንበኞች አገልግሎት የደንበኞችን ተስፋ በማለፍ ማርካት።'
                    : 'To satisfy valued customers by exceeding expectations through superior quality, robust engineering, unswerving commitment to business ethics, transparency, and high-standard customer care.'}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="h-full p-8 bg-white/10 dark:bg-[#112A48] border border-white/15">
                <Compass className="w-7 h-7 text-[#00AEEF] mb-5" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-semibold text-white mb-3">
                  {lang === 'am' ? 'ራዕያችን' : 'Our Vision'}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  {lang === 'am'
                    ? 'ዘመናዊ የውሃ እና ፍሳሽ ማጣሪያ ቴክኖሎጂዎችን በማስፋፋት፣ በመሰረተ-ልማት፣ ሆስፒታሊቲ እና ሪል እስቴት የላቀ ውጤት ማስመዝገብ እና የሀገር ልማትን መደገፍ።'
                    : 'To pioneer advanced technology integration — including waste and water treatment solutions — deliver excellence in infrastructure, hospitality, and real estate, and support national development goals such as clean water access.'}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="h-full p-8 bg-white/10 dark:bg-[#112A48] border border-white/15">
                <ShieldCheck className="w-7 h-7 text-[#ED1C24] mb-5" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-semibold text-white mb-3">
                  {lang === 'am' ? 'መሰረታዊ እሴቶች' : 'Core Values'}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  {lang === 'am'
                    ? 'ታማኝነት፣ ግልጽነት፣ የምህንድስና ጥራት፣ የስራ ደህንነት እና ለደንበኞች ዘላቂ ቁርጠኝነት።'
                    : 'Quality craftsmanship, ethical transparency, engineering integrity, workplace safety, and enduring dedication to client outcomes.'}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section id="testimonials" className="py-20 lg:py-24 bg-[#F4F6F9] dark:bg-[#071525] scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#ED1C24] mb-2">
                03. {t('navTestimonials')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#00529C] dark:text-white">
                {lang === 'am' ? 'የፎቶ እና የጽሁፍ ምስክርነቶች' : 'Photo & Text Testimonials'}
              </h2>
            </div>
            <Link href="/testimonials" className="text-sm font-semibold text-[#00529C] dark:text-[#00AEEF] hover:text-[#ED1C24]">
              Full Gallery →
            </Link>
          </div>
          <TestimonialGallery />
        </div>
      </section>
    </div>
  );
}
