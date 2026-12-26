'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'am';

export interface LocalizedText {
  en: string;
  am: string;
}

const UI_TEXT = {
  en: {
    // Nav
    navHome: 'Home',
    navAbout: 'About Us',
    navWhoWeAre: 'Who We Are',
    navMissionVision: 'Mission & Vision',
    navTeam: 'Our Team',
    navTestimonials: 'Testimonials',
    navCompanies: 'Our Companies',
    navProjects: 'Projects',
    navCompleted: 'Completed Projects',
    navOngoing: 'Ongoing Projects',
    navClients: 'Clients & Partners',
    navNews: 'News',
    navCareers: 'Careers',
    navContact: 'Contact Us',
    opensNewTab: 'Opens in new tab',
    // Theme & Lang
    switchToDark: 'Dark mode',
    switchToLight: 'Light mode',
    langLabel: 'EN',
    // Hero
    heroEyebrow: 'Tsemex Business Group · Established 2001',
    heroTitle: 'Building Opportunities. Creating Lasting Value.',
    heroSubtitle:
      'A diversified Ethiopian business corporation integrating Grade-1 electromechanical engineering, water supply & wastewater treatment, construction, real estate, hospitality, trading, and investment.',
    heroCtaCompanies: 'Explore Our Companies',
    heroCtaProjects: 'Discover Our Projects',
    // Sections
    aboutEyebrow: 'About the Group',
    aboutTitle: 'Multi-Sector Strength Since 2001',
    aboutP1:
      'Established in 2001 as an importer and distributor, Tsemex has grown into a major multi-industry business corporation in Ethiopia operating through legally independent sister companies managed under a unified corporate system.',
    aboutP2:
      'From pioneering wastewater treatment technology and Grade-1 electromechanical execution to luxury apartments, hospitality developments, commercial trading, and civil construction, Tsemex delivers quality built to endure.',
    pillar1Title: 'Superior Quality',
    pillar1Desc: 'Robust engineering and execution standards across every contract.',
    pillar2Title: 'Business Ethics',
    pillar2Desc: 'Transparency, accountability, and high-standard customer care.',
    pillar3Title: 'National Impact',
    pillar3Desc: 'Advancing clean water, modern infrastructure, and hospitality.',
    readMore: 'Read More',
    // Slider
    sliderEyebrow: 'Our Companies & Units',
    sliderTitle: 'Six Pillars of Tsemex Business Group',
    sliderSubtitle: 'Swipe or navigate to explore our three direct companies and three specialized operating divisions.',
    learnMore: 'Learn More',
    discoverMore: 'Discover More',
    viewAllCompanies: 'View Full Group Structure',
    megaMenuTitle: 'Direct Group Companies',
    megaMenuSubtitle: 'Each independent company opens in a new browser tab.',
    // Projects
    projectsEyebrow: 'Portfolio Showcase',
    projectsTitle: 'Key Completed & Ongoing Projects',
    filterAll: 'All',
    filterCompleted: 'Completed',
    filterOngoing: 'Ongoing',
    viewProject: 'View Project Details',
    completedProjectsLink: 'Completed Projects',
    ongoingProjectsLink: 'Ongoing Projects',
    // Clients & Partners
    partnersEyebrow: 'Institutional Network',
    partnersTitle: 'Clients & Partners',
    ourClientsEyebrow: 'Organizations We Serve',
    ourClientsTitle: 'Our Clients',
    ourClientsSubtitle: 'Public utilities, authorities, and institutions commissioning Tsemex engineering, water, and construction projects.',
    ourPartnersEyebrow: 'Strategic Collaborators',
    ourPartnersTitle: 'Our Partners',
    ourPartnersSubtitle: 'International development bodies, hospitality brands, and commercial partners working alongside Tsemex Business Group.',
    partnersLink: 'View Full Directory',
    clientsLink: 'View Clients Directory',
    partnersNote:
      'Includes publicly documented collaborators from tsemex.com alongside upload-ready logo slots manageable via the Admin Dashboard.',
    // News
    newsEyebrow: 'Press & Insights',
    newsTitle: 'Latest News',
    newsAll: 'All News & Articles',
    readArticle: 'Read Article',
    // Careers
    careersEyebrow: 'Careers at Tsemex',
    careersTitle: 'Build a Career Across Diverse Industries',
    careersSubtitle:
      'Join engineers, project leaders, analysts, and commercial specialists delivering vital infrastructure and business solutions across Ethiopia.',
    exploreVacancies: 'Explore All Vacancies',
    applyNow: 'Apply Now',
    // Contact CTA
    contactEyebrow: 'Start a Conversation',
    contactTitle: 'Partner With Tsemex Business Group',
    contactSubtitle:
      'Connect with our Addis Ababa head office for electromechanical engineering, water works, construction tenders, real estate, trading, or investment partnerships.',
    contactButton: 'Contact Our Desk',
    directInquiries: 'Head Office Details',
    // Footer
    footerSummary:
      'Established in 2001, Tsemex Business Group unites Tsemex Global Enterprise Plc, Rezu Investment Group, and Raycon Construction alongside specialized divisions in real estate, Grade-I electromechanical works, and trading.',
    quickLinks: 'Quick Links',
    ourCompaniesFooter: 'Our Companies',
    corporateDesk: 'Head Office',
    copyright: 'Tsemex Business Group. All rights reserved.',
    adminPortal: 'Admin Portal',
  },
  am: {
    // Nav
    navHome: 'መነሻ',
    navAbout: 'ስለ እኛ',
    navWhoWeAre: 'እኛ ማን ነን',
    navMissionVision: 'ተልዕኮ እና ራዕይ',
    navTeam: 'አመራር እና ቡድን',
    navTestimonials: 'ምስክርነቶች',
    navCompanies: 'ኩባንያዎቻችን',
    navProjects: 'ፕሮጀክቶች',
    navCompleted: 'የተጠናቀቁ ፕሮጀክቶች',
    navOngoing: 'በሂደት ላይ ያሉ ፕሮጀክቶች',
    navClients: 'ደንበኞች እና አጋሮች',
    navNews: 'ዜናዎች',
    navCareers: 'ስራዎች',
    navContact: 'ያግኙን',
    opensNewTab: 'በአዲስ ትር ይከፈታል',
    // Theme & Lang
    switchToDark: 'ጨለማ ገጽታ',
    switchToLight: 'ብሩህ ገጽታ',
    langLabel: 'አማ',
    // Hero
    heroEyebrow: 'ጸሜክስ ቢዝነስ ግሩፕ · ከ1993 ዓ.ም (2001) ጀምሮ',
    heroTitle: 'ዕድሎችን እንገነባለን። ዘላቂ እሴት እንፈጥራለን።',
    heroSubtitle:
      'የደረጃ 1 ኤሌክትሮሜካኒካል ምህንድስና፣ የውሃ አቅርቦትና ፍሳሽ ማጣሪያ፣ ኮንስትራክሽን፣ ሪል እስቴት፣ ሆስፒታሊቲ፣ ንግድ እና ኢንቨስትመንትን ያቀፈ ሁለገብ የንግድ ቡድን።',
    heroCtaCompanies: 'ኩባንያዎቻችንን ያስሱ',
    heroCtaProjects: 'ፕሮጀክቶቻችንን ይመልከቱ',
    // Sections
    aboutEyebrow: 'ስለ ቡድኑ',
    aboutTitle: 'ከ2001 ጀምሮ የዘለቀ ዘርፈ-ብዙ ጥንካሬ',
    aboutP1:
      'በ2001 እንደ አስመጪ እና አከፋፋይ የተመሰረተው ጸሜክስ፣ በአሁኑ ጊዜ በኢትዮጵያ ውስጥ በተለያዩ ዘርፎች የተሰማሩ ህጋዊ ነፃ እህት ኩባንያዎችን በአንድ ወጥ ስርዓት የሚያስተዳድር ታላቅ የንግድ ኮርፖሬሽን ሆኗል።',
    aboutP2:
      'የፍሳሽ ማጣሪያ ቴክኖሎጂ እና የደረጃ 1 ኤሌክትሮሜካኒካል ስራዎችን ከዘመናዊ አፓርታማዎች፣ ሆቴሎች፣ የንግድ ስራዎች እና የሲቪል ግንባታዎች ጋር በማቀናጀት ዘላቂ ጥራት ያቀርባል።',
    pillar1Title: 'የላቀ ጥራት',
    pillar1Desc: 'በእያንዳንዱ ስራ ላይ ጠንካራ የምህንድስና እና የአፈጻጸም ደረጃ።',
    pillar2Title: 'የንግድ ስነ-ምግባር',
    pillar2Desc: 'ግልጽነት፣ ተጠያቂነት እና ከፍተኛ የደንበኞች አገልግሎት።',
    pillar3Title: 'ሀገራዊ አስተዋጽኦ',
    pillar3Desc: 'ንጹህ ውሃ፣ ዘመናዊ መሰረተ-ልማት እና ሆስፒታሊቲን ማሳደግ።',
    readMore: 'ተጨማሪ ያንብቡ',
    // Slider
    sliderEyebrow: 'ኩባንያዎቻችን እና ክፍሎቻችን',
    sliderTitle: 'የጸሜክስ ቢዝነስ ግሩፕ ስድስቱ ምሰሶዎች',
    sliderSubtitle: 'ሶስቱን ቀጥተኛ ኩባንያዎች እና ሶስቱን ልዩ የስራ ክፍሎች ለማሰስ ያንሸራትቱ ወይም ቀስቶቹን ይጠቀሙ።',
    learnMore: 'ተጨማሪ ይወቁ',
    discoverMore: 'ተጨማሪ ይመልከቱ',
    viewAllCompanies: 'ሙሉ የቡድኑን መዋቅር ይመልከቱ',
    megaMenuTitle: 'ቀጥተኛ የቡድኑ ኩባንያዎች',
    megaMenuSubtitle: 'እያንዳንዱ ነፃ ኩባንያ በአዲስ ትር ይከፈታል።',
    // Projects
    projectsEyebrow: 'የፕሮጀክት ስብስብ',
    projectsTitle: 'ዋና ዋና የተጠናቀቁ እና በሂደት ላይ ያሉ ፕሮጀክቶች',
    filterAll: 'ሁሉም',
    filterCompleted: 'የተጠናቀቁ',
    filterOngoing: 'በሂደት ላይ ያሉ',
    viewProject: 'የፕሮጀክት ዝርዝር ይመልከቱ',
    completedProjectsLink: 'የተጠናቀቁ ፕሮጀክቶች',
    ongoingProjectsLink: 'በሂደት ላይ ያሉ ፕሮጀክቶች',
    // Clients & Partners
    partnersEyebrow: 'ተቋማዊ ትስስር',
    partnersTitle: 'ደንበኞች እና አጋሮች',
    ourClientsEyebrow: 'የምናገለግላቸው ተቋማት',
    ourClientsTitle: 'ደንበኞቻችን',
    ourClientsSubtitle: 'የጸሜክስ የምህንድስና፣ የውሃ እና የግንባታ ፕሮጀክቶችን የሚያሰሩ የህዝብ ተቋማትና ባለስልጣናት።',
    ourPartnersEyebrow: 'ስትራቴጂካዊ ትብብሮች',
    ourPartnersTitle: 'አጋሮቻችን',
    ourPartnersSubtitle: 'ከጸሜክስ ቢዝነስ ግሩፕ ጋር የሚተባበሩ ዓለም አቀፍ የልማት ተቋማት፣ የሆስፒታሊቲ ብራንዶች እና የንግድ አጋሮች።',
    partnersLink: 'ሙሉ ማውጫ ይመልከቱ',
    clientsLink: 'የደንበኞች ማውጫ',
    partnersNote:
      'ከ tsemex.com የተወሰዱ ይፋዊ አጋሮችን እና በአስተዳደር ዳሽቦርድ የሚጨመሩ የሎጎ ቦታዎችን ያካትታል።',
    // News
    newsEyebrow: 'ዜና እና እይታዎች',
    newsTitle: 'የቅርብ ጊዜ ዜናዎች',
    newsAll: 'ሁሉም ዜናዎች እና ጽሁፎች',
    readArticle: 'ጽሁፉን ያንብቡ',
    // Careers
    careersEyebrow: 'ስራዎች በጸሜክስ',
    careersTitle: 'በተለያዩ ዘርፎች የስራ ጉዞዎን ይገንቡ',
    careersSubtitle:
      'በኢትዮጵያ ውስጥ ወሳኝ መሰረተ-ልማቶችን እና የንግድ መፍትሄዎችን የሚያቀርቡ መሐንዲሶችን፣ የፕሮጀክት መሪዎችን እና ባለሙያዎችን ይቀላቀሉ።',
    exploreVacancies: 'ሁሉንም ክፍት ስራዎች ይመልከቱ',
    applyNow: 'አሁን ያመልክቱ',
    // Contact CTA
    contactEyebrow: 'ውይይት ይጀምሩ',
    contactTitle: 'ከጸሜክስ ቢዝነስ ግሩፕ ጋር ይስሩ',
    contactSubtitle:
      'ለኤሌክትሮሜካኒካል ምህንድስና፣ ለውሃ ስራዎች፣ ለግንባታ ጨረታዎች፣ ለሪል እስቴት፣ ለንግድ ወይም ለኢንቨስትመንት አጋርነት ዋና ቢሮአችንን ያግኙ።',
    contactButton: 'ቢሮአችንን ያግኙ',
    directInquiries: 'የዋና ቢሮ መረጃ',
    // Footer
    footerSummary:
      'በ2001 የተመሰረተው ጸሜክስ ቢዝነስ ግሩፕ ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ፣ ረዙ ኢንቨስትመንት ግሩፕ፣ ሬይኮን ኮንስትራክሽን እንዲሁም የሪል እስቴት፣ የደረጃ 1 ኤሌክትሮሜካኒካል እና የንግድ ክፍሎችን ያቀፈ ነው።',
    quickLinks: 'ፈጣን አገናኞች',
    ourCompaniesFooter: 'ኩባንያዎቻችን',
    corporateDesk: 'ዋና ቢሮ',
    copyright: 'ጸሜክስ ቢዝነስ ግሩፕ። መብቱ በህግ የተጠበቀ ነው።',
    adminPortal: 'አስተዳደር',
  },
} as const;

export type UITextKey = keyof typeof UI_TEXT.en;

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: UITextKey) => string;
  pick: (value: LocalizedText | string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => UI_TEXT.en[key],
  pick: (value) => (typeof value === 'string' ? value : value.en),
});

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem('tsemex-lang');
    if (saved === 'am' || saved === 'en') return saved;
  } catch {
    // ignore
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('tsemex-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
  }, []);

  const t = useCallback(
    (key: UITextKey) => UI_TEXT[lang][key] || UI_TEXT.en[key],
    [lang]
  );

  const pick = useCallback(
    (value: LocalizedText | string) => (typeof value === 'string' ? value : value[lang] || value.en),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
