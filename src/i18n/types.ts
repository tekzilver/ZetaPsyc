export type LanguageCode = 'en' | 'es' | 'fr' | 'de' | 'pt' | 'hi' | 'ar';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
];

export interface UITranslations {
  nav: {
    assessments: string;
    featured: string;
    privacy: string;
    disclaimer: string;
    takeRiasec: string;
  };
  languageLabel: string;
  hero: {
    kicker: string;
    headline: string;
    description: string;
    startRiasec: string;
    helpChoose: string;
    statAssessments: string;
    statCategories: string;
    statItems: string;
    statStored: string;
    zeroBytes: string;
  };
  library: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    helpChoose: string;
    hideGuide: string;
    beginTest: string;
    methodology: string;
    itemsLabel: string;
    minLabel: string;
    noMatches: string;
    resetFilters: string;
  };
  categories: {
    all: string;
    career: string;
    personality: string;
    wellbeing: string;
    emotional: string;
    cognitive: string;
    relationships: string;
  };
  recommender: {
    title: string;
    subtitle: string;
    select: string;
    selected: string;
    timeLabel: string;
    anyLength: string;
    quick: string;
    deep: string;
    clearChoices: string;
    recommendedHeading: string;
    beginThis: string;
    goals: Record<string, { label: string; hint: string }>;
  };
  featured: {
    title: string;
    subtitle: string;
    riasecTag: string;
    riasecTitle: string;
    riasecDesc: string;
    riasecCta: string;
    stressTag: string;
    stressTitle: string;
    stressDesc: string;
    stressCta: string;
    privacyTag: string;
    privacyTitle: string;
    privacyDesc: string;
    privacyCta: string;
  };
  disclaimerSection: {
    title: string;
    p1: string;
    p2: string;
  };
  footer: {
    feedbackLabel: string;
  };
  runner: {
    backToLibrary: string;
    oneByOne: string;
    fullList: string;
    inMemoryNotice: string;
    answeredOf: string;
    questionOf: string;
    keyTip: string;
    previous: string;
    nextQuestion: string;
    viewResults: string;
    generateReport: string;
    allAnswered: string;
    remaining: string;
    jumpUnanswered: string;
    leaveTitle: string;
    leaveDesc: string;
    keepAnswering: string;
    clearExit: string;
    englishItemsNote: string;
  };
  report: {
    allAssessments: string;
    retake: string;
    clearExit: string;
    printPdf: string;
    optionalNameLabel: string;
    optionalNamePlaceholder: string;
    reportRef: string;
    generated: string;
    preparedFor: string;
    selfAssessmentReport: string;
    responsesLocal: string;
    primaryResult: string;
    scoreBreakdown: string;
    dimension: string;
    raw: string;
    score: string;
    relativeBand: string;
    keyObservations: string;
    nextSteps: string;
    suggestedPathways: string;
    pathwaysNote: string;
    dimensionInterpretations: string;
    onetTitlePrefix: string;
    onetTitleSuffix: string;
    onetDesc: string;
    onetOpenBtn: string;
    onetBroader: string;
    onetAllTools: string;
    supportiveNoteLabel: string;
    supportiveNote: string;
    disclaimerLabel: string;
    disclaimerText: string;
    zeroDataFooter: string;
  };
  scales: {
    agree: string[];
    interest: string[];
    frequency: string[];
    trueMe: string[];
  };
  privacyModal: {
    title: string;
    intro: string;
    wipeBtn: string;
    doneBtn: string;
  };
  detailModal: {
    dimensionsEvaluated: string;
    methodologyNote: string;
    privateNote: string;
    beginAssessment: string;
  };
}
