import React, { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Check, List, Square } from 'lucide-react';
import { AssessmentDefinition } from '../types/assessment';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface AssessmentRunnerProps {
  assessment: AssessmentDefinition;
  answers: Record<string, number>;
  onChangeAnswer: (questionId: string, value: number) => void;
  onComplete: () => void;
  onExit: () => void;
}

export const AssessmentRunner: React.FC<AssessmentRunnerProps> = ({
  assessment,
  answers,
  onChangeAnswer,
  onComplete,
  onExit,
}) => {
  const [viewMode, setViewMode] = useState<'single' | 'list'>('single');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const {
    t,
    language,
    getAssessmentTitle,
    getQuestionText,
    hasTranslatedQuestions,
    getScaleOptionLabel,
  } = useLanguage();
  const firstScaleLabel = assessment.scale[0]?.label ?? '';
  const itemsAreTranslated = hasTranslatedQuestions(assessment.id);

  const questions = assessment.questions;
  const total = questions.length;
  const answeredCount = questions.filter((q) => answers[q.id] !== undefined).length;
  const progressPct = Math.round((answeredCount / total) * 100);
  const allAnswered = answeredCount === total;
  const currentQuestion = questions[currentIndex];

  const firstUnansweredIndex = questions.findIndex((q) => answers[q.id] === undefined);

  const handleSelectOption = useCallback(
    (questionId: string, value: number) => {
      onChangeAnswer(questionId, value);
    },
    [onChangeAnswer]
  );

  // Keyboard shortcuts in focused single-question mode
  useEffect(() => {
    if (viewMode !== 'single') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const num = parseInt(e.key, 10);
      if (!Number.isNaN(num) && num >= 1 && num <= assessment.scale.length) {
        const option = assessment.scale[num - 1];
        if (option && currentQuestion) {
          e.preventDefault();
          handleSelectOption(currentQuestion.id, option.value);
        }
      } else if (e.key === 'ArrowRight' && currentIndex < total - 1) {
        setCurrentIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [viewMode, assessment.scale, currentQuestion, currentIndex, total, handleSelectOption]);

  const handleBackClick = () => {
    if (answeredCount > 0) {
      setShowExitConfirm(true);
    } else {
      onExit();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 md:py-14 animate-settle">
      {/* Top runner navigation & progress */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DAE0DD]">
        <button
          type="button"
          onClick={handleBackClick}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#4B5653] hover:text-[#141B19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t.runner.backToLibrary}
        </button>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <LanguageSelector compact />
          <div className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg shrink-0" role="group" aria-label="Question layout mode">
            <button
              type="button"
              onClick={() => setViewMode('single')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'single'
                  ? 'bg-white text-[#141B19] shadow-xs'
                  : 'text-[#687470] hover:text-[#141B19]'
              }`}
            >
              <Square className="w-3.5 h-3.5" />
              {t.runner.oneByOne}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-white text-[#141B19] shadow-xs'
                  : 'text-[#687470] hover:text-[#141B19]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              {t.runner.fullList}
            </button>
          </div>
        </div>
      </div>

      {/* Inline exit confirmation — avoids browser alerts and respects session privacy */}
      {showExitConfirm && (
        <div className="mt-6 p-5 bg-[#FFFFFF] border border-[#DAE0DD] rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#141B19]">{t.runner.leaveTitle}</p>
            <p className="text-xs text-[#687470]">
              {t.runner.leaveDesc}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowExitConfirm(false)}
              className="px-4 py-2 text-xs font-medium text-[#141B19] border border-[#DAE0DD] rounded-md hover:bg-[#EFF2F0] transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.runner.keepAnswering}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="px-4 py-2 text-xs font-medium text-white bg-[#8F493C] rounded-md hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
            >
              {t.runner.clearExit}
            </button>
          </div>
        </div>
      )}

      {/* Title & quiet metadata */}
      <div className="mt-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#687470]">
          <span className="font-mono tabular-nums">{assessment.code}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{total} {t.library.itemsLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{t.runner.inMemoryNotice}</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-serif font-medium text-[#141B19] tracking-tight">
          {getAssessmentTitle(assessment)}
        </h1>
        <p className="text-sm text-[#4B5653] max-w-2xl leading-relaxed">
          {assessment.scaleInstruction}
        </p>
        {language !== 'en' && !itemsAreTranslated && (
          <p className="text-xs text-[#8A6A3A] bg-[#FBF7F0] border border-[#E8DDC8] rounded-md px-3 py-2 max-w-2xl">
            {t.runner.englishItemsNote}
          </p>
        )}
      </div>

      {/* Slim progress track */}
      <div className="mt-7 space-y-2">
        <div className="flex items-center justify-between text-xs text-[#687470]">
          <span className="font-mono tabular-nums">
            {answeredCount}/{total} {t.runner.answeredOf}
          </span>
          <span className="font-mono tabular-nums">{progressPct}%</span>
        </div>
        <div className="h-1.5 w-full bg-[#E5EAE8] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#184E43] transition-all duration-200 ease-out"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Focused single-question interface */}
      {viewMode === 'single' && currentQuestion && (
        <div className="mt-10 bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl p-6 sm:p-10 md:p-12">
          <div className="flex items-center justify-between text-xs text-[#687470] font-mono tabular-nums mb-6">
            <span>
              {t.runner.questionOf} {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <span className="hidden sm:inline font-sans">{t.runner.keyTip}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-serif font-medium text-[#141B19] leading-snug min-h-[4.25rem]">
            {getQuestionText(assessment.id, currentQuestion.id, currentQuestion.text)}
          </h2>

          {/* Response options */}
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-5 gap-3">
            {assessment.scale.map((option, idx) => {
              const selected = answers[currentQuestion.id] === option.value;
              const translatedLabel = getScaleOptionLabel(firstScaleLabel, idx, option.label);
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelectOption(currentQuestion.id, option.value)}
                  className={`group flex sm:flex-col items-center sm:justify-center gap-3 sm:gap-2 px-4 py-3.5 sm:py-5 rounded-lg border text-left sm:text-center transition-all duration-150 cursor-pointer min-h-[48px] ${
                    selected
                      ? 'bg-[#184E43] border-[#184E43] text-white'
                      : 'bg-[#FAFBFB] border-[#DAE0DD] text-[#141B19] hover:border-[#184E43]/60 hover:bg-[#F2F6F4]'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums shrink-0 ${
                      selected ? 'text-white/80' : 'text-[#687470]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-sm font-medium leading-tight">
                    {translatedLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation bar */}
          <div className="mt-10 pt-6 border-t border-[#EFF2F0] flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#4B5653] hover:text-[#141B19] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.runner.previous}
            </button>

            <div className="flex items-center gap-3">
              {currentIndex < total - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIndex((i) => Math.min(total - 1, i + 1))}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#EFF2F0] text-[#141B19] rounded-md hover:bg-[#E2E8E5] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.runner.nextQuestion}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={!allAnswered}
                  onClick={onComplete}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#184E43] text-white rounded-md hover:bg-[#113A32] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.runner.viewResults}
                  <Check className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Compact question index strip */}
          <div className="mt-6 flex flex-wrap gap-1.5" aria-label="Jump to question">
            {questions.map((q, i) => {
              const isAnswered = answers[q.id] !== undefined;
              const isCurrent = i === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(i)}
                  title={`Question ${i + 1}${isAnswered ? ' (answered)' : ''}`}
                  className={`h-7 min-w-[28px] px-1.5 rounded text-[11px] font-mono tabular-nums transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#184E43] text-white font-medium'
                      : isAnswered
                        ? 'bg-[#DFE8E5] text-[#184E43] hover:bg-[#CFDCD7]'
                        : 'bg-[#F2F4F3] text-[#687470] hover:bg-[#E5EAE8]'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Full scrollable list mode */}
      {viewMode === 'list' && (
        <div className="mt-8 bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl divide-y divide-[#EFF2F0]">
          {questions.map((q, idx) => {
            const val = answers[q.id];
            return (
              <div key={q.id} className="p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs text-[#687470] tabular-nums pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[15px] font-medium text-[#141B19] leading-relaxed">
                    {getQuestionText(assessment.id, q.id, q.text)}
                  </p>
                </div>

                <div className="sm:pl-7 grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {assessment.scale.map((option, idx) => {
                    const selected = val === option.value;
                    const translatedLabel = getScaleOptionLabel(
                      firstScaleLabel,
                      idx,
                      option.shortLabel ?? option.label
                    );
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => onChangeAnswer(q.id, option.value)}
                        className={`px-3 py-2.5 rounded-md border text-xs font-medium transition-colors cursor-pointer min-h-[40px] ${
                          selected
                            ? 'bg-[#184E43] border-[#184E43] text-white'
                            : 'bg-[#FAFBFB] border-[#DAE0DD] text-[#4B5653] hover:border-[#184E43]/50 hover:text-[#141B19]'
                        }`}
                      >
                        {translatedLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom completion bar */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#DAE0DD]">
        <div className="text-sm text-[#4B5653]">
          {allAnswered ? (
            <span className="font-medium text-[#184E43]">
              {t.runner.allAnswered}
            </span>
          ) : (
            <span>
              <span className="tabular-nums">{total - answeredCount}</span> {t.runner.remaining}{' '}
              {firstUnansweredIndex !== -1 && viewMode === 'single' && (
                <button
                  type="button"
                  onClick={() => setCurrentIndex(firstUnansweredIndex)}
                  className="underline text-[#184E43] font-medium hover:text-[#113A32] cursor-pointer"
                >
                  {t.runner.jumpUnanswered}
                </button>
              )}
            </span>
          )}
        </div>
        <button
          type="button"
          disabled={!allAnswered}
          onClick={onComplete}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#184E43] text-white rounded-md hover:bg-[#113A32] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {t.runner.generateReport}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Subtle in-runner educational reminder */}
      <p className="mt-6 text-xs text-[#687470] leading-relaxed">
        Informational & Educational Notice: {assessment.frameworkNote}
      </p>
    </div>
  );
};
