import type { LocalizedText } from '../context/LanguageContext';

export const MEDIA_ASSETS = {
  heroSkyline: '/images/hero_tsemex_skyline_1798289257219.jpg',
  heroGlobalEnterprise: '/images/hero_global_enterprise_v2_1798300117896.jpg',
  heroRayconConstruction: '/images/hero_raycon_construction_1798300102863.jpg',
  heroRezuInvestment: '/images/hero_rezu_investment_1798300103348.jpg',
  heroRealEstate: '/images/hero_real_estate_v2_1798300117143.jpg',
  heroElectromechanical: '/images/hero_electromechanical_1798300103652.jpg',
  heroTradingHouse: '/images/hero_trading_house_1798300103939.jpg',
  globalEnterprise: '/images/company_global_enterprise_1798289256527.jpg',
  rezuInvestment: '/images/company_rezu_investment_1798289257359.jpg',
  rayconConstruction: '/images/company_raycon_construction_1798289258032.jpg',
  electromechanical: '/images/unit_electromechanical_1798289258310.jpg',
  corporateAtrium: '/images/about_corporate_architecture_1798289257224.jpg',
} as const;

/**
 * Official Logo Configuration:
 * Once the official Tsemex Business Group logo PNG/SVG is uploaded (or stored via Admin Dashboard),
 * set `officialLogoUrl` to that asset path. BrandMark automatically renders it with preserved proportions.
 */
export const BRAND_CONFIG = {
  officialLogoUrl: '/assets/aistudio/tsemex-logo_1c676d4c.png' as string,
  primaryBlue: '#00529C',
  logoRed: '#ED1C24',
  skyBlue: '#00AEEF',
  brandYellow: '#F8EF22',
  website: 'https://www.tsemex.com',
};

export const SITE_CONTACT = {
  addressShort: {
    en: 'A.I.A Business Center, 3rd Fl., Lideta, Addis Ababa',
    am: 'ኤ.አይ.ኤ ቢዝነስ ሴንተር፣ 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ',
  },
  addressFull: {
    en: 'Liberia Street, Next to Flintstone Building, A.I.A Business Center, 3rd Floor, Lideta, Addis Ababa, Ethiopia',
    am: 'ላይቤሪያ ጎዳና፣ ከፍሊንትስቶን ህንጻ ጎን፣ ኤ.አይ.ኤ ቢዝነስ ሴንተር 3ኛ ፎቅ፣ ልደታ፣ አዲስ አበባ፣ ኢትዮጵያ',
  },
  phonePrimary: '+251 11 557 5005',
  phonesAll: ['+251 11 557 5005', '+251 11 557 5152', '+251 963 777 777'],
  email: 'info@tsemex.com',
  hours: {
    en: 'Monday – Friday, Business Hours (EAT)',
    am: 'ሰኞ – አርብ፣ የስራ ሰዓት',
  },
};

export type CompanyTier = 'direct' | 'unit';

export interface CompanyEntity {
  slug: string;
  subdomainTarget?: string;
  name: LocalizedText;
  shortName: LocalizedText;
  tier: CompanyTier;
  relationshipLabel: LocalizedText;
  parentSlug?: string;
  parentName?: LocalizedText;
  sector: LocalizedText;
  summary: LocalizedText;
  overview: LocalizedText[];
  activities: LocalizedText[];
  services: { title: LocalizedText; description: LocalizedText }[];
  coverImage: string;
  heroImage: string;
  coverVariant?: 'photo' | 'blueprint';
  badgeCode: string;
  accentColor: string;
  contactDesk: LocalizedText;
  email: string;
  phone: string;
  locationNote: LocalizedText;
  childUnitSlugs?: string[];
}

export type ProjectStatus = 'completed' | 'ongoing';

export interface ProjectItem {
  slug: string;
  title: LocalizedText;
  status: ProjectStatus;
  category: LocalizedText;
  companySlug: string;
  companyName: LocalizedText;
  location: LocalizedText;
  timeframeLabel: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText[];
  scopeHighlights: LocalizedText[];
  coverImage: string;
  galleryImages: string[];
  visualVariant?: 'photo' | 'blueprint';
}

export interface TeamMember {
  id: string;
  name: LocalizedText;
  roleTitle: LocalizedText;
  entityName: LocalizedText;
  monogram: string;
  photoUrl?: string;
  bio: LocalizedText;
  linkedin?: string;
  email?: string;
  order: number;
}

export interface TestimonialItem {
  id: string;
  type: 'image' | 'text';
  imageUrl?: string;
  imageLabel?: LocalizedText;
  quote?: LocalizedText;
  personName?: LocalizedText;
  designation?: LocalizedText;
  organization?: LocalizedText;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: 'Water & Infrastructure' | 'International Cooperation' | 'Hospitality & Real Estate' | 'Supply & Commercial';
  code: string;
  logoUrl?: string;
  verifiedFromSource?: boolean;
  description: LocalizedText;
}

export interface NewsArticle {
  slug: string;
  title: LocalizedText;
  category: 'Corporate' | 'Construction' | 'Water & MEP' | 'Real Estate' | 'Trading';
  dateLabel: LocalizedText;
  readTime: string;
  excerpt: LocalizedText;
  paragraphs: LocalizedText[];
  coverImage: string;
  featured?: boolean;
}

export interface CareerVacancy {
  slug: string;
  title: LocalizedText;
  companySlug: string;
  companyName: LocalizedText;
  department: LocalizedText;
  employmentType: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  responsibilities: LocalizedText[];
  qualifications: LocalizedText[];
}

export const COMPANIES: CompanyEntity[] = [
  {
    slug: 'tsemex-global-enterprise',
    subdomainTarget: 'global.tsemex.com',
    name: { en: 'Tsemex Global Enterprise Plc', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ' },
    shortName: { en: 'Tsemex Global Enterprise', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ' },
    tier: 'direct',
    relationshipLabel: {
      en: 'A Tsemex Business Group Company',
      am: 'የጸሜክስ ቢዝነስ ግሩፕ ኩባንያ',
    },
    badgeCode: 'TGE',
    accentColor: '#00529C',
    sector: {
      en: 'ElectroMechanical, Water Works, Real Estate & Trade',
      am: 'ኤሌክትሮሜካኒካል፣ የውሃ ስራዎች፣ ሪል እስቴት እና ንግድ',
    },
    summary: {
      en: 'Flagship company established in 2001 uniting Grade-1 electromechanical & water works, luxury real estate & hospitality, and international import-export trading.',
      am: 'በ2001 የተመሰረተው ዋና ኩባንያ የደረጃ 1 ኤሌክትሮሜካኒካል እና የውሃ ስራዎችን፣ ሪል እስቴትና ሆስፒታሊቲን እንዲሁም የአስመጪ-ላኪ ንግድን ያቀናጃል።',
    },
    overview: [
      {
        en: 'Initially founded in 2001 as an importer and distributor, Tsemex Global Enterprise Plc has grown into a major multi-industry Ethiopian business corporation delivering vital infrastructure, trade, real estate, and hospitality developments.',
        am: 'በ2001 እንደ አስመጪ እና አከፋፋይ የተመሰረተው ጸሜክስ ግሎባል ኢንተርፕራይዝ፣ ወሳኝ የመሰረተ-ልማት፣ የንግድ፣ የሪል እስቴት እና የሆስፒታሊቲ ልማቶችን የሚያቀርብ ታላቅ ዘርፈ-ብዙ ኮርፖሬሽን ሆኖ አድጓል።',
      },
      {
        en: 'It directly oversees three core specialized business units: Tsemex Real Estate, Tsemex Grade-I ElectroMechanical, and Tsemex Trading House — managed through unified ethics, engineering rigor, and customer focus.',
        am: 'ሶስት ልዩ የስራ ክፍሎችን በቀጥታ ያስተዳድራል፦ ጸሜክስ ሪል እስቴት፣ ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል እና ጸሜክስ ትሬዲንግ ሀውስ።',
      },
    ],
    activities: [
      { en: 'Unified governance of Tsemex Real Estate, Grade-I ElectroMechanical, and Trading House', am: 'የጸሜክስ ሪል እስቴት፣ ኤሌክትሮሜካኒካል እና ትሬዲንግ ሀውስ ወጥ አመራር' },
      { en: 'Water supply and wastewater treatment plant (WWTP) engineering', am: 'የውሃ አቅርቦት እና የፍሳሽ ውሃ ማጣሪያ ጣቢያ ምህንድስና' },
      { en: 'Luxury residential suites and international hospitality developments', am: 'የቅንጦት መኖሪያ አፓርታማዎች እና ዓለም አቀፍ የሆቴል ልማቶች' },
      { en: 'Industrial equipment imports and Ethiopian agro-product exports', am: 'የኢንዱስትሪ መሳሪያዎች ማስመጣት እና የግብርና ምርቶች ኤክስፖርት' },
    ],
    services: [
      {
        title: { en: 'Water & Waste Treatment Solutions', am: 'የውሃ እና ፍሳሽ ማጣሪያ መፍትሄዎች' },
        description: {
          en: 'Turnkey design, supply, electromechanical installation, automation, testing, and commissioning of WWTPs and water supply networks.',
          am: 'የውሃ እና ፍሳሽ ማጣሪያ ጣቢያዎችን ዲዛይን፣ አቅርቦት፣ ተከላ፣ አውቶሜሽን እና ኮሚሽኒንግ ማከናወን።',
        },
      },
      {
        title: { en: 'Hospitality & Real Estate', am: 'ሆስፒታሊቲ እና ሪል እስቴት' },
        description: {
          en: 'Flagship residences such as Tsemex Suites (Sarbet & Bisrate Gebriel) and international hotel partnerships including MGallery by Sofitel.',
          am: 'ጸሜክስ ስዊትስ (ሳርቤትና ብስራተ ገብርኤል) እንዲሁም ከዓለም አቀፍ ብራንዶች ጋር የሚሰሩ የሆቴል ፕሮጀክቶች።',
        },
      },
      {
        title: { en: 'Import & Export Trade', am: 'የአስመጪ እና ላኪ ንግድ' },
        description: {
          en: 'Supplying pumps, pipes, generators, and industrial machinery while exporting coffee beans, oilseeds, and pulses worldwide.',
          am: 'ፓምፖች፣ ቱቦዎች፣ ጄኔሬተሮች እና ማሽነሪዎችን ማስመጣት፤ ቡና፣ የቅባት እህሎች እና ጥራጥሬዎችን መላክ።',
        },
      },
    ],
    coverImage: MEDIA_ASSETS.globalEnterprise,
    heroImage: MEDIA_ASSETS.heroGlobalEnterprise,
    contactDesk: { en: 'Tsemex Global Enterprise Plc — Head Office', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ — ዋና ቢሮ' },
    email: SITE_CONTACT.email,
    phone: SITE_CONTACT.phonePrimary,
    locationNote: SITE_CONTACT.addressFull,
    childUnitSlugs: ['tsemex-real-estate', 'tsemex-electromechanical', 'tsemex-trading-house'],
  },
  {
    slug: 'raycon-construction',
    subdomainTarget: 'rayconconstruction.tsemex.com',
    name: { en: 'Raycon Construction', am: 'ሬይኮን ኮንስትራክሽን' },
    shortName: { en: 'Raycon Construction', am: 'ሬይኮን ኮንስትራክሽን' },
    tier: 'direct',
    relationshipLabel: {
      en: 'A Tsemex Business Group Company',
      am: 'የጸሜክስ ቢዝነስ ግሩፕ ኩባንያ',
    },
    badgeCode: 'RCN',
    accentColor: '#ED1C24',
    sector: {
      en: 'Grade-1 Building (BC-1) & Water Works (WWC-1) Contractor',
      am: 'የደረጃ 1 የህንጻ (BC-1) እና የውሃ ስራዎች (WWC-1) ተቋራጭ',
    },
    summary: {
      en: 'Grade-1 contractor specializing in luxury apartments, hotels, water reservoir foundations, civil infrastructure, and heavy machinery rental.',
      am: 'በዘመናዊ አፓርታማዎች፣ ሆቴሎች፣ የውሃ ማጠራቀሚያ መሰረቶች፣ ሲቪል መሰረተ-ልማቶች እና የከባድ ማሽነሪ ኪራይ ላይ የተሰማራ የደረጃ 1 ተቋራጭ።',
    },
    overview: [
      {
        en: 'Raycon Construction (Raycon Construction & Machinery Rental) holds Grade-1 Building Contractor (BC-1) and Grade-1 Water Works Contractor (WWC-1) licenses in Ethiopia.',
        am: 'ሬይኮን ኮንስትራክሽን (ሬይኮን ኮንስትራክሽን እና ማሽነሪ ኪራይ) በኢትዮጵያ የደረጃ 1 የህንጻ (BC-1) እና የውሃ ስራዎች (WWC-1) ፈቃድ ያለው ተቋራጭ ነው።',
      },
      {
        en: 'Working on independent mandates as well as joint ventures — including the Gereb Segen Water Supply Project and industrial park pre-treatment works — Raycon pairs structural engineering discipline with modern equipment capacity. Ready for rayconconstruction.tsemex.com.',
        am: 'በገረብ ሰገን የውሃ አቅርቦት ፕሮጀክት እና በኢንዱስትሪ ፓርክ ቅድመ-ማጣሪያ ስራዎች ላይ ጨምሮ በራሱና በሽርክና ከፍተኛ ግንባታዎችን ያከናውናል። ለ rayconconstruction.tsemex.com ዝግጁ ነው።',
      },
    ],
    activities: [
      { en: 'Luxury apartment and multi-storey hotel construction (BC-1)', am: 'የቅንጦት አፓርታማዎች እና ባለብዙ ፎቅ ሆቴሎች ግንባታ (BC-1)' },
      { en: 'Water supply pipelines and reservoir foundation civil works (WWC-1)', am: 'የውሃ አቅርቦት መስመሮች እና የማጠራቀሚያ መሰረት ስራዎች (WWC-1)' },
      { en: 'Industrial park pre-treatment civil construction', am: 'የኢንዱስትሪ ፓርክ ቅድመ-ማጣሪያ ሲቪል ግንባታዎች' },
      { en: 'Heavy construction machinery and vehicle rentals', am: 'የከባድ ግንባታ ማሽነሪዎች እና ተሽከርካሪዎች ኪራይ' },
    ],
    services: [
      {
        title: { en: 'Building Construction (BC-1)', am: 'የህንጻ ግንባታ (BC-1)' },
        description: {
          en: 'Turnkey structural and finishing execution for commercial towers, luxury apartments, and hotels.',
          am: 'ለንግድ ህንጻዎች፣ የቅንጦት አፓርታማዎች እና ሆቴሎች ሙሉ የግንባታ አገልግሎት።',
        },
      },
      {
        title: { en: 'Water Works Civil Construction (WWC-1)', am: 'የውሃ ስራዎች ሲቪል ግንባታ (WWC-1)' },
        description: {
          en: 'Civil works, reservoir foundations, pipe supply, and installation for municipal water programs.',
          am: 'ለከተማ የውሃ መርሃ-ግብሮች የሲቪል ስራ፣ የማጠራቀሚያ መሰረት እና የቱቦ ዝርጋታ።',
        },
      },
      {
        title: { en: 'Machinery & Equipment Rental', am: 'የማሽነሪ እና መሳሪያ ኪራይ' },
        description: {
          en: 'Reliable heavy construction machinery and vehicle fleet supporting major project sites.',
          am: 'ለታላላቅ ፕሮጀክቶች አስተማማኝ የከባድ ግንባታ ማሽነሪዎች እና ተሽከርካሪዎች አቅርቦት።',
        },
      },
    ],
    coverImage: MEDIA_ASSETS.rayconConstruction,
    heroImage: MEDIA_ASSETS.heroRayconConstruction,
    contactDesk: { en: 'Raycon Construction — Projects & Tendering', am: 'ሬይኮን ኮንስትራክሽን — ፕሮጀክቶች እና ጨረታ' },
    email: SITE_CONTACT.email,
    phone: SITE_CONTACT.phonePrimary,
    locationNote: SITE_CONTACT.addressFull,
  },
  {
    slug: 'rezu-investment-group',
    subdomainTarget: 'rezu.tsemex.com',
    name: { en: 'Rezu Investment Group', am: 'ረዙ ኢንቨስትመንት ግሩፕ' },
    shortName: { en: 'Rezu Investment Group', am: 'ረዙ ኢንቨስትመንት ግሩፕ' },
    tier: 'direct',
    relationshipLabel: {
      en: 'A Tsemex Business Group Company',
      am: 'የጸሜክስ ቢዝነስ ግሩፕ ኩባንያ',
    },
    badgeCode: 'RIG',
    accentColor: '#00AEEF',
    sector: {
      en: 'Strategic Investment & Capital Stewardship',
      am: 'ስትራቴጂካዊ ኢንቨስትመንት እና ካፒታል አስተዳደር',
    },
    summary: {
      en: 'Investment arm of Tsemex Business Group dedicated to disciplined capital allocation, real-asset evaluation, and long-term partnership structuring.',
      am: 'የጸሜክስ ቢዝነስ ግሩፕ የኢንቨስትመንት ክንፍ ሆኖ በጥናት ላይ የተመሰረተ ካፒታል ማሰማራት እና ዘላቂ አጋርነትን ይመራል።',
    },
    overview: [
      {
        en: 'Rezu Investment Group serves as the dedicated investment pillar within Tsemex Business Group, structured to evaluate and steward scalable commercial opportunities across Ethiopia’s essential growth sectors.',
        am: 'ረዙ ኢንቨስትመንት ግሩፕ በኢትዮጵያ ውስጥ ባሉ ቁልፍ የእድገት ዘርፎች ዘላቂ የንግድ እድሎችን ለመገምገምና ለመምራት የተቋቋመ የቡድኑ የኢንቨስትመንት ክንፍ ነው።',
      },
      {
        en: 'Official portfolio disclosures, investment criteria, and dedicated subdomain content (rezu.tsemex.com) can be expanded directly through the Admin Dashboard without editing code.',
        am: 'ይፋዊ የኢንቨስትመንት ፖርትፎሊዮ መረጃዎች እና የንዑስ ጎራ ይዘቶች (rezu.tsemex.com) በአስተዳደር ዳሽቦርድ በቀላሉ ይታደሳሉ።',
      },
    ],
    activities: [
      { en: 'Strategic equity and real-asset investment assessment', am: 'የስትራቴጂክ ኢንቨስትመንት እና የንብረት ግምገማ' },
      { en: 'Portfolio governance and operational alignment', am: 'የፖርትፎሊዮ አስተዳደር እና የአሰራር ማጣጣም' },
      { en: 'Institutional co-investment and joint venture structuring', am: 'የጋራ ኢንቨስትመንት እና የአጋርነት ማዋቀር' },
    ],
    services: [
      {
        title: { en: 'Capital Deployment & Advisory', am: 'ካፒታል ማሰማራት እና ምክር' },
        description: {
          en: 'Rigorous due diligence and commercial structuring for long-term ventures.',
          am: 'ለረጅም ጊዜ ስራዎች ጥልቅ የአዋጭነት ጥናት እና የንግድ መዋቅር ዝግጅት።',
        },
      },
      {
        title: { en: 'Portfolio Stewardship', am: 'የፖርትፎሊዮ ክትትል' },
        description: {
          en: 'Disciplined governance and performance oversight supporting group companies.',
          am: 'ለቡድኑ ኩባንያዎች የተጠናከረ የአስተዳደር እና የአፈጻጸም ክትትል።',
        },
      },
      {
        title: { en: 'Partnership Structuring', am: 'የአጋርነት ማዋቀር' },
        description: {
          en: 'Aligning investors, technical operators, and institutional stakeholders.',
          am: 'ባለሀብቶችን፣ ቴክኒካል አስፈጻሚዎችን እና ተቋማዊ አጋሮችን ማስተሳሰር።',
        },
      },
    ],
    coverImage: MEDIA_ASSETS.rezuInvestment,
    heroImage: MEDIA_ASSETS.heroRezuInvestment,
    contactDesk: { en: 'Rezu Investment Group — Investment Relations', am: 'ረዙ ኢንቨስትመንት ግሩፕ — የኢንቨስትመንት ግንኙነት' },
    email: SITE_CONTACT.email,
    phone: SITE_CONTACT.phonePrimary,
    locationNote: SITE_CONTACT.addressFull,
  },
  {
    slug: 'tsemex-real-estate',
    name: { en: 'Tsemex Real Estate', am: 'ጸሜክስ ሪል እስቴት' },
    shortName: { en: 'Tsemex Real Estate', am: 'ጸሜክስ ሪል እስቴት' },
    tier: 'unit',
    relationshipLabel: {
      en: 'Part of Tsemex Global Enterprise Plc',
      am: 'የጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ አካል',
    },
    parentSlug: 'tsemex-global-enterprise',
    parentName: { en: 'Tsemex Global Enterprise Plc', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ' },
    badgeCode: 'TRE',
    accentColor: '#00529C',
    sector: {
      en: 'Luxury Apartments, Smart Homes & Hospitality',
      am: 'የቅንጦት አፓርታማዎች፣ ስማርት ቤቶች እና ሆስፒታሊቲ',
    },
    summary: {
      en: 'Property and hospitality arm developing Tsemex Suites in Sarbet and Bisrate Gebriel, smart homes, and luxury hotel developments such as MGallery by Sofitel.',
      am: 'በሳርቤትና ብስራተ ገብርኤል ጸሜክስ ስዊትስ፣ ስማርት ቤቶች እና እንደ ኤምጋለሪ ባይ ሶፊቴል ያሉ የቅንጦት ሆቴሎችን ያለማል።',
    },
    overview: [
      {
        en: 'Operating under Tsemex Global Enterprise Plc (Tsemex Developers / Tsemex Hotels & Business), the division builds upscale urban living and hospitality landmarks across prime Addis Ababa neighborhoods.',
        am: 'በጸሜክስ ግሎባል ኢንተርፕራይዝ ስር የሚሰራው ይህ ክፍል በአዲስ አበባ ተመራጭ ሰፈሮች ውስጥ ዘመናዊ የመኖሪያ እና የሆስፒታሊቲ ፕሮጀክቶችን ይገነባል።',
      },
      {
        en: 'Flagship developments include Tsemex Suites Sar-Bet (furnished 3–4 bedroom diplomatic residences), Tsemex Suite 1 & 2 in Bisrate Gebriel, and a 221-room 5-star hotel agreement with Accor Hotels (MGallery by Sofitel).',
        am: 'ዋና ዋና ፕሮጀክቶቹ ጸሜክስ ስዊትስ ሳርቤት፣ በብስራተ ገብርኤል ጸሜክስ ስዊት 1 እና 2 እንዲሁም ከአኮር ሆቴልስ ጋር የተፈረመውን ባለ 221 ክፍል ኤምጋለሪ ባይ ሶፊቴል ያካትታሉ።',
      },
    ],
    activities: [
      { en: 'Luxury furnished residences (Tsemex Suites Sar-Bet)', am: 'የቅንጦት የተሟሉ መኖሪያ አፓርታማዎች (ጸሜክስ ስዊትስ ሳርቤት)' },
      { en: 'Flagship residential towers in Bisrate Gebriel', am: 'በብስራተ ገብርኤል ዋና የመኖሪያ ህንጻዎች' },
      { en: 'International 5-star hospitality development (MGallery by Sofitel)', am: 'ዓለም አቀፍ ባለ 5 ኮከብ ሆቴል ልማት (ኤምጋለሪ ባይ ሶፊቴል)' },
    ],
    services: [
      {
        title: { en: 'Luxury Residential Development', am: 'የቅንጦት መኖሪያ ልማት' },
        description: {
          en: 'Smart homes and multi-bedroom apartments built for diplomats, executives, and modern families.',
          am: 'ለዲፕሎማቶች፣ ለስራ አስፈጻሚዎች እና ለዘመናዊ ቤተሰቦች የተነደፉ ስማርት ቤቶች እና አፓርታማዎች።',
        },
      },
      {
        title: { en: 'Hospitality Projects', am: 'የሆስፒታሊቲ ፕሮጀክቶች' },
        description: {
          en: 'Developing premier business and luxury hotels in partnership with global hospitality brands.',
          am: 'ከዓለም አቀፍ የሆቴል ብራንዶች ጋር በመተባበር ዘመናዊ የንግድ እና የቅንጦት ሆቴሎችን ማልማት።',
        },
      },
      {
        title: { en: 'Property Advisory & Stewardship', am: 'የንብረት ምክር እና አስተዳደር' },
        description: {
          en: 'End-to-end client care from unit viewing and handover to ongoing building services.',
          am: 'ከቤት ምርጫና ርክክብ ጀምሮ እስከ ቀጣይነት ያለው የህንጻ አገልግሎት ድረስ ሙሉ ድጋፍ።',
        },
      },
    ],
    coverImage: MEDIA_ASSETS.corporateAtrium,
    heroImage: MEDIA_ASSETS.heroRealEstate,
    contactDesk: { en: 'Tsemex Real Estate — Sales & Hospitality Desk', am: 'ጸሜክስ ሪል እስቴት — ሽያጭ እና ሆስፒታሊቲ' },
    email: SITE_CONTACT.email,
    phone: SITE_CONTACT.phonePrimary,
    locationNote: SITE_CONTACT.addressFull,
  },
  {
    slug: 'tsemex-electromechanical',
    name: { en: 'Tsemex Grade-I ElectroMechanical', am: 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል' },
    shortName: { en: 'Grade-I ElectroMechanical', am: 'ደረጃ 1 ኤሌክትሮሜካኒካል' },
    tier: 'unit',
    relationshipLabel: {
      en: 'Part of Tsemex Global Enterprise Plc',
      am: 'የጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ አካል',
    },
    parentSlug: 'tsemex-global-enterprise',
    parentName: { en: 'Tsemex Global Enterprise Plc', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ' },
    badgeCode: 'TEM',
    accentColor: '#00AEEF',
    sector: {
      en: 'Grade-1 ElectroMechanical & Water Treatment Works',
      am: 'የደረጃ 1 ኤሌክትሮሜካኒካል እና የውሃ ማጣሪያ ስራዎች',
    },
    summary: {
      en: 'Pioneer Grade-1 contractor executing water supply systems, wastewater treatment plants (WWTP), industrial automation, testing, commissioning, and O&M.',
      am: 'በውሃ አቅርቦት ስርዓቶች፣ በፍሳሽ ውሃ ማጣሪያ ጣቢያዎች (WWTP)፣ በአውቶሜሽን፣ በሙከራ፣ በኮሚሽኒንግ እና ጥገና ላይ ቀዳሚ የደረጃ 1 ተቋራጭ።',
    },
    overview: [
      {
        en: 'As a Grade-1 electromechanical and water works division within Tsemex Global Enterprise Plc, this unit pioneered advanced wastewater treatment technology integration across Ethiopia.',
        am: 'በጸሜክስ ግሎባል ኢንተርፕራይዝ ስር ያለው ይህ የደረጃ 1 ክፍል ዘመናዊ የፍሳሽ ውሃ ማጣሪያ ቴክኖሎጂን ወደ ኢትዮጵያ በማስተዋወቅ ቀዳሚ ነው።',
      },
      {
        en: 'Key engagements include the Addis Ababa 5-Package WWTP program, the GIZ 15-university wastewater project, Aksum University WWTP, Dessie Fecal Sludge Treatment Plant, and Wukro Water Supply & Sanitation.',
        am: 'ከዋና ስራዎቹ መካከል የአዲስ አበባ 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች፣ የGIZ 15 ዩኒቨርሲቲዎች ፕሮጀክት፣ የአክሱም ዩኒቨርሲቲ፣ የደሴ እና የውቅሮ ፕሮጀክቶች ይገኙበታል።',
      },
    ],
    activities: [
      { en: 'Wastewater Treatment Plants (WWTP) design, supply & installation', am: 'የፍሳሽ ውሃ ማጣሪያ ጣቢያዎች (WWTP) ዲዛይን፣ አቅርቦትና ተከላ' },
      { en: 'Urban and institutional water supply electromechanical works', am: 'የከተማ እና ተቋማዊ የውሃ አቅርቦት ኤሌክትሮሜካኒካል ስራዎች' },
      { en: 'Industrial automation, electrical switchgear & pumping stations', am: 'ኢንዱስትሪ አውቶሜሽን፣ ኤሌክትሪክ ስዊችጊር እና የፓምፕ ጣቢያዎች' },
      { en: 'Testing, commissioning, operation & maintenance (O&M)', am: 'ሙከራ፣ ኮሚሽኒንግ፣ ኦፕሬሽን እና ጥገና (O&M)' },
    ],
    services: [
      {
        title: { en: 'Water & Wastewater Engineering', am: 'የውሃ እና ፍሳሽ ምህንድስና' },
        description: {
          en: 'Package WWTPs, fecal sludge treatment facilities, and municipal water supply networks.',
          am: 'ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች፣ የደረቅ ቆሻሻ ውሃ ማጣሪያ እና የከተማ የውሃ መስመሮች።',
        },
      },
      {
        title: { en: 'Electrical & Automation Systems', am: 'ኤሌክትሪክ እና አውቶሜሽን ስርዓቶች' },
        description: {
          en: 'Medium/low voltage distribution, control panels, instrumentation, and SCADA automation.',
          am: 'የኃይል ማከፋፈያ፣ የመቆጣጠሪያ ፓነሎች እና የSCADA አውቶሜሽን ስራዎች።',
        },
      },
      {
        title: { en: 'Commissioning & O&M', am: 'ኮሚሽኒንግ እና ጥገና' },
        description: {
          en: 'Performance testing, operator training, and scheduled preventive maintenance.',
          am: 'የአፈጻጸም ሙከራ፣ የባለሙያ ስልጠና እና መደበኛ የጥገና አገልግሎት።',
        },
      },
    ],
    coverImage: MEDIA_ASSETS.electromechanical,
    heroImage: MEDIA_ASSETS.heroElectromechanical,
    contactDesk: { en: 'Tsemex Grade-I ElectroMechanical — Engineering', am: 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል — ምህንድስና' },
    email: SITE_CONTACT.email,
    phone: SITE_CONTACT.phonePrimary,
    locationNote: SITE_CONTACT.addressFull,
  },
  {
    slug: 'tsemex-trading-house',
    name: { en: 'Tsemex Trading House', am: 'ጸሜክስ ትሬዲንግ ሀውስ' },
    shortName: { en: 'Tsemex Trading House', am: 'ጸሜክስ ትሬዲንግ ሀውስ' },
    tier: 'unit',
    relationshipLabel: {
      en: 'Part of Tsemex Global Enterprise Plc',
      am: 'የጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ አካል',
    },
    parentSlug: 'tsemex-global-enterprise',
    parentName: { en: 'Tsemex Global Enterprise Plc', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ' },
    badgeCode: 'TTH',
    accentColor: '#ED1C24',
    sector: {
      en: 'Industrial Imports & Global Agro-Product Exports',
      am: 'የኢንዱስትሪ አስመጪ እና የግብርና ምርቶች ኤክስፖርት',
    },
    summary: {
      en: 'Importing water-related equipment, pumps, generators, pipes, and industrial machinery while exporting Ethiopian coffee, oilseeds, and pulses globally.',
      am: 'የውሃ ስራ እቃዎችን፣ ፓምፖችን፣ ጄኔሬተሮችን እና ቱቦዎችን ያስመጣል፤ የኢትዮጵያ ቡና፣ የቅባት እህሎች እና ጥራጥሬዎችን ወደ ውጭ ይልካል።',
    },
    overview: [
      {
        en: 'Rooted in Tsemex’s founding business launched in 2001, Tsemex Trading House operates both import supply chains and export trade corridors linking Ethiopia with international markets.',
        am: 'በ2001 በተጀመረው የጸሜክስ መስራች ስራ ላይ የተመሰረተው ጸሜክስ ትሬዲንግ ሀውስ የአስመጪ እና የላኪ ንግድ ስራዎችን ያከናውናል።',
      },
      {
        en: 'Imports serve government and international tenders across water products, machinery, pumps, generators, pipes, and fittings. Exports supply coffee beans, soybeans, sesame seeds, and pulses to markets including the USA, Turkey, Europe, Dubai, and Saudi Arabia.',
        am: 'በአስመጪ ዘርፍ የውሃ እቃዎች፣ ማሽነሪዎች፣ ፓምፖች፣ ጄኔሬተሮችና ቱቦዎችን ያቀርባል። በኤክስፖርት ዘርፍ ቡና፣ አኩሪ አተር፣ ሰሊጥ እና ጥራጥሬዎችን ወደ አሜሪካ፣ ቱርክ፣ አውሮፓ፣ ዱባይ እና ሳዑዲ አረቢያ ይልካል።',
      },
    ],
    activities: [
      { en: 'Import of water equipment, pumps, generators, pipes & fittings', am: 'የውሃ እቃዎች፣ ፓምፖች፣ ጄኔሬተሮች እና ቱቦዎች ማስመጣት' },
      { en: 'Participation in government and international supply tenders', am: 'በመንግስታዊ እና ዓለም አቀፍ የአቅርቦት ጨረታዎች መሳተፍ' },
      { en: 'Export of coffee beans, sesame seeds, soybeans & pulses', am: 'የቡና፣ ሰሊጥ፣ አኩሪ አተር እና ጥራጥሬ ኤክስፖርት' },
      { en: 'Export markets: USA, Turkey, Europe, Dubai & Saudi Arabia', am: 'የኤክስፖርት መዳረሻዎች፦ አሜሪካ፣ ቱርክ፣ አውሮፓ፣ ዱባይ እና ሳዑዲ አረቢያ' },
    ],
    services: [
      {
        title: { en: 'Technical & Industrial Imports', am: 'ቴክኒካል እና ኢንዱስትሪ አስመጪ' },
        description: {
          en: 'Verified sourcing of industrial machinery, generators, water pumps, pipes, and fittings for major tenders.',
          am: 'ለታላላቅ ጨረታዎች የኢንዱስትሪ ማሽነሪ፣ ጄኔሬተር፣ የውሃ ፓምፕ እና ቱቦዎች አቅርቦት።',
        },
      },
      {
        title: { en: 'Agro-Product Exports', am: 'የግብርና ምርቶች ኤክስፖርት' },
        description: {
          en: 'Quality-checked Ethiopian coffee, oilseeds, and pulses exported to international buyers.',
          am: 'ጥራታቸውን የጠበቁ የኢትዮጵያ ቡና፣ የቅባት እህሎች እና ጥራጥሬዎችን ወደ ዓለም ገበያ መላክ።',
        },
      },
      {
        title: { en: 'Logistics & Supply Coordination', am: 'ሎጅስቲክስ እና አቅርቦት ቅንጅት' },
        description: {
          en: 'Streamlined freight forwarding, customs documentation, and reliable delivery tracking.',
          am: 'ቀልጣፋ የጭነት ማስተላለፍ፣ የጉምሩክ ሰነድ ስራ እና አስተማማኝ አቅርቦት።',
        },
      },
    ],
    coverImage: MEDIA_ASSETS.heroTradingHouse,
    heroImage: MEDIA_ASSETS.heroTradingHouse,
    contactDesk: { en: 'Tsemex Trading House — Import & Export Desk', am: 'ጸሜክስ ትሬዲንግ ሀውስ — አስመጪ እና ላኪ ክፍል' },
    email: SITE_CONTACT.email,
    phone: SITE_CONTACT.phonePrimary,
    locationNote: SITE_CONTACT.addressFull,
  },
];

export const DIRECT_COMPANIES = COMPANIES.filter((c) => c.tier === 'direct');
export const GLOBAL_ENTERPRISE_UNITS = COMPANIES.filter((c) => c.parentSlug === 'tsemex-global-enterprise');

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'addis-ababa-package-wwtp',
    title: {
      en: 'Addis Ababa Package Wastewater Treatment Plants',
      am: 'የአዲስ አበባ ፓኬጅ የፍሳሽ ውሃ ማጣሪያ ጣቢያዎች',
    },
    status: 'completed',
    category: { en: 'Water & Wastewater', am: 'ውሃ እና ፍሳሽ ማጣሪያ' },
    companySlug: 'tsemex-electromechanical',
    companyName: { en: 'Tsemex Grade-I ElectroMechanical', am: 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል' },
    location: { en: 'Addis Ababa, Ethiopia', am: 'አዲስ አበባ፣ ኢትዮጵያ' },
    timeframeLabel: { en: 'Verified tsemex.com Record', am: 'ከ tsemex.com የተገኘ' },
    summary: {
      en: 'Design, supply, installation, and commissioning of 5 package WWTPs (400 m³/day to 4,000 m³/day capacity) for the Addis Ababa Water & Sanitation Development & Rehabilitation Project Office.',
      am: 'ለአዲስ አበባ ውሃ እና ፍሳሽ ልማት ፕሮጀክት ጽ/ቤት ከ400 እስከ 4,000 ሜትር ኩብ/ቀን አቅም ያላቸው 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች ዲዛይን፣ አቅርቦትና ተከላ።',
    },
    description: [
      {
        en: 'Commissioned by the Addis Ababa Water and Sanitation Development & Rehabilitation Project Office, this program delivered five modern package wastewater treatment plants scaling between 400 m³/day and 4,000 m³/day.',
        am: 'በአዲስ አበባ ውሃ እና ፍሳሽ ልማትና መልሶ ግንባታ ፕሮጀክት ጽ/ቤት የተሰጠው ይህ ፕሮጀክት ከ400 እስከ 4,000 ሜ³/ቀን አቅም ያላቸው አምስት ዘመናዊ ጣቢያዎችን አቅርቧል።',
      },
    ],
    scopeHighlights: [
      { en: '5 package WWTP installations (400 – 4,000 m³/day)', am: '5 ፓኬጅ WWTP ተከላዎች (400 – 4,000 ሜ³/ቀን)' },
      { en: 'Complete design, supply, installation & commissioning', am: 'ሙሉ ዲዛይን፣ አቅርቦት፣ ተከላ እና ኮሚሽኒንግ' },
      { en: 'Process automation and operator handover training', am: 'የስራ ሂደት አውቶሜሽን እና የኦፕሬተር ስልጠና' },
    ],
    coverImage: MEDIA_ASSETS.electromechanical,
    galleryImages: [MEDIA_ASSETS.electromechanical, MEDIA_ASSETS.globalEnterprise],
  },
  {
    slug: 'giz-university-wastewater-project',
    title: {
      en: 'GIZ 15-University Wastewater Treatment Project',
      am: 'የGIZ 15 ዩኒቨርሲቲዎች የፍሳሽ ውሃ ማጣሪያ ፕሮጀክት',
    },
    status: 'completed',
    category: { en: 'Water & MEP Engineering', am: 'ውሃ እና ኤሌክትሮሜካኒካል' },
    companySlug: 'tsemex-electromechanical',
    companyName: { en: 'Tsemex Grade-I ElectroMechanical', am: 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል' },
    location: { en: '15 Public Universities, Ethiopia', am: '15 ዩኒቨርሲቲዎች፣ ኢትዮጵያ' },
    timeframeLabel: { en: 'In Collaboration with GIZ', am: 'ከGIZ ጋር በመተባበር' },
    summary: {
      en: 'Electromechanical design, material supply, installation, and testing of wastewater treatment plants across 15 universities in collaboration with German Development Cooperation (GIZ).',
      am: 'ከጀርመን ልማት ትብብር (GIZ) ጋር በመተባበር በ15 ዩኒቨርሲቲዎች የተከናወነ የኤሌክትሮሜካኒካል ዲዛይን፣ አቅርቦት፣ ተከላ እና ሙከራ።',
    },
    description: [
      {
        en: 'Executed across fifteen university campuses in partnership with GIZ, delivering sustainable institutional wastewater treatment infrastructure built for reliable long-term campus operations.',
        am: 'ከGIZ ጋር በመተባበር በአስራ አምስት ዩኒቨርሲቲዎች ውስጥ ዘላቂ የፍሳሽ ውሃ ማጣሪያ መሰረተ-ልማት ተገንብቷል።',
      },
    ],
    scopeHighlights: [
      { en: 'Electromechanical execution across 15 university campuses', am: 'በ15 ዩኒቨርሲቲዎች የኤሌክትሮሜካኒካል ስራ' },
      { en: 'Equipment supply, testing, and commissioning', am: 'የመሳሪያ አቅርቦት፣ ሙከራ እና ኮሚሽኒንግ' },
      { en: 'Partnership with German Development Cooperation (GIZ)', am: 'ከጀርመን ልማት ትብብር (GIZ) ጋር አጋርነት' },
    ],
    coverImage: MEDIA_ASSETS.globalEnterprise,
    galleryImages: [MEDIA_ASSETS.globalEnterprise, MEDIA_ASSETS.electromechanical],
  },
  {
    slug: 'gereb-segen-water-supply',
    title: {
      en: 'Gereb Segen Water Supply Project (Mekelle)',
      am: 'የገረብ ሰገን የውሃ አቅርቦት ፕሮጀክት (መቐለ)',
    },
    status: 'completed',
    category: { en: 'Civil & Water Works', am: 'ሲቪል እና የውሃ ስራዎች' },
    companySlug: 'raycon-construction',
    companyName: { en: 'Raycon Construction', am: 'ሬይኮን ኮንስትራክሽን' },
    location: { en: 'Mekelle, Tigray Region, Ethiopia', am: 'መቐለ፣ ኢትዮጵያ' },
    timeframeLabel: { en: 'JV with Raycon Construction', am: 'ከሬይኮን ጋር በሽርክና' },
    summary: {
      en: 'Civil works, pipe supply, and installation commissioned via the Tigray Water Resource Bureau in joint venture between Tsemex and Raycon Construction.',
      am: 'በትግራይ ውሃ ሀብት ቢሮ አማካኝነት በጸሜክስ እና ሬይኮን ኮንስትራክሽን ሽርክና የተከናወነ የሲቪል ስራ፣ የቱቦ አቅርቦት እና ዝርጋታ።',
    },
    description: [
      {
        en: 'A major municipal water infrastructure undertaking delivered in joint venture with Raycon Construction, covering heavy civil works, pipeline procurement, and field installation.',
        am: 'በሬይኮን ኮንስትራክሽን ሽርክና የተከናወነ ታላቅ የከተማ ውሃ አቅርቦት መሰረተ-ልማት ፕሮጀክት።',
      },
    ],
    scopeHighlights: [
      { en: 'Civil infrastructure and water reservoir foundation works', am: 'የሲቪል መሰረተ-ልማት እና የውሃ ማጠራቀሚያ መሰረት ስራ' },
      { en: 'Municipal pipeline supply and installation', am: 'የውሃ ቱቦ አቅርቦት እና ዝርጋታ' },
      { en: 'Tigray Water Resource Bureau mandate', am: 'በትግራይ ውሃ ሀብት ቢሮ የተሰጠ ፕሮጀክት' },
    ],
    coverImage: MEDIA_ASSETS.rayconConstruction,
    galleryImages: [MEDIA_ASSETS.rayconConstruction, MEDIA_ASSETS.electromechanical],
  },
  {
    slug: 'tsemex-suites-sarbet-bisrate',
    title: {
      en: 'Tsemex Suites (Sarbet & Bisrate Gebriel)',
      am: 'ጸሜክስ ስዊትስ (ሳርቤት እና ብስራተ ገብርኤል)',
    },
    status: 'completed',
    category: { en: 'Real Estate & Hospitality', am: 'ሪል እስቴት እና ሆስፒታሊቲ' },
    companySlug: 'tsemex-real-estate',
    companyName: { en: 'Tsemex Real Estate', am: 'ጸሜክስ ሪል እስቴት' },
    location: { en: 'Sarbet & Bisrate Gebriel, Addis Ababa', am: 'ሳርቤት እና ብስራተ ገብርኤል፣ አዲስ አበባ' },
    timeframeLabel: { en: 'Flagship Residences', am: 'ዋና የመኖሪያ ፕሮጀክቶች' },
    summary: {
      en: 'Upscale furnished 3–4 bedroom diplomatic residences at Tsemex Suites Sar-Bet and flagship Suite 1 & 2 developments in Bisrate Gebriel.',
      am: 'በሳርቤት ባለ 3–4 መኝታ ቤት የተሟሉ መኖሪያዎች እንዲሁም በብስራተ ገብርኤል ጸሜክስ ስዊት 1 እና 2።',
    },
    description: [
      {
        en: 'Positioned in premier Addis Ababa neighborhoods close to diplomatic missions and international schools, Tsemex Suites combine modern interior comfort with enduring architectural quality.',
        am: 'ለዲፕሎማቲክ ተቋማትና ዓለም አቀፍ ትምህርት ቤቶች ቅርብ በሆኑ ቦታዎች የተገነቡ ዘመናዊ የመኖሪያ አፓርታማዎች።',
      },
    ],
    scopeHighlights: [
      { en: 'Luxury furnished 3 to 4 bedroom suites in Sarbet', am: 'በሳርቤት የተሟሉ ባለ 3–4 መኝታ ስዊትስ' },
      { en: 'Tsemex Suite 1 & 2 flagship properties in Bisrate Gebriel', am: 'በብስራተ ገብርኤል ጸሜክስ ስዊት 1 እና 2' },
    ],
    coverImage: MEDIA_ASSETS.corporateAtrium,
    galleryImages: [MEDIA_ASSETS.corporateAtrium, MEDIA_ASSETS.globalEnterprise],
  },
  {
    slug: 'mgallery-by-sofitel-addis',
    title: {
      en: 'MGallery by Sofitel — 5-Star Luxury Hotel',
      am: 'ኤምጋለሪ ባይ ሶፊቴል — ባለ 5 ኮከብ ሆቴል',
    },
    status: 'ongoing',
    category: { en: 'Hospitality Development', am: 'የሆስፒታሊቲ ልማት' },
    companySlug: 'tsemex-real-estate',
    companyName: { en: 'Tsemex Real Estate', am: 'ጸሜክስ ሪል እስቴት' },
    location: { en: 'Addis Ababa, Ethiopia', am: 'አዲስ አበባ፣ ኢትዮጵያ' },
    timeframeLabel: { en: 'Agreement with Accor Hotels', am: 'ከአኮር ሆቴልስ ጋር ስምምነት' },
    summary: {
      en: 'Landmark 5-star luxury hotel development featuring 221 rooms and multiple food & beverage outlets in partnership with Accor Hotels.',
      am: 'ከአኮር ሆቴልስ ጋር በመተባበር 221 ክፍሎች እና በርካታ ምግብና መጠጥ አገልግሎቶችን ያካተተ ባለ 5 ኮከብ የሆቴል ልማት።',
    },
    description: [
      {
        en: 'Tsemex Hotels & Business signed a hospitality agreement with Accor Hotels to bring the distinguished MGallery by Sofitel 5-star brand to Addis Ababa, expanding international-standard accommodation capacity.',
        am: 'ጸሜክስ ሆቴልስ እና ቢዝነስ ከአኮር ሆቴልስ ጋር የ221 ክፍሎች ባለ 5 ኮከብ ኤምጋለሪ ባይ ሶፊቴል ሆቴል ለማልማት ስምምነት ፈርሟል።',
      },
    ],
    scopeHighlights: [
      { en: '221 luxury guest rooms and suites', am: '221 የቅንጦት እንግዳ ማረፊያ ክፍሎች' },
      { en: 'Multiple specialty food & beverage outlets', am: 'በርካታ የምግብ እና መጠጥ አገልግሎቶች' },
      { en: 'International brand standards with Accor Hotels', am: 'ከአኮር ሆቴልስ ጋር ዓለም አቀፍ ደረጃ' },
    ],
    coverImage: MEDIA_ASSETS.heroSkyline,
    galleryImages: [MEDIA_ASSETS.heroSkyline, MEDIA_ASSETS.corporateAtrium],
  },
  {
    slug: 'kombolcha-pretreatment-works',
    title: {
      en: 'Kombolcha Industrial Park Pre-Treatment Works',
      am: 'የኮምቦልቻ ኢንዱስትሪ ፓርክ ቅድመ-ማጣሪያ ስራዎች',
    },
    status: 'ongoing',
    category: { en: 'Industrial Infrastructure', am: 'የኢንዱስትሪ መሰረተ-ልማት' },
    companySlug: 'raycon-construction',
    companyName: { en: 'Raycon Construction', am: 'ሬይኮን ኮንስትራክሽን' },
    location: { en: 'Kombolcha, Ethiopia', am: 'ኮምቦልቻ፣ ኢትዮጵያ' },
    timeframeLabel: { en: 'Industrial Water Infrastructure', am: 'የኢንዱስትሪ ውሃ መሰረተ-ልማት' },
    summary: {
      en: 'Industrial pre-treatment civil and water engineering infrastructure supporting manufacturing wastewater compliance at Kombolcha Industrial Park.',
      am: 'በኮምቦልቻ ኢንዱስትሪ ፓርክ የኢንዱስትሪ ፍሳሽ ውሃ ቅድመ-ማጣሪያ ሲቪል እና የውሃ ምህንድስና ስራ።',
    },
    description: [
      {
        en: 'Focused on industrial wastewater pre-treatment infrastructure, combining Raycon Construction’s civil contracting strengths with Tsemex’s deep water-treatment engineering background.',
        am: 'የሬይኮን ኮንስትራክሽን የሲቪል ግንባታ አቅምን ከጸሜክስ የውሃ ማጣሪያ ልምድ ጋር በማቀናጀት የሚከናወን ፕሮጀክት።',
      },
    ],
    scopeHighlights: [
      { en: 'Pre-treatment civil works and process basins', am: 'የቅድመ-ማጣሪያ ሲቪል ስራዎች እና ገንዳዎች' },
      { en: 'Environmental compliance water engineering', am: 'አካባቢን የጠበቀ የውሃ ምህንድስና' },
    ],
    coverImage: MEDIA_ASSETS.rezuInvestment,
    galleryImages: [MEDIA_ASSETS.rezuInvestment, MEDIA_ASSETS.rayconConstruction],
    visualVariant: 'blueprint',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'member-1',
    name: { en: 'Executive Name Pending Upload', am: 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል' },
    roleTitle: { en: 'Group Chief Executive Officer', am: 'የቡድኑ ዋና ስራ አስፈጻሚ' },
    entityName: { en: 'Tsemex Business Group', am: 'ጸሜክስ ቢዝነስ ግሩፕ' },
    monogram: 'TBG',
    bio: {
      en: 'Provides strategic leadership, governance oversight, and unified corporate direction across all Tsemex companies and sister entities.',
      am: 'በሁሉም የጸሜክስ ኩባንያዎች ላይ ስትራቴጂካዊ አመራር እና ወጥ የሆነ የአስተዳደር አቅጣጫ ይሰጣል።',
    },
    linkedin: '#linkedin',
    email: SITE_CONTACT.email,
    order: 1,
  },
  {
    id: 'member-2',
    name: { en: 'Executive Name Pending Upload', am: 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል' },
    roleTitle: { en: 'Managing Director', am: 'ማኔጂንግ ዳይሬክተር' },
    entityName: { en: 'Tsemex Global Enterprise Plc', am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ ኃ/የተ/የግ/ማ' },
    monogram: 'TGE',
    bio: {
      en: 'Directs Grade-1 electromechanical engineering, real estate, hospitality, and international trading operations under one integrated system.',
      am: 'የደረጃ 1 ኤሌክትሮሜካኒካል፣ ሪል እስቴት፣ ሆስፒታሊቲ እና የአስመጪ-ላኪ ንግድ ስራዎችን ይመራል።',
    },
    linkedin: '#linkedin',
    order: 2,
  },
  {
    id: 'member-3',
    name: { en: 'Executive Name Pending Upload', am: 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል' },
    roleTitle: { en: 'Managing Director', am: 'ማኔጂንግ ዳይሬክተር' },
    entityName: { en: 'Rezu Investment Group', am: 'ረዙ ኢንቨስትመንት ግሩፕ' },
    monogram: 'RIG',
    bio: {
      en: 'Leads strategic investment evaluation, capital governance, and institutional partnership structuring.',
      am: 'የስትራቴጂካዊ ኢንቨስትመንት ግምገማ፣ ካፒታል አስተዳደር እና ተቋማዊ አጋርነትን ይመራል።',
    },
    linkedin: '#linkedin',
    order: 3,
  },
  {
    id: 'member-4',
    name: { en: 'Executive Name Pending Upload', am: 'ስም በአስተዳደር ዳሽቦርድ ይጨመራል' },
    roleTitle: { en: 'Managing Director', am: 'ማኔጂንግ ዳይሬክተር' },
    entityName: { en: 'Raycon Construction', am: 'ሬይኮን ኮንስትራክሽን' },
    monogram: 'RCN',
    bio: {
      en: 'Oversees Grade-1 building (BC-1) and water works (WWC-1) contracting, civil infrastructure, and heavy machinery rental operations.',
      am: 'የደረጃ 1 የህንጻ (BC-1) እና የውሃ ስራዎች (WWC-1) ኮንትራክቲንግ እና የማሽነሪ ኪራይ ስራዎችን ይመራል።',
    },
    linkedin: '#linkedin',
    order: 4,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-img-1',
    type: 'image',
    imageUrl: MEDIA_ASSETS.electromechanical,
    imageLabel: {
      en: 'Water & Wastewater Commissioning Certificate Slot',
      am: 'የውሃ እና ፍሳሽ ማጣሪያ የምስክር ወረቀት ፎቶ ቦታ',
    },
    personName: { en: 'Uploaded Testimonial Photo #1', am: 'የምስክርነት ፎቶ #1' },
    designation: { en: 'Project Completion & Appreciation Letter', am: 'የፕሮጀክት ማጠናቀቂያ እና ምስጋና ደብዳቤ' },
    organization: { en: 'Ready for Admin Upload', am: 'በአስተዳደር ዳሽቦርድ ይጫናል' },
  },
  {
    id: 'test-img-2',
    type: 'image',
    imageUrl: MEDIA_ASSETS.globalEnterprise,
    imageLabel: {
      en: 'Client Recognition & Certificate Slot',
      am: 'የደንበኛ እውቅና እና ምስክር ወረቀት ፎቶ ቦታ',
    },
    personName: { en: 'Uploaded Testimonial Photo #2', am: 'የምስክርነት ፎቶ #2' },
    designation: { en: 'Official Partner Letter / Award', am: 'ይፋዊ የአጋርነት ደብዳቤ / ሽልማት' },
    organization: { en: 'Ready for Admin Upload', am: 'በአስተዳደር ዳሽቦርድ ይጫናል' },
  },
  {
    id: 'test-img-3',
    type: 'image',
    imageUrl: MEDIA_ASSETS.rayconConstruction,
    imageLabel: {
      en: 'Construction Delivery Endorsement Slot',
      am: 'የግንባታ አፈጻጸም ምስክርነት ፎቶ ቦታ',
    },
    personName: { en: 'Uploaded Testimonial Photo #3', am: 'የምስክርነት ፎቶ #3' },
    designation: { en: 'Site Handover & Appreciation Photo', am: 'የፕሮጀክት ርክክብ እና ምስጋና ፎቶ' },
    organization: { en: 'Ready for Admin Upload', am: 'በአስተዳደር ዳሽቦርድ ይጫናል' },
  },
  {
    id: 'test-text-1',
    type: 'text',
    quote: {
      en: 'Superior quality, robust engineering, unswerving business ethics, and transparency remain the standard expected on every collaborative water and building program.',
      am: 'የላቀ ጥራት፣ ጠንካራ ምህንድስና፣ የጸና የንግድ ስነ-ምግባር እና ግልጽነት በእያንዳንዱ የትብብር ፕሮጀክት ላይ መሰረታዊ መመዘኛ ናቸው።',
    },
    personName: { en: 'Institutional Partner Perspective', am: 'የተቋማዊ አጋር እይታ' },
    designation: { en: 'Sample Text Entry (Editable via CMS)', am: 'ናሙና የጽሁፍ ምስክርነት' },
  },
];

export const CLIENTS: PartnerItem[] = [
  {
    id: 'c-aawsa',
    name: 'AAWSDRPO',
    sector: 'Water & Infrastructure',
    code: 'AAW',
    verifiedFromSource: true,
    description: {
      en: 'Addis Ababa Water & Sanitation Development & Rehabilitation Project Office — 5 package wastewater treatment plants.',
      am: 'የአዲስ አበባ ውሃ እና ፍሳሽ ልማትና መልሶ ግንባታ ፕሮጀክት ጽ/ቤት — 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች።',
    },
  },
  {
    id: 'c-twrb',
    name: 'Tigray Water Resource Bureau',
    sector: 'Water & Infrastructure',
    code: 'TWR',
    verifiedFromSource: true,
    description: {
      en: 'Gereb Segen Water Supply Project (Mekelle) commissioning authority.',
      am: 'የገረብ ሰገን የውሃ አቅርቦት ፕሮጀክት (መቐለ) ባለቤት ተቋም።',
    },
  },
  {
    id: 'c-slot-1',
    name: 'Client Logo Slot 01',
    sector: 'Water & Infrastructure',
    code: 'CL 01',
    description: {
      en: 'Upload official municipal or institutional client PNG/SVG logo via Admin Dashboard.',
      am: 'ይፋዊ የማዘጋጃ ቤት ወይም ተቋማዊ ደንበኛ ሎጎ በአስተዳደር ዳሽቦርድ ይጫናል።',
    },
  },
  {
    id: 'c-slot-2',
    name: 'Client Logo Slot 02',
    sector: 'Hospitality & Real Estate',
    code: 'CL 02',
    description: {
      en: 'Upload official corporate or university client logo preserving natural proportions.',
      am: 'የመጀመሪያውን መጠን ሳያዛባ ይፋዊ የደንበኛ ሎጎ ይጫናል።',
    },
  },
  {
    id: 'c-slot-3',
    name: 'Client Logo Slot 03',
    sector: 'Supply & Commercial',
    code: 'CL 03',
    description: {
      en: 'Upload industrial park or public sector commissioning client logo.',
      am: 'የኢንዱስትሪ ፓርክ ወይም የመንግስት ተቋም ደንበኛ ሎጎ ይጫናል።',
    },
  },
  {
    id: 'c-slot-4',
    name: 'Client Logo Slot 04',
    sector: 'Water & Infrastructure',
    code: 'CL 04',
    description: {
      en: 'Upload regional bureau or institutional client logo via Admin Dashboard.',
      am: 'የክልል ቢሮ ወይም ተቋማዊ ደንበኛ ሎጎ በአስተዳደር ዳሽቦርድ ይጫናል።',
    },
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: 'p-giz',
    name: 'GIZ',
    sector: 'International Cooperation',
    code: 'GIZ',
    verifiedFromSource: true,
    description: {
      en: 'German Development Cooperation — collaborated on 15-university wastewater treatment plants.',
      am: 'የጀርመን ልማት ትብብር — በ15 ዩኒቨርሲቲዎች የፍሳሽ ማጣሪያ ጣቢያ ፕሮጀክት ትብብር።',
    },
  },
  {
    id: 'p-accor',
    name: 'Accor Hotels',
    sector: 'Hospitality & Real Estate',
    code: 'ACC',
    verifiedFromSource: true,
    description: {
      en: 'Hospitality brand partner for MGallery by Sofitel (221-room 5-star hotel).',
      am: 'ለኤምጋለሪ ባይ ሶፊቴል (221 ክፍሎች ባለ 5 ኮከብ ሆቴል) የሆስፒታሊቲ አጋር።',
    },
  },
  {
    id: 'p-slot-1',
    name: 'Partner Logo Slot 01',
    sector: 'Supply & Commercial',
    code: 'PT 01',
    description: {
      en: 'Upload international OEM equipment supplier or commercial partner PNG/SVG logo.',
      am: 'የዓለም አቀፍ መሳሪያ አቅራቢ ወይም የንግድ አጋር ሎጎ ይጫናል።',
    },
  },
  {
    id: 'p-slot-2',
    name: 'Partner Logo Slot 02',
    sector: 'International Cooperation',
    code: 'PT 02',
    description: {
      en: 'Upload official development cooperation or engineering partner logo.',
      am: 'ይፋዊ የልማት ትብብር ወይም የምህንድስና አጋር ሎጎ ይጫናል።',
    },
  },
  {
    id: 'p-slot-3',
    name: 'Partner Logo Slot 03',
    sector: 'Supply & Commercial',
    code: 'PT 03',
    description: {
      en: 'Upload banking, trade finance, or logistics partner logo preserving proportions.',
      am: 'የባንክ፣ የንግድ ፋይናንስ ወይም የሎጅስቲክስ አጋር ሎጎ ይጫናል።',
    },
  },
  {
    id: 'p-slot-4',
    name: 'Partner Logo Slot 04',
    sector: 'Hospitality & Real Estate',
    code: 'PT 04',
    description: {
      en: 'Upload hospitality or institutional real estate partner logo.',
      am: 'የሆስፒታሊቲ ወይም የሪል እስቴት አጋር ሎጎ ይጫናል።',
    },
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'tsemex-group-unified-digital-platform',
    title: {
      en: 'Tsemex Business Group Unveils Modern Bilingual Corporate Platform',
      am: 'ጸሜክስ ቢዝነስ ግሩፕ ዘመናዊ ባለ ሁለት ቋንቋ ድህረ-ገጽ አስተዋወቀ',
    },
    category: 'Corporate',
    dateLabel: { en: 'Corporate Update', am: 'የድርጅት ዜና' },
    readTime: '3 min',
    featured: true,
    excerpt: {
      en: 'Bringing Tsemex Global Enterprise Plc, Rezu Investment Group, Raycon Construction, and three specialized units together in English and Amharic.',
      am: 'ጸሜክስ ግሎባል ኢንተርፕራይዝ፣ ረዙ ኢንቨስትመንት ግሩፕ፣ ሬይኮን ኮንስትራክሽን እና ሶስት ልዩ ክፍሎችን በእንግሊዝኛ እና በአማርኛ አቀናጅቷል።',
    },
    paragraphs: [
      {
        en: 'Established in 2001 as an importer and distributor, Tsemex has expanded into a multi-industry Ethiopian business group with legally independent sister companies managed under a unified system.',
        am: 'በ2001 እንደ አስመጪ እና አከፋፋይ የተመሰረተው ጸሜክስ፣ አሁን በተለያዩ ዘርፎች የተሰማሩ እህት ኩባንያዎችን በአንድ ወጥ ስርዓት የሚያስተዳድር ታላቅ የንግድ ቡድን ሆኗል።',
      },
      {
        en: 'This redesigned platform introduces the official Tsemex logo color system, dark and light themes, English and Amharic switching, and dedicated company destinations prepared for subdomain hosting.',
        am: 'ይህ አዲስ ድህረ-ገጽ የጸሜክስን ይፋዊ ቀለሞች፣ ብሩህና ጨለማ ገጽታዎችን፣ የእንግሊዝኛና አማርኛ ቋንቋ ምርጫን እና ለእያንዳንዱ ኩባንያ የተለየ ገጽ ያቀርባል።',
      },
    ],
    coverImage: MEDIA_ASSETS.heroSkyline,
  },
  {
    slug: 'pioneering-wastewater-treatment-ethiopia',
    title: {
      en: 'Advancing Clean Water & Wastewater Treatment Across Ethiopian Institutions',
      am: 'በኢትዮጵያ ተቋማት የንጹህ ውሃ እና የፍሳሽ ማጣሪያ ስራዎችን ማስፋፋት',
    },
    category: 'Water & MEP',
    dateLabel: { en: 'Engineering Highlight', am: 'የምህንድስና ትኩረት' },
    readTime: '4 min',
    excerpt: {
      en: 'From the Addis Ababa 5-package WWTP program to 15 public universities in partnership with GIZ.',
      am: 'ከአዲስ አበባ 5 ፓኬጅ የፍሳሽ ማጣሪያ ጣቢያዎች እስከ GIZ የ15 ዩኒቨርሲቲዎች ፕሮጀክት።',
    },
    paragraphs: [
      {
        en: 'Tsemex pioneered advanced wastewater treatment technology integration in Ethiopia, delivering reliable package plants ranging from 400 m³/day to 4,000 m³/day capacity alongside automated operation and maintenance.',
        am: 'ጸሜክስ ዘመናዊ የፍሳሽ ውሃ ማጣሪያ ቴክኖሎጂን በኢትዮጵያ በማስተዋወቅ ከ400 እስከ 4,000 ሜ³/ቀን አቅም ያላቸውን ጣቢያዎች ገንብቷል።',
      },
    ],
    coverImage: MEDIA_ASSETS.electromechanical,
  },
  {
    slug: 'hospitality-mgallery-sofitel-partnership',
    title: {
      en: 'Expanding Hospitality: MGallery by Sofitel & Tsemex Suites',
      am: 'የሆስፒታሊቲ እድገት፦ ኤምጋለሪ ባይ ሶፊቴል እና ጸሜክስ ስዊትስ',
    },
    category: 'Real Estate',
    dateLabel: { en: 'Hospitality Update', am: 'የሆስፒታሊቲ ዜና' },
    readTime: '3 min',
    excerpt: {
      en: 'Bringing 5-star hospitality in partnership with Accor Hotels alongside luxury residential suites in Sarbet and Bisrate Gebriel.',
      am: 'ከአኮር ሆቴልስ ጋር ባለ 5 ኮከብ ሆቴል እንዲሁም በሳርቤትና ብስራተ ገብርኤል የቅንጦት መኖሪያ አፓርታማዎች።',
    },
    paragraphs: [
      {
        en: 'With flagship residential properties in Sarbet and Bisrate Gebriel and the 221-room MGallery by Sofitel hotel agreement with Accor Hotels, Tsemex continues investing in premier urban hospitality.',
        am: 'በሳርቤትና ብስራተ ገብርኤል ባሉ መኖሪያዎች እና ከአኮር ሆቴልስ ጋር በተፈረመው የ221 ክፍል ኤምጋለሪ ባይ ሶፊቴል ሆቴል ልማት ጸሜክስ በዘርፉ ቀጣይነት ያለው እድገት እያስመዘገበ ነው።',
      },
    ],
    coverImage: MEDIA_ASSETS.corporateAtrium,
  },
  {
    slug: 'raycon-bc1-wwc1-capabilities',
    title: {
      en: 'Raycon Construction: Dual Grade-1 Strength in Building & Water Works',
      am: 'ሬይኮን ኮንስትራክሽን፦ በህንጻ እና በውሃ ስራዎች ድርብ የደረጃ 1 አቅም',
    },
    category: 'Construction',
    dateLabel: { en: 'Construction Briefing', am: 'የግንባታ መረጃ' },
    readTime: '3 min',
    excerpt: {
      en: 'Combining BC-1 building licenses, WWC-1 water engineering capacity, and heavy machinery rental across major civil works.',
      am: 'የBC-1 ህንጻ ግንባታ፣ የWWC-1 የውሃ ስራ ፈቃድ እና የከባድ ማሽነሪ ኪራይን በማቀናጀት ታላላቅ ስራዎችን ማከናወን።',
    },
    paragraphs: [
      {
        en: 'Holding both Grade-1 Building Contractor (BC-1) and Grade-1 Water Works Contractor (WWC-1) qualifications, Raycon Construction supports luxury buildings, municipal water supply networks, and industrial pre-treatment infrastructure.',
        am: 'የደረጃ 1 የህንጻ እና የውሃ ስራዎች ተቋራጭነት ፈቃድ ያለው ሬይኮን ኮንስትራክሽን ዘመናዊ ህንጻዎችን እና የውሃ መሰረተ-ልማቶችን ይገነባል።',
      },
    ],
    coverImage: MEDIA_ASSETS.rayconConstruction,
  },
];

export const CAREER_VACANCIES: CareerVacancy[] = [
  {
    slug: 'senior-electromechanical-water-engineer',
    title: {
      en: 'Senior ElectroMechanical / WWTP Engineer',
      am: 'ከፍተኛ የኤሌክትሮሜካኒካል / WWTP መሐንዲስ',
    },
    companySlug: 'tsemex-electromechanical',
    companyName: { en: 'Tsemex Grade-I ElectroMechanical', am: 'ጸሜክስ ደረጃ 1 ኤሌክትሮሜካኒካል' },
    department: { en: 'Water & MEP Engineering', am: 'ውሃ እና ኤሌክትሮሜካኒካል ምህንድስና' },
    employmentType: { en: 'Full-Time', am: 'ሙሉ ጊዜ' },
    location: { en: 'Addis Ababa / Project Sites', am: 'አዲስ አበባ / የፕሮጀክት ቦታዎች' },
    summary: {
      en: 'Lead design verification, installation supervision, automation, testing, and commissioning of municipal and institutional WWTP packages.',
      am: 'የፍሳሽ ውሃ ማጣሪያ ጣቢያዎች ዲዛይን ማረጋገጫ፣ ተከላ፣ አውቶሜሽን እና ኮሚሽኒንግ ስራዎችን መምራት።',
    },
    responsibilities: [
      { en: 'Supervise electromechanical equipment installation and piping networks.', am: 'የኤሌክትሮሜካኒካል መሳሪያዎች ተከላ እና የቱቦ ዝርጋታን መቆጣጠር።' },
      { en: 'Coordinate testing, commissioning, and operator training schedules.', am: 'ሙከራ፣ ኮሚሽኒንግ እና የኦፕሬተር ስልጠና ማስተባበር።' },
    ],
    qualifications: [
      { en: 'BSc in Electrical, Mechanical, or Hydraulic Engineering.', am: 'በኤሌክትሪካል፣ ሜካኒካል ወይም ሀይድሮሊክ ምህንድስና ዲግሪ።' },
      { en: 'Hands-on experience in water supply or wastewater treatment plants.', am: 'በውሃ አቅርቦት ወይም ፍሳሽ ማጣሪያ ጣቢያዎች የስራ ልምድ።' },
    ],
  },
  {
    slug: 'bc1-site-civil-engineer',
    title: {
      en: 'Civil / Site Engineer (BC-1 & WWC-1)',
      am: 'ሲቪል / ሳይት መሐንዲስ (BC-1 & WWC-1)',
    },
    companySlug: 'raycon-construction',
    companyName: { en: 'Raycon Construction', am: 'ሬይኮን ኮንስትራክሽን' },
    department: { en: 'Construction Operations', am: 'የግንባታ ስራዎች' },
    employmentType: { en: 'Full-Time', am: 'ሙሉ ጊዜ' },
    location: { en: 'Addis Ababa / Regional Sites', am: 'አዲስ አበባ / ክልል ሳይቶች' },
    summary: {
      en: 'Manage structural concrete, apartment/hotel finishing works, and water-reservoir civil infrastructure with strict safety standards.',
      am: 'የህንጻ ግንባታ፣ አፓርታማ/ሆቴል ማጠናቀቂያ እና የውሃ ማጠራቀሚያ ሲቪል ስራዎችን በጥራት መምራት።',
    },
    responsibilities: [
      { en: 'Verify construction drawings, material tests, and daily work progress.', am: 'የግንባታ ንድፎችን፣ የቁሳቁስ ሙከራን እና የእለት ስራን መከታተል።' },
      { en: 'Maintain site HSE compliance and machinery coordination.', am: 'የስራ ቦታ ደህንነት እና የማሽነሪ ቅንጅትን መጠበቅ።' },
    ],
    qualifications: [
      { en: 'BSc in Civil Engineering or Construction Technology Management.', am: 'በሲቪል ምህንድስና ወይም ኮንስትራክሽን ቴክኖሎጂ ዲግሪ።' },
      { en: 'Experience in building or water works contracting.', am: 'በህንጻ ወይም በውሃ ስራዎች ኮንትራክቲንግ ልምድ።' },
    ],
  },
  {
    slug: 'import-export-trade-specialist',
    title: {
      en: 'Import / Export Commercial Officer',
      am: 'የአስመጪ እና ላኪ ንግድ ባለሙያ',
    },
    companySlug: 'tsemex-trading-house',
    companyName: { en: 'Tsemex Trading House', am: 'ጸሜክስ ትሬዲንግ ሀውስ' },
    department: { en: 'International Trade', am: 'ዓለም አቀፍ ንግድ' },
    employmentType: { en: 'Full-Time', am: 'ሙሉ ጊዜ' },
    location: { en: 'Lideta, Addis Ababa', am: 'ልደታ፣ አዲስ አበባ' },
    summary: {
      en: 'Coordinate technical machinery imports for tenders and agro-product export shipments (coffee, oilseeds, pulses) to global buyers.',
      am: 'ለጨረታ የሚመጡ ማሽነሪዎችን እና ወደ ውጭ የሚላኩ የግብርና ምርቶችን (ቡና፣ ሰሊጥ፣ ጥራጥሬ) ማስተባበር።',
    },
    responsibilities: [
      { en: 'Manage international vendor inquiries, L/C documentation, and freight.', am: 'ከዓለም አቀፍ አቅራቢዎች፣ L/C ሰነዶች እና ጭነት ጋር መስራት።' },
      { en: 'Support export shipments to USA, Europe, Turkey, Dubai & Saudi Arabia.', am: 'ወደ አሜሪካ፣ አውሮፓ፣ ቱርክ፣ ዱባይ እና ሳዑዲ አረቢያ የሚላኩ ምርቶችን መደገፍ።' },
    ],
    qualifications: [
      { en: 'Degree in Supply Chain, Economics, Management, or International Business.', am: 'በሎጅስቲክስ፣ ኢኮኖሚክስ፣ ማኔጅመንት ወይም ዓለም አቀፍ ንግድ ዲግሪ።' },
    ],
  },
  {
    slug: 'investment-analyst-rezu',
    title: {
      en: 'Investment Analyst',
      am: 'የኢንቨስትመንት ተንታኝ',
    },
    companySlug: 'rezu-investment-group',
    companyName: { en: 'Rezu Investment Group', am: 'ረዙ ኢንቨስትመንት ግሩፕ' },
    department: { en: 'Investment & Strategy', am: 'ኢንቨስትመንት እና ስትራቴጂ' },
    employmentType: { en: 'Full-Time', am: 'ሙሉ ጊዜ' },
    location: { en: 'Addis Ababa, Ethiopia', am: 'አዲስ አበባ፣ ኢትዮጵያ' },
    summary: {
      en: 'Conduct market research, feasibility modeling, and due diligence for strategic ventures and real-asset investments.',
      am: 'ለስትራቴጂካዊ ኢንቨስትመንቶች የገበያ ጥናት እና የአዋጭነት ትንተና ማካሄድ።',
    },
    responsibilities: [
      { en: 'Prepare financial models and executive investment briefings.', am: 'የፋይናንስ ሞዴሎችን እና የስራ አመራር ማብራሪያዎችን ማዘጋጀት።' },
    ],
    qualifications: [
      { en: 'Degree in Finance, Accounting, Economics, or quantitative discipline.', am: 'በፋይናንስ፣ አካውንቲንግ ወይም ኢኮኖሚክስ ዲግሪ።' },
    ],
  },
];

export function getCompanyBySlug(slug: string): CompanyEntity | undefined {
  return COMPANIES.find((c) => c.slug === slug);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectsByCompany(companySlug: string): ProjectItem[] {
  const company = getCompanyBySlug(companySlug);
  if (!company) return [];
  if (company.childUnitSlugs?.length) {
    return PROJECTS.filter(
      (p) => p.companySlug === companySlug || company.childUnitSlugs!.includes(p.companySlug)
    );
  }
  return PROJECTS.filter((p) => p.companySlug === companySlug);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return NEWS_ARTICLES.find((a) => a.slug === slug);
}

export function getVacancyBySlug(slug: string): CareerVacancy | undefined {
  return CAREER_VACANCIES.find((v) => v.slug === slug);
}
