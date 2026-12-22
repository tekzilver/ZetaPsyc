import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import { AssessmentDefinition } from '../types/assessment';
import { getAssessmentById } from '../data/assessments';
import { useLanguage } from '../i18n/LanguageContext';

interface GoalOption {
  id: string;
  label: string;
  hint: string;
  recommendations: {
    assessmentId: string;
    reason: string;
    weight: number;
  }[];
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'career',
    label: 'Explore a career or major',
    hint: 'Find work environments, roles, and long-term motivators that suit you.',
    recommendations: [
      {
        assessmentId: 'holland-riasec',
        reason: 'Maps your signature three-letter Holland Code and links directly to matching O*NET careers.',
        weight: 3,
      },
      {
        assessmentId: 'career-anchors',
        reason: 'Clarifies non-negotiable motivators like autonomy, mastery, stability, or balance.',
        weight: 2,
      },
    ],
  },
  {
    id: 'personality',
    label: 'Understand my personality',
    hint: 'See core behavioral traits and natural thinking or decision preferences.',
    recommendations: [
      {
        assessmentId: 'big-five-ocean',
        reason: 'Measures the five core empirically researched trait dimensions on continuous spectrums.',
        weight: 3,
      },
      {
        assessmentId: 'jungian-preferences',
        reason: 'Charts your four-axis preference pattern across energy, perception, judgment, and structure.',
        weight: 2,
      },
    ],
  },
  {
    id: 'stress',
    label: 'Check stress or burnout',
    hint: 'Reflect on current overload, recovery capacity, and workplace fatigue.',
    recommendations: [
      {
        assessmentId: 'perceived-stress',
        reason: 'A quick 2-minute check separating recent external overload from coping confidence.',
        weight: 3,
      },
      {
        assessmentId: 'workplace-burnout',
        reason: 'Pinpoints whether strain feels like exhaustion, detachment, or fading efficacy.',
        weight: 2,
      },
    ],
  },
  {
    id: 'relationships',
    label: 'Navigate relationships better',
    hint: 'Explore closeness patterns and how you handle disagreements.',
    recommendations: [
      {
        assessmentId: 'adult-attachment',
        reason: 'Plots your tendencies across attachment anxiety and avoidance in close bonds.',
        weight: 3,
      },
      {
        assessmentId: 'conflict-resolution',
        reason: 'Reveals your balance across collaborating, competing, compromising, avoiding, and accommodating.',
        weight: 2,
      },
    ],
  },
  {
    id: 'emotional',
    label: 'Grow emotional awareness & clarity',
    hint: 'Strengthen composure, empathy, and alignment with core life values.',
    recommendations: [
      {
        assessmentId: 'emotional-intelligence',
        reason: 'Evaluates self-awareness, self-regulation, empathy, and social fluency.',
        weight: 3,
      },
      {
        assessmentId: 'personal-values-compass',
        reason: 'Identifies the foundational principles guiding your toughest personal choices.',
        weight: 2,
      },
    ],
  },
  {
    id: 'focus',
    label: 'Improve focus & learning habits',
    hint: 'Spot attention friction and beliefs about growth through practice.',
    recommendations: [
      {
        assessmentId: 'executive-function',
        reason: 'Checks everyday habits across sustained focus, task initiation, memory, and pacing.',
        weight: 3,
      },
      {
        assessmentId: 'growth-mindset',
        reason: 'Examines how you respond to stretch challenges, critique, and slow progress.',
        weight: 2,
      },
    ],
  },
];

type TimePreference = 'any' | 'quick' | 'deep';

interface AssessmentRecommenderProps {
  onStartAssessment: (assessment: AssessmentDefinition) => void;
  onClose?: () => void;
}

export const AssessmentRecommender: React.FC<AssessmentRecommenderProps> = ({
  onStartAssessment,
  onClose,
}) => {
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [timePref, setTimePref] = useState<TimePreference>('any');
  const { t, getAssessmentTitle } = useLanguage();

  const toggleGoal = (goalId: string) => {
    setSelectedGoals((prev) =>
      prev.includes(goalId) ? prev.filter((id) => id !== goalId) : [...prev, goalId]
    );
  };

  const suggestedAssessments = useMemo(() => {
    if (selectedGoals.length === 0) return [];

    const scoreMap = new Map<
      string,
      { assessment: AssessmentDefinition; score: number; reasons: string[] }
    >();

    for (const goalId of selectedGoals) {
      const goal = GOAL_OPTIONS.find((g) => g.id === goalId);
      if (!goal) continue;
      for (const rec of goal.recommendations) {
        const assessment = getAssessmentById(rec.assessmentId);
        if (!assessment) continue;
        let bonus = rec.weight;
        if (timePref === 'quick' && assessment.estimatedMinutes <= 3) bonus += 1.5;
        if (timePref === 'deep' && assessment.estimatedMinutes >= 4) bonus += 1.5;
        const existing = scoreMap.get(assessment.id);
        if (existing) {
          existing.score += bonus;
          if (!existing.reasons.includes(rec.reason)) {
            existing.reasons.push(rec.reason);
          }
        } else {
          scoreMap.set(assessment.id, {
            assessment,
            score: bonus,
            reasons: [rec.reason],
          });
        }
      }
    }

    return Array.from(scoreMap.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [selectedGoals, timePref]);

  const handleReset = () => {
    setSelectedGoals([]);
    setTimePref('any');
  };

  return (
    <div className="mb-10 bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl p-6 sm:p-8 animate-settle">
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EFF2F0]">
        <div>
          <h3 className="text-xl font-serif font-medium text-[#141B19]">
            {t.recommender.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[#687470]">
            {t.recommender.subtitle}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.library.hideGuide}
            className="p-1.5 text-[#687470] hover:text-[#141B19] rounded-md hover:bg-[#EFF2F0] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Goal selection grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {GOAL_OPTIONS.map((goal) => {
          const active = selectedGoals.includes(goal.id);
          const goalCopy = t.recommender.goals[goal.id];
          return (
            <button
              key={goal.id}
              type="button"
              onClick={() => toggleGoal(goal.id)}
              aria-pressed={active}
              className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#EBF1EF] border-[#184E43] text-[#141B19]'
                  : 'bg-[#FAFBFB] border-[#DAE0DD] text-[#141B19] hover:border-[#184E43]/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{goalCopy?.label ?? goal.label}</span>
                <span
                  className={`text-[11px] font-mono ${
                    active ? 'text-[#184E43] font-medium' : 'text-[#96A29E]'
                  }`}
                >
                  {active ? t.recommender.selected : t.recommender.select}
                </span>
              </div>
              <p className="mt-1.5 text-xs text-[#687470] leading-relaxed">
                {goalCopy?.hint ?? goal.hint}
              </p>
            </button>
          );
        })}
      </div>

      {/* Optional time preference & reset */}
      <div className="mt-5 pt-5 border-t border-[#EFF2F0] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#687470] mr-1">{t.recommender.timeLabel}</span>
          <div className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg" role="group" aria-label={t.recommender.timeLabel}>
            {[
              { id: 'any' as const, label: t.recommender.anyLength },
              { id: 'quick' as const, label: t.recommender.quick },
              { id: 'deep' as const, label: t.recommender.deep },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTimePref(opt.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  timePref === opt.id
                    ? 'bg-white text-[#141B19] shadow-xs'
                    : 'text-[#687470] hover:text-[#141B19]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {selectedGoals.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#687470] hover:text-[#141B19] cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.recommender.clearChoices}
          </button>
        )}
      </div>

      {/* Instant tailored recommendations */}
      {suggestedAssessments.length > 0 && (
        <div className="mt-6 pt-6 border-t border-[#DAE0DD]">
          <div className="text-xs text-[#687470] mb-4">
            {t.recommender.recommendedHeading}
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">{suggestedAssessments.length}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestedAssessments.map((item, idx) => (
              <div
                key={item.assessment.id}
                className="flex flex-col justify-between p-4 sm:p-5 bg-[#F7F8F7] border border-[#DAE0DD] rounded-lg"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#687470] mb-1.5">
                    <span className="font-mono text-[#184E43] font-medium tabular-nums">
                      0{idx + 1}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.assessment.code}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.assessment.questions.length} {t.library.itemsLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">~{item.assessment.estimatedMinutes} {t.library.minLabel}</span>
                  </div>
                  <h4 className="text-base font-serif font-medium text-[#141B19]">
                    {getAssessmentTitle(item.assessment)}
                  </h4>
                  <p className="mt-1.5 text-xs text-[#4B5653] leading-relaxed">
                    {item.reasons[0]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartAssessment(item.assessment)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#184E43] hover:text-[#113A32] cursor-pointer self-start"
                >
                  {t.recommender.beginThis}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
