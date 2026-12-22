import { AssessmentDefinition } from '../types/assessment';
import { CAREER_AND_PERSONALITY_ASSESSMENTS } from './assessmentsCareerPersonality';
import { WELLBEING_AND_EMOTIONAL_ASSESSMENTS } from './assessmentsWellbeingEmotional';
import { COGNITIVE_AND_RELATIONSHIP_ASSESSMENTS } from './assessmentsCognitiveRelationships';

export const ALL_ASSESSMENTS: AssessmentDefinition[] = [
  ...CAREER_AND_PERSONALITY_ASSESSMENTS,
  ...WELLBEING_AND_EMOTIONAL_ASSESSMENTS,
  ...COGNITIVE_AND_RELATIONSHIP_ASSESSMENTS,
];

export function getAssessmentById(id: string): AssessmentDefinition | undefined {
  return ALL_ASSESSMENTS.find((a) => a.id === id);
}

export const TOTAL_QUESTION_COUNT = ALL_ASSESSMENTS.reduce(
  (sum, a) => sum + a.questions.length,
  0
);
