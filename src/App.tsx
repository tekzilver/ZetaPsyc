import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ALL_ASSESSMENTS, TOTAL_QUESTION_COUNT, getAssessmentById } from './data/assessments';
import { ASSESSMENT_CATEGORIES } from './data/categories';
import {
  AssessmentCategoryId,
  AssessmentDefinition,
  ComputedAssessmentResult,
} from './types/assessment';
import { computeAssessmentResult } from './utils/scoring';
import { ZetaPsycLogo } from './components/ZetaPsycLogo';
import { AssessmentRunner } from './components/AssessmentRunner';
import { ResultReportView } from './components/ResultReportView';
import { AssessmentDetailModal } from './components/AssessmentDetailModal';
import { PrivacySecurityModal } from './components/PrivacySecurityModal';
import { AssessmentRecommender } from './components/AssessmentRecommender';
import { LanguageSelector } from './components/LanguageSelector';
import { useLanguage } from './i18n/LanguageContext';

// ES module imports ensure assets resolve cleanly on both AI Studio and GitHub Pages subpaths
import heroStudyImg from './assets/images/hero_psychology_study_1797942318135.jpg';
import careerAtlasImg from './assets/images/editorial_career_atlas_1797942318449.jpg';
import mindBalanceImg from './assets/images/editorial_mind_balance_1797942316541.jpg';
import privacyVaultImg from './assets/images/editorial_privacy_vault_1797942319618.jpg';

type AppView = 'home' | 'runner' | 'result';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
}

const EditorialImage: React.FC<EditorialImageProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#E6ECE9] to-[#F3F5F4] ${className}`}
        aria-label={alt}
      >
        <ZetaPsycLogo size={44} variant="dark" className="opacity-35" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export function App() {
  // STRICT ZERO-RETENTION ARCHITECTURE:
  // All user answers and results exist strictly inside volatile React memory.
  // Zero cookies, zero localStorage, zero sessionStorage, zero network writes.
  const [view, setView] = useState<AppView>('home');
  const [activeCategory, setActiveCategory] = useState<AssessmentCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAssessment, setActiveAssessment] = useState<AssessmentDefinition | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [result, setResult] = useState<ComputedAssessmentResult | null>(null);
  const [detailAssessment, setDetailAssessment] = useState<AssessmentDefinition | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);
  const { t, getAssessmentTitle, getAssessmentSubtitle } = useLanguage();

  const filteredAssessments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_ASSESSMENTS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        getAssessmentTitle(item).toLowerCase().includes(q) ||
        getAssessmentSubtitle(item).toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.dimensions.some((d) => d.label.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery, getAssessmentTitle, getAssessmentSubtitle]);

  const startAssessment = (assessment: AssessmentDefinition) => {
    setActiveAssessment(assessment);
    setAnswers({});
    setResult(null);
    setView('runner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteAssessment = () => {
    if (!activeAssessment) return;
    const computed = computeAssessmentResult(activeAssessment, answers);
    setResult(computed);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearEntireSession = () => {
    setAnswers({});
    setResult(null);
    setActiveAssessment(null);
    setView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    if (view !== 'home') {
      setView('home');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const hasActiveData = Object.keys(answers).length > 0 || result !== null;
  const hollandAssessment = getAssessmentById('holland-riasec') ?? ALL_ASSESSMENTS[0];
  const stressAssessment = getAssessmentById('perceived-stress') ?? ALL_ASSESSMENTS[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: ALL_ASSESSMENTS.length };
    for (const a of ALL_ASSESSMENTS) {
      counts[a.category] = (counts[a.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8F7] text-[#141B19]">
      {/* Strict 3-Zone Top Bar Contract (Hidden when printing) */}
      <header className="no-print sticky top-0 z-40 bg-[#F7F8F7]/92 backdrop-blur-md border-b border-[#DAE0DD]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line Brand wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ZetaPsycLogo size={28} variant="badge" />
            <span className="font-serif text-lg font-semibold tracking-tight text-[#141B19]">
              ZetaPsyc
            </span>
          </button>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4B5653]">
            <button
              type="button"
              onClick={() => scrollToSection('assessments')}
              className="hover:text-[#141B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.assessments}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('featured')}
              className="hover:text-[#141B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.featured}
            </button>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#141B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.privacy}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('disclaimer')}
              className="hover:text-[#141B19] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.disclaimer}
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <button
            type="button"
            onClick={() => startAssessment(hollandAssessment)}
            className="px-4 py-2 text-xs font-medium text-white bg-[#184E43] rounded-md hover:bg-[#113A32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.takeRiasec}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'runner' && activeAssessment && (
          <AssessmentRunner
            assessment={activeAssessment}
            answers={answers}
            onChangeAnswer={(questionId, val) =>
              setAnswers((prev) => ({ ...prev, [questionId]: val }))
            }
            onComplete={handleCompleteAssessment}
            onExit={clearEntireSession}
          />
        )}

        {view === 'result' && result && (
          <ResultReportView
            result={result}
            onRetake={() => activeAssessment && startAssessment(activeAssessment)}
            onBackToLibrary={() => {
              setView('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onClearSession={clearEntireSession}
          />
        )}

        {view === 'home' && (
          <>
            {/* Editorial Hero Section — Balanced 2-Column Split */}
            <section className="max-w-6xl mx-auto px-6 pt-12 pb-10 md:pt-16 md:pb-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
                <div className="lg:col-span-6 flex flex-col justify-center">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="text-xs text-[#687470]">
                      {t.hero.kicker}
                    </div>
                    <LanguageSelector />
                  </div>

                  <h1 className="text-4xl sm:text-5xl font-serif font-medium text-[#141B19] tracking-tight leading-[1.1] max-w-xl">
                    {t.hero.headline}
                  </h1>

                  <p className="mt-5 text-base text-[#4B5653] leading-relaxed max-w-lg">
                    {t.hero.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <button
                      type="button"
                      onClick={() => startAssessment(hollandAssessment)}
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#184E43] rounded-md hover:bg-[#113A32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.hero.startRiasec}
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setShowGuide(true);
                        scrollToSection('assessments');
                      }}
                      className="text-sm font-medium text-[#141B19] underline underline-offset-4 decoration-[#9AA8A3] hover:decoration-[#184E43] hover:text-[#184E43] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.hero.helpChoose}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div className="h-full overflow-hidden rounded-xl border border-[#DAE0DD] bg-[#EAECEB]">
                    <EditorialImage
                      src={heroStudyImg}
                      alt="Minimalist silver geometric forms, optical prism, stone spheres, and deep forest-green journal resting on pale limestone"
                      className="w-full h-full min-h-[280px] max-h-[460px] object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* 4-Column Summary Strip directly below hero split */}
              <div className="mt-12 pt-8 border-t border-[#DAE0DD] grid grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <div className="font-serif text-3xl font-medium text-[#141B19] tabular-nums">
                    {ALL_ASSESSMENTS.length}
                  </div>
                  <div className="mt-1 text-xs text-[#687470]">
                    {t.hero.statAssessments}
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-medium text-[#141B19] tabular-nums">
                    6
                  </div>
                  <div className="mt-1 text-xs text-[#687470]">
                    {t.hero.statCategories}
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-medium text-[#141B19] tabular-nums">
                    {TOTAL_QUESTION_COUNT}
                  </div>
                  <div className="mt-1 text-xs text-[#687470]">
                    {t.hero.statItems}
                  </div>
                </div>
                <div>
                  <div className="font-serif text-3xl font-medium text-[#184E43] tabular-nums">
                    {t.hero.zeroBytes}
                  </div>
                  <div className="mt-1 text-xs text-[#687470]">
                    {t.hero.statStored}
                  </div>
                </div>
              </div>
            </section>

            {/* Full Interactive Assessment Library */}
            <section
              id="assessments"
              className="max-w-6xl mx-auto px-6 py-16 md:py-20 border-t border-[#DAE0DD]"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div className="max-w-xl">
                  <h2 className="text-3xl font-serif font-medium text-[#141B19] tracking-tight">
                    {t.library.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-[#4B5653] leading-relaxed">
                    {t.library.subtitle}
                  </p>
                </div>

                {/* Guide trigger + inline filter search */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowGuide((prev) => !prev)}
                    className={`px-4 py-2.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      showGuide
                        ? 'bg-[#EBF1EF] border-[#184E43] text-[#184E43]'
                        : 'bg-[#FFFFFF] border-[#DAE0DD] text-[#141B19] hover:border-[#184E43]/60'
                    }`}
                  >
                    {showGuide ? t.library.hideGuide : t.library.helpChoose}
                  </button>

                  <div className="relative flex-1 sm:flex-none sm:w-64">
                    <Search className="w-4 h-4 text-[#687470] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.library.searchPlaceholder}
                      aria-label={t.library.searchPlaceholder}
                      className="w-full pl-9 pr-9 py-2.5 text-sm bg-[#FFFFFF] border border-[#DAE0DD] rounded-md text-[#141B19] placeholder:text-[#8A9692] focus:border-[#184E43] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#687470] hover:text-[#141B19] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {showGuide && (
                <AssessmentRecommender
                  onStartAssessment={startAssessment}
                  onClose={() => setShowGuide(false)}
                />
              )}

              {/* Interactive Category Filter Segmented Bar */}
              <div
                className="flex flex-wrap items-center gap-1.5 pb-6 mb-8 border-b border-[#DAE0DD]"
                role="tablist"
                aria-label="Filter assessments by category"
              >
                {ASSESSMENT_CATEGORIES.map((cat) => {
                  const active = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#184E43] text-white'
                          : 'bg-[#EFF2F0] text-[#4B5653] hover:text-[#141B19] hover:bg-[#E3E8E6]'
                      }`}
                    >
                      {t.categories[cat.id]}
                      <span
                        className={`ml-1.5 font-mono text-[11px] tabular-nums ${
                          active ? 'text-white/75' : 'text-[#687470]'
                        }`}
                      >
                        {categoryCounts[cat.id] ?? 0}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Assessment Catalog Grid */}
              {filteredAssessments.length === 0 ? (
                <div className="py-16 text-center bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl">
                  <p className="text-base font-serif text-[#141B19]">
                    {t.library.noMatches}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveCategory('all');
                    }}
                    className="mt-4 px-4 py-2 text-xs font-medium text-[#184E43] border border-[#DAE0DD] rounded-md hover:bg-[#EFF2F0] cursor-pointer"
                  >
                    {t.library.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredAssessments.map((assessment) => {
                    return (
                      <article
                        key={assessment.id}
                        className="group flex flex-col justify-between bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl p-6 transition-colors hover:border-[#184E43]/50"
                      >
                        <div>
                          {/* Quiet unboxed metadata line (Zero-Pill Discipline) */}
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#687470] mb-3">
                            <span className="font-mono tabular-nums">{assessment.code}</span>
                            <span aria-hidden="true">·</span>
                            <span>{t.categories[assessment.category]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{assessment.questions.length} {t.library.itemsLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">~{assessment.estimatedMinutes} {t.library.minLabel}</span>
                          </div>

                          <h3 className="text-lg font-serif font-medium text-[#141B19] leading-snug">
                            {getAssessmentTitle(assessment)}
                          </h3>

                          <p className="mt-2.5 text-sm text-[#4B5653] leading-relaxed">
                            {getAssessmentSubtitle(assessment)}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#EFF2F0] flex items-center justify-between gap-4">
                          <button
                            type="button"
                            onClick={() => startAssessment(assessment)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#184E43] hover:text-[#113A32] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {t.library.beginTest}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => setDetailAssessment(assessment)}
                            className="text-xs font-medium text-[#687470] hover:text-[#141B19] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {t.library.methodology}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Editorial Spotlight Trio using Generated Photography */}
            <section
              id="featured"
              className="max-w-6xl mx-auto px-6 py-16 md:py-20 border-t border-[#DAE0DD]"
            >
              <div className="max-w-xl mb-10">
                <h2 className="text-3xl font-serif font-medium text-[#141B19] tracking-tight">
                  {t.featured.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#4B5653] leading-relaxed">
                  {t.featured.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#DAE0DD] bg-[#EAECEB]">
                    <EditorialImage
                      src={careerAtlasImg}
                      alt="Six minimalist tactile tools arranged in a balanced hexagonal constellation symbolizing Holland RIASEC themes"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-[#687470]">
                    {t.featured.riasecTag}
                  </div>
                  <h3 className="mt-1.5 text-xl font-serif font-medium text-[#141B19]">
                    {t.featured.riasecTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5653] leading-relaxed flex-1">
                    {t.featured.riasecDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => startAssessment(hollandAssessment)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#184E43] hover:text-[#113A32] cursor-pointer self-start"
                  >
                    {t.featured.riasecCta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#DAE0DD] bg-[#EAECEB]">
                    <EditorialImage
                      src={mindBalanceImg}
                      alt="Calm concentric ripples in a deep pine-slate stoneware water vessel"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-[#687470]">
                    {t.featured.stressTag}
                  </div>
                  <h3 className="mt-1.5 text-xl font-serif font-medium text-[#141B19]">
                    {t.featured.stressTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5653] leading-relaxed flex-1">
                    {t.featured.stressDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => startAssessment(stressAssessment)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#184E43] hover:text-[#113A32] cursor-pointer self-start"
                  >
                    {t.featured.stressCta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl border border-[#DAE0DD] bg-[#EAECEB]">
                    <EditorialImage
                      src={privacyVaultImg}
                      alt="Three translucent frosted glass panes representing transparency and zero retention"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 text-xs text-[#687470]">
                    {t.featured.privacyTag}
                  </div>
                  <h3 className="mt-1.5 text-xl font-serif font-medium text-[#141B19]">
                    {t.featured.privacyTitle}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5653] leading-relaxed flex-1">
                    {t.featured.privacyDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#184E43] hover:text-[#113A32] cursor-pointer self-start"
                  >
                    {t.featured.privacyCta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* Clear Educational & Informational Disclaimer Section */}
            <section
              id="disclaimer"
              className="max-w-6xl mx-auto px-6 py-14 border-t border-[#DAE0DD]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4">
                  <h2 className="text-2xl font-serif font-medium text-[#141B19]">
                    {t.disclaimerSection.title}
                  </h2>
                </div>
                <div className="lg:col-span-8 space-y-4 text-sm text-[#4B5653] leading-relaxed max-w-2xl">
                  <p>{t.disclaimerSection.p1}</p>
                  <p>{t.disclaimerSection.p2}</p>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Editorial Footer (Hidden when printing) */}
      <footer className="no-print border-t border-[#DAE0DD] bg-[#F2F4F3]">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <ZetaPsycLogo size={30} variant="badge" />
            <div>
              <div className="font-serif text-base font-semibold text-[#141B19] leading-none">
                ZetaPsyc
              </div>
              <div className="mt-1 text-xs text-[#687470]">
                Powered by Tekzilver
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#4B5653]">
            <LanguageSelector compact />
            <button
              type="button"
              onClick={() => scrollToSection('assessments')}
              className="hover:text-[#141B19] cursor-pointer"
            >
              {t.nav.assessments}
            </button>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-[#141B19] cursor-pointer"
            >
              {t.nav.privacy}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('disclaimer')}
              className="hover:text-[#141B19] cursor-pointer"
            >
              {t.nav.disclaimer}
            </button>
            <span className="text-[#687470]">
              {t.footer.feedbackLabel}{' '}
              <a
                href="mailto:zetaserv.online@gmail.com"
                className="text-[#184E43] hover:underline underline-offset-2 font-medium"
              >
                zetaserv.online@gmail.com
              </a>
            </span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AssessmentDetailModal
        assessment={detailAssessment}
        onClose={() => setDetailAssessment(null)}
        onStart={startAssessment}
      />

      <PrivacySecurityModal
        isOpen={privacyOpen}
        onClose={() => setPrivacyOpen(false)}
        onClearAll={clearEntireSession}
        hasActiveData={hasActiveData}
      />
    </div>
  );
}

export default App;
