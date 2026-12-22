import React from 'react';
import { ArrowRight, X } from 'lucide-react';
import { AssessmentDefinition } from '../types/assessment';
import { ASSESSMENT_CATEGORIES } from '../data/categories';
import { useLanguage } from '../i18n/LanguageContext';

interface AssessmentDetailModalProps {
  assessment: AssessmentDefinition | null;
  onClose: () => void;
  onStart: (assessment: AssessmentDefinition) => void;
}

export const AssessmentDetailModal: React.FC<AssessmentDetailModalProps> = ({
  assessment,
  onClose,
  onStart,
}) => {
  const { t, getAssessmentTitle } = useLanguage();
  if (!assessment) return null;

  const categoryLabel = t.categories[assessment.category] ??
    ASSESSMENT_CATEGORIES.find((c) => c.id === assessment.category)?.label ??
    assessment.category;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141B19]/45 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assessment-detail-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl p-6 sm:p-9 shadow-lg animate-settle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DAE0DD]">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#687470]">
              <span className="font-mono tabular-nums">{assessment.code}</span>
              <span aria-hidden="true">·</span>
              <span>{categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{assessment.questions.length} {t.library.itemsLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">~{assessment.estimatedMinutes} {t.library.minLabel}</span>
            </div>
            <h2
              id="assessment-detail-title"
              className="text-2xl font-serif font-medium text-[#141B19]"
            >
              {getAssessmentTitle(assessment)}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close assessment details"
            className="p-2 text-[#687470] hover:text-[#141B19] rounded-md hover:bg-[#EFF2F0] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-6 space-y-6 text-sm text-[#4B5653] leading-relaxed">
          <p className="text-[#141B19] text-[15px]">{assessment.description}</p>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#687470] mb-3">
              {t.detailModal.dimensionsEvaluated}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {assessment.dimensions.map((dim) => (
                <div key={dim.key} className="pb-2.5 border-b border-[#EFF2F0]">
                  <div className="text-sm font-semibold text-[#141B19]">
                    <span className="font-mono text-xs text-[#687470] mr-2">
                      {dim.code}
                    </span>
                    {dim.label}
                  </div>
                  <p className="mt-1 text-xs text-[#687470] leading-relaxed">
                    {dim.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2 text-xs text-[#687470]">
            <p>
              <strong className="text-[#141B19]">{t.detailModal.methodologyNote}</strong>{' '}
              {assessment.frameworkNote}
            </p>
            <p>{assessment.citation}</p>
          </div>
        </div>

        <div className="pt-5 border-t border-[#DAE0DD] flex items-center justify-between gap-4">
          <span className="text-xs text-[#687470]">
            {t.detailModal.privateNote}
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onStart(assessment);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#184E43] text-white rounded-md hover:bg-[#113A32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.detailModal.beginAssessment}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
