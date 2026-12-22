import { CategoryMeta, ScaleOption } from '../types/assessment';

export const ASSESSMENT_CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: 'All Assessments',
    shortLabel: 'All',
    description: 'Complete library of 12 free, private self-assessments.',
  },
  {
    id: 'career',
    label: 'Career & Aptitude',
    shortLabel: 'Career',
    description: 'Vocational interest maps, work environments, and long-term career anchors.',
  },
  {
    id: 'personality',
    label: 'Personality & Temperament',
    shortLabel: 'Personality',
    description: 'Core trait dimensions and cognitive preference patterns.',
  },
  {
    id: 'wellbeing',
    label: 'Well-Being & Stress',
    shortLabel: 'Well-Being',
    description: 'Current perceived stress load and occupational burnout indicators.',
  },
  {
    id: 'emotional',
    label: 'Emotional & Social',
    shortLabel: 'Emotional',
    description: 'Emotional awareness, regulation, empathy, and attachment dynamics.',
  },
  {
    id: 'cognitive',
    label: 'Cognitive & Learning',
    shortLabel: 'Cognitive',
    description: 'Mindset beliefs, sustained attention, and executive organization habits.',
  },
  {
    id: 'relationships',
    label: 'Relationships & Values',
    shortLabel: 'Values',
    description: 'Conflict negotiation modes and guiding personal life values.',
  },
];

export const LIKERT_AGREE_5: ScaleOption[] = [
  { value: 1, label: 'Strongly Disagree', shortLabel: 'Disagree' },
  { value: 2, label: 'Disagree', shortLabel: 'Mostly No' },
  { value: 3, label: 'Neutral', shortLabel: 'Neutral' },
  { value: 4, label: 'Agree', shortLabel: 'Mostly Yes' },
  { value: 5, label: 'Strongly Agree', shortLabel: 'Agree' },
];

export const LIKERT_INTEREST_5: ScaleOption[] = [
  { value: 1, label: 'Strongly Dislike', shortLabel: 'Dislike' },
  { value: 2, label: 'Dislike', shortLabel: 'Uninterested' },
  { value: 3, label: 'Neutral', shortLabel: 'Neutral' },
  { value: 4, label: 'Like', shortLabel: 'Interested' },
  { value: 5, label: 'Strongly Like', shortLabel: 'Love It' },
];

export const LIKERT_FREQUENCY_0_4: ScaleOption[] = [
  { value: 0, label: 'Never', shortLabel: 'Never' },
  { value: 1, label: 'Almost Never', shortLabel: 'Rarely' },
  { value: 2, label: 'Sometimes', shortLabel: 'Sometimes' },
  { value: 3, label: 'Fairly Often', shortLabel: 'Often' },
  { value: 4, label: 'Very Often', shortLabel: 'Very Often' },
];

export const LIKERT_TRUE_5: ScaleOption[] = [
  { value: 1, label: 'Not Like Me', shortLabel: 'Rarely' },
  { value: 2, label: 'Slightly Like Me', shortLabel: 'Sometimes' },
  { value: 3, label: 'Moderately Like Me', shortLabel: 'Moderate' },
  { value: 4, label: 'Mostly Like Me', shortLabel: 'Mostly' },
  { value: 5, label: 'Very Like Me', shortLabel: 'Strongly' },
];
