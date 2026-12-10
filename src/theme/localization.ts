export type SupportedLanguage = 'en' | 'am' | 'om';
export type AccentColorKey = 'cyan' | 'gold' | 'purple' | 'green';
export type FontSizeScaleKey = 'small' | 'medium' | 'large';

export interface Translations {
  // Navigation
  home: string;
  library: string;
  practice: string;
  cards: string;
  aiTutor: string;
  settings: string;
  curriculum: string;
  pastPapers: string;

  // Header & Slogans
  appSlogan: string;
  streakDays: string;
  seniorBadge: string;
  
  // Dashboard
  examReadiness: string;
  blueprintTag: string;
  daysRemaining: string;
  passingThreshold: string;
  distinctionThreshold: string;
  startDiagnosticQuiz: string;
  deepStudy: string;
  weakTopicsTitle: string;
  drillAll: string;
  officialSimulations: string;
  startSimulation: string;
  courseNotesTitle: string;
  groundedBadge: string;

  // Library
  departmentLibraryTitle: string;
  departmentLibrarySub: string;
  searchPlaceholder: string;
  allMaterials: string;
  openAndRead: string;
  askAiAboutDoc: string;
  practiceThisDoc: string;
  pages: string;

  // Settings
  customizationTitle: string;
  customizationSub: string;
  brandAccentTitle: string;
  fontSizeTitle: string;
  languageTitle: string;
  highContrastTitle: string;
  highContrastSub: string;
  offlineSyncTitle: string;
  offlineSyncSub: string;

  // Onboarding
  step1Title: string;
  step1Subtitle: string;
  selectUniversity: string;
  selectCollege: string;
  selectDepartment: string;
  selectProgram: string;
  continueBtn: string;
  skipBtn: string;
  aiTutorStep2Title: string;
  aiTutorStep2Sub: string;
  askAnything: string;
  getExplanations: string;
  studySmart: string;
  prepareBetter: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, Translations> = {
  en: {
    home: 'Home',
    library: 'Library',
    practice: 'Practice',
    cards: 'Cards',
    aiTutor: 'AI Tutor',
    settings: 'Settings',
    curriculum: 'Curriculum',
    pastPapers: 'Past Papers',

    appSlogan: 'OWN YOUR EXIT EXAM!',
    streakDays: '14d Streak',
    seniorBadge: 'Senior Class',

    examReadiness: 'Exam Readiness',
    blueprintTag: '2026 EXIT EXAM BLUEPRINT',
    daysRemaining: 'days left',
    passingThreshold: 'Passing Threshold: 50%',
    distinctionThreshold: 'Distinction: 75%+',
    startDiagnosticQuiz: 'Start AI Diagnostic Quiz',
    deepStudy: 'Deep Study',
    weakTopicsTitle: 'High-Yield Weak Topics',
    drillAll: 'Drill All',
    officialSimulations: 'Official Timed Simulations',
    startSimulation: 'Start Simulation',
    courseNotesTitle: 'Uploaded Course Notes & PDFs',
    groundedBadge: 'Grounded RAG',

    departmentLibraryTitle: 'Department PDF Library',
    departmentLibrarySub: 'Official lecture notes, blueprints & curriculum PDFs',
    searchPlaceholder: 'Search notes, courses, or topics (e.g. Subnetting, BCNF)...',
    allMaterials: 'All Materials',
    openAndRead: 'Open & Read',
    askAiAboutDoc: 'Ask AI',
    practiceThisDoc: 'Practice',
    pages: 'Pages',

    customizationTitle: 'App Customization & Preferences',
    customizationSub: 'Adjust display colors, reading font size, and languages',
    brandAccentTitle: 'Brand Glow & Accent Color',
    fontSizeTitle: 'Reading Font Size (PDF & AI Chat)',
    languageTitle: 'Language / ቋንቋ / Afaan',
    highContrastTitle: 'High-Contrast Text Mode',
    highContrastSub: 'Improves sunlight legibility on mobile screens',
    offlineSyncTitle: 'Offline Question Bank Sync',
    offlineSyncSub: 'Store question bank locally for zero-data practice',

    step1Title: "Let's personalize your learning",
    step1Subtitle: "Choose your academic path across Ethiopia's 45+ universities to get verified exit exam materials.",
    selectUniversity: 'Select your university',
    selectCollege: 'Select college or faculty',
    selectDepartment: 'Select your department',
    selectProgram: 'Select your program',
    continueBtn: 'Continue',
    skipBtn: "I'll do this later",
    aiTutorStep2Title: 'AI Tutor',
    aiTutorStep2Sub: 'Get instant help from your personal AI tutor!',
    askAnything: 'Ask Anything',
    getExplanations: 'Get Explanations',
    studySmart: 'Study Smart',
    prepareBetter: 'Prepare Better',
  },

  am: {
    home: 'ዋና ገፅ',
    library: 'ቤተ-መጽሐፍት',
    practice: 'ልምምድ',
    cards: 'ካርዶች',
    aiTutor: 'ኤአይ አስጠኚ',
    settings: 'ማስተካከያ',
    curriculum: 'ሥርዓተ-ትምህርት',
    pastPapers: 'ያለፉ ፈተናዎች',

    appSlogan: 'የመውጫ ፈተናህን በብቃት እለፍ!',
    streakDays: '14 ቀን ተከታታይ',
    seniorBadge: 'ተመራቂ ተማሪ',

    examReadiness: 'የፈተና ዝግጁነት ደረጃ',
    blueprintTag: 'የ2018/2026 የመውጫ ፈተና ብሉፕሪንት',
    daysRemaining: 'ቀናት ቀርተዋል',
    passingThreshold: 'የማለፊያ ነጥብ፡ 50%',
    distinctionThreshold: 'ከፍተኛ ውጤት፡ 75%+',
    startDiagnosticQuiz: 'የኤአይ መለያ ፈተና ጀምር',
    deepStudy: 'ጥልቅ ጥናት',
    weakTopicsTitle: 'ትኩረት የሚሹ ደካማ ርዕሶች',
    drillAll: 'ሁሉንም ተለማመድ',
    officialSimulations: 'ኦፊሴላዊ የሰዓት ፈተናዎች',
    startSimulation: 'ፈተናውን ጀምር',
    courseNotesTitle: 'የኮርስ ማስታወሻዎች እና ፒዲኤፎች',
    groundedBadge: 'የተረጋገጠ መረጃ',

    departmentLibraryTitle: 'የዲፓርትመንት ፒዲኤፍ ቤተ-መጽሐፍት',
    departmentLibrarySub: 'ኦፊሴላዊ የትምህርት ማስታወሻዎች እና ብሉፕሪንቶች',
    searchPlaceholder: 'ማስታወሻዎችን ወይም ርዕሶችን ይፈልጉ...',
    allMaterials: 'ሁሉም መጻሕፍት',
    openAndRead: 'ክፈትና አንብብ',
    askAiAboutDoc: 'ኤአይን ጠይቅ',
    practiceThisDoc: 'ተለማመድ',
    pages: 'ገጾች',

    customizationTitle: 'የመተግበሪያ ማስተካከያ እና ምርጫዎች',
    customizationSub: 'የቀለም ገፅታ፣ የፊደል መጠን እና ቋንቋዎችን ያስተካክሉ',
    brandAccentTitle: 'የመተግበሪያው ድምቀት ቀለም',
    fontSizeTitle: 'የንባብ ፊደል መጠን',
    languageTitle: 'ቋንቋ ይምረጡ',
    highContrastTitle: 'ከፍተኛ ንፅፅር ሁነታ',
    highContrastSub: 'በፀሐይ ብርሃን በቀላሉ ለማንበብ ይረዳል',
    offlineSyncTitle: 'ከኢንተርኔት ውጪ የፈተና ጥያቄዎችን አስቀምጥ',
    offlineSyncSub: 'ያለ ኢንተርኔት በማንኛውም ጊዜ ለመለማመድ',

    step1Title: 'ትምህርትዎን ግላዊ ያድርጉ',
    step1Subtitle: 'ከተረጋገጡ የኢትዮጵያ 45+ ዩኒቨርሲቲዎች መካከል የትምህርት ዘርፍዎን ይምረጡ።',
    selectUniversity: 'ዩኒቨርሲቲዎን ይምረጡ',
    selectCollege: 'ኮሌጅዎን ይምረጡ',
    selectDepartment: 'ዲፓርትመንትዎን ይምረጡ',
    selectProgram: 'የትምህርት ፕሮግራምዎን ይምረጡ',
    continueBtn: 'ቀጥል',
    skipBtn: 'በኋላ አደርገዋለሁ',
    aiTutorStep2Title: 'ኤአይ አስጠኚ',
    aiTutorStep2Sub: 'ከግል ኤአይ አስጠኚዎ ፈጣን እርዳታ ያግኙ!',
    askAnything: 'ማንኛውንም ይጠይቁ',
    getExplanations: 'ቀላል ማብራሪያ ያግኙ',
    studySmart: 'ብልህ ጥናት',
    prepareBetter: 'በተሻለ ይዘጋጁ',
  },

  om: {
    home: 'Dura',
    library: 'Kuusaa Kitaabaa',
    practice: 'Shaakala',
    cards: 'Kaardiiwwan',
    aiTutor: 'Barsiisaa AI',
    settings: 'Qindaa’ina',
    curriculum: 'Sirna Barnootaa',
    pastPapers: 'Qormaata Darbe',

    appSlogan: 'QORMAATA BA’IINSAA MO’ADHU!',
    streakDays: 'Guyyaa 14 Walitti',
    seniorBadge: 'Barataa Eebbifamaa',

    examReadiness: 'Qophii Qormaataa',
    blueprintTag: 'BLUEPRINT QORMAATA BA’IINSAA 2026',
    daysRemaining: 'guyyoota hafan',
    passingThreshold: 'Qabxii Darbiinsaa: 50%',
    distinctionThreshold: 'Qabxii Olaanaa: 75%+',
    startDiagnosticQuiz: 'Qormaata Madaallii AI Jalqabi',
    deepStudy: 'Qo’annoo Gad-fagoo',
    weakTopicsTitle: 'Mata Dureewwan Xiyyeeffannoo Barbaadan',
    drillAll: 'Hunda Shaakali',
    officialSimulations: 'Qormaata Yeroo Qabame',
    startSimulation: 'Qormaata Eegali',
    courseNotesTitle: 'Waraqaalee fi PDF Barnootaa',
    groundedBadge: 'Qulqulluu Ragaa Qabu',

    departmentLibraryTitle: 'Kuusaa PDF Muummee',
    departmentLibrarySub: 'Waraqaalee barnootaa fi silabasiif qophaa’e',
    searchPlaceholder: 'Mata dureewwan ykn koorsii barbaadi...',
    allMaterials: 'Sanadoota Hunda',
    openAndRead: 'Baniitii Dubbisi',
    askAiAboutDoc: 'AI Gaafadhu',
    practiceThisDoc: 'Shaakali',
    pages: 'Fuulawwan',

    customizationTitle: 'Qindaa’ina fi Filannoo Appilikeeshinii',
    customizationSub: 'Halluu, guddina qubee fi afaan jijjiiri',
    brandAccentTitle: 'Halluu Ifaa Appilikeeshinii',
    fontSizeTitle: 'Guddina Qubee Dubbisaa',
    languageTitle: 'Afaan Filadhu',
    highContrastTitle: 'Haala Ifa Olaanaa',
    highContrastSub: 'Ifa aduu keessatti dubbisuuf gargaara',
    offlineSyncTitle: 'Offline Gaaffilee Olkaa’i',
    offlineSyncSub: 'Interneetii malee yeroo hunda shaakaluuf',

    step1Title: 'Barumsa kee qopheessi',
    step1Subtitle: 'Yuunivarsitiiwwan Itoophiyaa 45+ keessaa muummee barnootaa kee filadhu.',
    selectUniversity: 'Yuunivarsiitii kee filadhu',
    selectCollege: 'Koolleejjii kee filadhu',
    selectDepartment: 'Muummee kee filadhu',
    selectProgram: 'Sagantaa barnootaa filadhu',
    continueBtn: 'Itti Fufi',
    skipBtn: 'Boodarra nan godha',
    aiTutorStep2Title: 'Barsiisaa AI',
    aiTutorStep2Sub: 'Gargaarsa saffisaa barsiisaa AI kee irraa argadhu!',
    askAnything: 'Waan hunda gaafadhu',
    getExplanations: 'Ibsa salphaa argadhu',
    studySmart: 'Haala gaariin qo’adhu',
    prepareBetter: 'Qophii kee fooyyessi',
  },
};

export const ACCENT_PALETTES = {
  cyan: {
    primary: '#00D2FF',
    gradient: ['#00D2FF', '#0072FF'] as const,
    glow: 'rgba(0, 210, 255, 0.4)',
    badgeBg: 'rgba(0, 210, 255, 0.15)',
    textColor: '#070B19',
  },
  gold: {
    primary: '#FFD700',
    gradient: ['#FFE259', '#FFA751'] as const,
    glow: 'rgba(255, 215, 0, 0.4)',
    badgeBg: 'rgba(255, 215, 0, 0.18)',
    textColor: '#281A00',
  },
  purple: {
    primary: '#D946EF',
    gradient: ['#D946EF', '#8A2BE2'] as const,
    glow: 'rgba(217, 70, 239, 0.4)',
    badgeBg: 'rgba(217, 70, 239, 0.18)',
    textColor: '#FFFFFF',
  },
  green: {
    primary: '#10B981',
    gradient: ['#34D399', '#059669'] as const,
    glow: 'rgba(16, 185, 129, 0.4)',
    badgeBg: 'rgba(16, 185, 129, 0.18)',
    textColor: '#070B19',
  },
};
