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
    navAllProjects: 'All Projects',
    navClients: 'Clients & Partners',
    navNews: 'News',
    navCareers: 'Careers',
    navContact: 'Contact Us',
    opensNewTab: 'Opens in new tab',
    // Mega menu descriptions
    aboutMenuWhoDesc: 'Multi-industry Ethiopian business group established in 2001 across infrastructure, real estate, and trade.',
    aboutMenuMissionDesc: 'Our commitment to superior quality, ethical transparency, clean water solutions, and national progress.',
    aboutMenuTeamDesc: 'Meet the executive leaders guiding strategy and operations across Tsemex Business Group.',
    aboutMenuTestimonialsDesc: 'Certificates, client appreciation letters, and endorsements from institutional partners.',
    aboutMenuFooterNote: 'Explore our corporate heritage, governance, and stakeholder recognition.',
    aboutMenuFooterLink: 'Open Full About Page',
    projectsMenuAllDesc: 'Browse the complete portfolio of completed and ongoing engineering, water, building, and hospitality works.',
    projectsMenuCompletedDesc: 'Commissioned WWTP plants, municipal water supplies, and flagship residential developments.',
    projectsMenuOngoingDesc: 'Active luxury hotel developments and industrial water infrastructure mandates across Ethiopia.',
    projectsMenuFooterNote: 'Filter projects by status or by operating company across the group.',
    projectsMenuFooterLink: 'Explore Full Project Archive',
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
    missionTitle: 'Our Mission',
    missionText:
      'To satisfy valued customers by exceeding expectations through superior quality, robust engineering, unswerving commitment to business ethics, transparency, and high-standard customer care.',
    visionTitle: 'Our Vision',
    visionText:
      'To pioneer advanced technology integration — including waste and water treatment solutions — deliver excellence in infrastructure, hospitality, and real estate, and support national development goals such as clean water access.',
    pillar1Title: 'Superior Quality',
    pillar1Desc: 'Robust engineering and execution standards across every contract.',
    pillar2Title: 'Business Ethics',
    pillar2Desc: 'Transparency, accountability, and high-standard customer care.',
    pillar3Title: 'National Impact',
    pillar3Desc: 'Advancing clean water, modern infrastructure, and hospitality.',
    readMore: 'Read More',
    // Companies / Slider
    sliderEyebrow: 'Our Companies & Units',
    sliderTitle: 'Six Pillars of Tsemex Business Group',
    sliderSubtitle: 'Explore our three direct group companies and three specialized divisions operating under Tsemex Global Enterprise Plc.',
    directCompaniesTitle: 'Direct Group Companies',
    businessUnitsLabel: 'Specialized Business Units under Tsemex Global Enterprise Plc',
    learnMore: 'Learn More',
    discoverMore: 'Discover More',
    viewAllCompanies: 'View Full Group Structure',
    megaMenuTitle: 'Direct Group Companies',
    megaMenuSubtitle: 'Each independent company opens in a new browser tab.',
    // Projects
    projectsEyebrow: 'Portfolio Showcase',
    projectsTitle: 'Key Completed & Ongoing Projects',
    viewAllProjects: 'View All Projects',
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
    // Team
    ourTeamEyebrow: 'Leadership & Governance',
    ourTeamTitle: 'Our Team',
    ourTeamSubtitle: 'Executive leadership guiding strategy, engineering delivery, and corporate stewardship across the group.',
    viewAllTeam: 'View All Team Members',
    // Testimonials
    testimonialsEyebrow: 'Recognition & Endorsements',
    testimonialsTitle: 'Testimonials',
    testimonialsSubtitle: 'Project appreciation certificates, client recognition photos, and institutional partner endorsements.',
    viewAllTestimonials: 'View All Testimonials',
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
    // Contact CTA & Form
    contactEyebrow: 'Start a Conversation',
    contactTitle: 'Contact Us',
    contactSubtitle:
      'Connect with our Addis Ababa head office for electromechanical engineering, water works, construction tenders, real estate, trading, or investment partnerships.',
    contactButton: 'Send Message',
    contactFormSuccess: 'Thank you. Your message has been received.',
    contactSendAnother: 'Send Another Message',
    fullNamePlaceholder: 'Full Name *',
    emailPlaceholder: 'Email Address *',
    phonePlaceholder: 'Telephone',
    messagePlaceholder: 'Message *',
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
    navAllProjects: 'ሁሉም ፕሮጀክቶች',
    navClients: 'ደንበኞች እና አጋሮች',
    navNews: 'ዜናዎች',
    navCareers: 'ስራዎች',
    navContact: 'ያግኙን',
    opensNewTab: 'በአዲስ ትር ይከፈታል',
    // Mega menu descriptions
    aboutMenuWhoDesc: 'ከ2001 ጀምሮ በመሰረተ-ልማት፣ ሪል እስቴት እና ንግድ ዘርፎች የተሰማራ ሁለገብ የኢትዮጵያ የንግድ ቡድን።',
    aboutMenuMissionDesc: 'ለላቀ ጥራት፣ ለንግድ ስነ-ምግባር፣ ለንጹህ ውሃ መፍትሄዎች እና ለሀገር ልማት ያለን ቁርጠኝነት።',
    aboutMenuTeamDesc: 'በጸሜክስ ቢዝነስ ግሩፕ ስትራቴጂን እና ስራዎችን የሚመሩ ስራ አስፈጻሚዎችን ይወቁ።',
    aboutMenuTestimonialsDesc: 'ከተቋማዊ አጋሮችና ደንበኞች የተገኙ የምስክር ወረቀቶች፣ የምስጋና ደብዳቤዎች እና እውቅናዎች።',
    aboutMenuFooterNote: 'የቡድኑን ታሪክ፣ አስተዳደር እና የተቋማዊ እውቅናዎችን ይመልከቱ።',
    aboutMenuFooterLink: 'ሙሉ ስለ እኛ ገጽ ይክፈቱ',
    projectsMenuAllDesc: 'የተጠናቀቁ እና በሂደት ላይ ያሉ የምህንድስና፣ የውሃ፣ የግንባታ እና የሆስፒታሊቲ ፕሮጀክቶችን ይመልከቱ።',
    projectsMenuCompletedDesc: 'የተመረቁ የፍሳሽ ማጣሪያ ጣቢያዎች፣ የውሃ አቅርቦት ስራዎች እና የመኖሪያ ልማቶች።',
    projectsMenuOngoingDesc: 'በመላው ኢትዮጵያ በሂደት ላይ ያሉ የሆቴል እና የኢንዱስትሪ ውሃ መሰረተ-ልማት ፕሮጀክቶች።',
    projectsMenuFooterNote: 'ፕሮጀክቶችን በሁኔታ ወይም በኩባንያ ያጣሩ።',
    projectsMenuFooterLink: 'ሁሉንም ፕሮጀክቶች ያስሱ',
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
    missionTitle: 'ተልዕኮአችን',
    missionText:
      'በላቀ ጥራት፣ በጠንካራ ምህንድስና፣ በንግድ ስነ-ምግባር፣ በግልጽነት እና በከፍተኛ የደንበኞች አገልግሎት የደንበኞችን ተስፋ በማለፍ ማርካት።',
    visionTitle: 'ራዕያችን',
    visionText:
      'ዘመናዊ የውሃ እና ፍሳሽ ማጣሪያ ቴክኖሎጂዎችን በማስፋፋት፣ በመሰረተ-ልማት፣ ሆስፒታሊቲ እና ሪል እስቴት የላቀ ውጤት ማስመዝገብ እና የሀገር ልማትን መደገፍ።',
    pillar1Title: 'የላቀ ጥራት',
    pillar1Desc: 'በእያንዳንዱ ስራ ላይ ጠንካራ የምህንድስና እና የአፈጻጸም ደረጃ።',
    pillar2Title: 'የንግድ ስነ-ምግባር',
    pillar2Desc: 'ግልጽነት፣ ተጠያቂነት እና ከፍተኛ የደንበኞች አገልግሎት።',
    pillar3Title: 'ሀገራዊ አስተዋጽኦ',
    pillar3Desc: 'ንጹህ ውሃ፣ ዘመናዊ መሰረተ-ልማት እና ሆስፒታሊቲን ማሳደግ።',
    readMore: 'ተጨማሪ ያንብቡ',
    // Companies / Slider
    sliderEyebrow: 'ኩባንያዎቻችን እና ክፍሎቻችን',
    sliderTitle: 'የጸሜክስ ቢዝነስ ግሩፕ ስድስቱ ምሰሶዎች',
    sliderSubtitle: 'ሶስቱን ቀጥተኛ ኩባንያዎች እና በጸሜክስ ግሎባል ኢንተርፕራይዝ ስር ያሉ ሶስቱን ልዩ ክፍሎች ያስሱ።',
    directCompaniesTitle: 'ቀጥተኛ የቡድኑ ኩባንያዎች',
    businessUnitsLabel: 'በጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ ስር ያሉ ልዩ ክፍሎች',
    learnMore: 'ተጨማሪ ይወቁ',
    discoverMore: 'ተጨማሪ ይመልከቱ',
    viewAllCompanies: 'ሙሉ የቡድኑን መዋቅር ይመልከቱ',
    megaMenuTitle: 'ቀጥተኛ የቡድኑ ኩባንያዎች',
    megaMenuSubtitle: 'እያንዳንዱ ነፃ ኩባንያ በአዲስ ትር ይከፈታል።',
    // Projects
    projectsEyebrow: 'የፕሮጀክት ስብስብ',
    projectsTitle: 'ዋና ዋና የተጠናቀቁ እና በሂደት ላይ ያሉ ፕሮጀክቶች',
    viewAllProjects: 'ሁሉንም ፕሮጀክቶች ይመልከቱ',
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
    // Team
    ourTeamEyebrow: 'አመራር እና አስተዳደር',
    ourTeamTitle: 'አመራር እና ቡድናችን',
    ourTeamSubtitle: 'የቡድኑን ስትራቴጂ፣ የምህንድስና አፈጻጸም እና አስተዳደር የሚመሩ ስራ አስፈጻሚዎች።',
    viewAllTeam: 'ሁሉንም የቡድን አባላት ይመልከቱ',
    // Testimonials
    testimonialsEyebrow: 'እውቅና እና ምስክርነቶች',
    testimonialsTitle: 'ምስክርነቶች',
    testimonialsSubtitle: 'የፕሮጀክት ምስጋና የምስክር ወረቀቶች፣ የደንበኛ እውቅና ፎቶዎች እና የተቋማዊ አጋሮች አስተያየቶች።',
    viewAllTestimonials: 'ሁሉንም ምስክርነቶች ይመልከቱ',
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
    // Contact CTA & Form
    contactEyebrow: 'ውይይት ይጀምሩ',
    contactTitle: 'ያግኙን',
    contactSubtitle:
      'ለኤሌክትሮሜካኒካል ምህንድስና፣ ለውሃ ስራዎች፣ ለግንባታ ጨረታዎች፣ ለሪል እስቴት፣ ለንግድ ወይም ለኢንቨስትመንት አጋርነት ዋና ቢሮአችንን ያግኙ።',
    contactButton: 'መልዕክት ይላኩ',
    contactFormSuccess: 'እናመሰግናለን። መልዕክትዎ ደርሶናል።',
    contactSendAnother: 'ሌላ መልዕክት ይላኩ',
    fullNamePlaceholder: 'ሙሉ ስም *',
    emailPlaceholder: 'ኢሜይል አድራሻ *',
    phonePlaceholder: 'ስልክ ቁጥር',
    messagePlaceholder: 'መልዕክት *',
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
