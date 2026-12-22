export type AssessmentCategoryId =
  | 'all'
  | 'career'
  | 'personality'
  | 'wellbeing'
  | 'emotional'
  | 'cognitive'
  | 'relationships';

export interface CategoryMeta {
  id: AssessmentCategoryId;
  label: string;
  shortLabel: string;
  description: string;
}

export type ChartKind = 'radar' | 'bars' | 'spectrum' | 'quadrant' | 'gauge';

export type ScaleOption = {
  value: number;
  label: string;
  shortLabel?: string;
};

export interface AssessmentDimension {
  key: string;
  code: string;
  label: string;
  shortLabel: string;
  color: string;
  summary: string;
  highDescription: string;
  lowDescription: string;
  strengths: string[];
  growthTips: string[];
  /** Optional career or pathway suggestions (used primarily in Holland RIASEC & Career Anchors) */
  pathways?: string[];
}

export interface BipolarAxis {
  key: string;
  leftKey: string;
  rightKey: string;
  leftCode: string;
  rightCode: string;
  leftLabel: string;
  rightLabel: string;
  summary: string;
}

export interface AssessmentQuestion {
  id: string;
  text: string;
  dimension: string;
  reverse?: boolean;
}

export interface ScoreBand {
  minPct: number;
  maxPct: number;
  label: string;
  tone: 'nominal' | 'moderate' | 'elevated';
  summary: string;
  recommendations: string[];
}

export interface AssessmentDefinition {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<AssessmentCategoryId, 'all'>;
  estimatedMinutes: number;
  chartKind: ChartKind;
  scale: ScaleOption[];
  scaleInstruction: string;
  description: string;
  frameworkNote: string;
  citation: string;
  hasWellbeingNote?: boolean;
  dimensions: AssessmentDimension[];
  questions: AssessmentQuestion[];
  /** Special scoring modes */
  scoringMode:
    | 'holland'
    | 'dimensions'
    | 'total-band'
    | 'bipolar'
    | 'quadrant';
  bands?: ScoreBand[];
  bipolarAxes?: BipolarAxis[];
  quadrantMeta?: {
    xDimension: string; // e.g. 'avoidance'
    yDimension: string; // e.g. 'anxiety'
    xLabelLow: string;
    xLabelHigh: string;
    yLabelLow: string;
    yLabelHigh: string;
    quadrants: {
      id: string;
      label: string;
      position: 'bl' | 'br' | 'tl' | 'tr';
      summary: string;
      strengths: string[];
      growthTips: string[];
    }[];
  };
  archetypes?: Record<
    string,
    {
      title: string;
      summary: string;
      strengths: string[];
      pathways?: string[];
    }
  >;
}

export interface DimensionResult {
  dimension: AssessmentDimension;
  rawScore: number;
  maxScore: number;
  percentage: number;
  mean: number;
  bandLabel: 'Low' | 'Moderate' | 'High';
}

export interface ComputedAssessmentResult {
  assessment: AssessmentDefinition;
  completedAt: Date;
  dimensionResults: DimensionResult[];
  rankedDimensions: DimensionResult[];
  overallRaw: number;
  overallMax: number;
  overallPct: number;
  activeBand?: ScoreBand;
  hollandCode?: string;
  bipolarCode?: string;
  bipolarBreakdown?: {
    axis: BipolarAxis;
    leftPct: number;
    rightPct: number;
    dominantCode: string;
    dominantLabel: string;
    strengthLabel: string;
  }[];
  quadrantResult?: {
    xPct: number;
    yPct: number;
    quadrant: NonNullable<AssessmentDefinition['quadrantMeta']>['quadrants'][number];
  };
  headlineLabel: string;
  headlineSummary: string;
  keyTakeaways: string[];
  recommendedActions: string[];
  suggestedPathways: string[];
}
