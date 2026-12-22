import {
  AssessmentDefinition,
  ComputedAssessmentResult,
  DimensionResult,
} from '../types/assessment';

export function computeAssessmentResult(
  assessment: AssessmentDefinition,
  answers: Record<string, number>
): ComputedAssessmentResult {
  const minVal = Math.min(...assessment.scale.map((s) => s.value));
  const maxVal = Math.max(...assessment.scale.map((s) => s.value));
  const rangePerItem = maxVal - minVal;

  const scoresByDim: Record<string, { raw: number; count: number }> = {};
  for (const dim of assessment.dimensions) {
    scoresByDim[dim.key] = { raw: 0, count: 0 };
  }

  let overallRaw = 0;
  let overallMax = 0;

  for (const q of assessment.questions) {
    const rawAnswer = answers[q.id] ?? minVal;
    const adjusted = q.reverse ? maxVal + minVal - rawAnswer : rawAnswer;
    const normalized = adjusted - minVal; // shifts to 0..rangePerItem

    if (!scoresByDim[q.dimension]) {
      scoresByDim[q.dimension] = { raw: 0, count: 0 };
    }
    scoresByDim[q.dimension].raw += normalized;
    scoresByDim[q.dimension].count += 1;

    overallRaw += normalized;
    overallMax += rangePerItem;
  }

  const dimensionResults: DimensionResult[] = assessment.dimensions.map((dim) => {
    const bucket = scoresByDim[dim.key] || { raw: 0, count: 1 };
    const maxScore = Math.max(1, bucket.count * rangePerItem);
    const percentage = Math.round((bucket.raw / maxScore) * 100);
    const mean = Number(((bucket.raw / Math.max(1, bucket.count)) + minVal).toFixed(2));
    const bandLabel: 'Low' | 'Moderate' | 'High' =
      percentage >= 68 ? 'High' : percentage >= 40 ? 'Moderate' : 'Low';
    return {
      dimension: dim,
      rawScore: bucket.raw,
      maxScore,
      percentage,
      mean,
      bandLabel,
    };
  });

  const rankedDimensions = [...dimensionResults].sort(
    (a, b) => b.percentage - a.percentage || b.rawScore - a.rawScore
  );

  const overallPct = Math.round((overallRaw / Math.max(1, overallMax)) * 100);
  const completedAt = new Date();

  // Default fallback summary
  let headlineLabel = `${rankedDimensions[0]?.dimension.label ?? 'Completed'} Profile`;
  let headlineSummary = rankedDimensions[0]?.dimension.highDescription ?? '';
  let keyTakeaways: string[] = [];
  let recommendedActions: string[] = [];
  let suggestedPathways: string[] = [];
  let hollandCode: string | undefined;
  let bipolarCode: string | undefined;
  let bipolarBreakdown: ComputedAssessmentResult['bipolarBreakdown'];
  let quadrantResult: ComputedAssessmentResult['quadrantResult'];
  let activeBand: ComputedAssessmentResult['activeBand'];

  if (assessment.scoringMode === 'holland') {
    const top3 = rankedDimensions.slice(0, 3);
    hollandCode = top3.map((d) => d.dimension.code).join('');
    headlineLabel = `Holland Code: ${hollandCode}`;
    headlineSummary = `Your strongest vocational interest alignment combines ${top3[0].dimension.label} (${top3[0].percentage}%), ${top3[1].dimension.label} (${top3[1].percentage}%), and ${top3[2].dimension.label} (${top3[2].percentage}%). This profile highlights the environments, problems, and daily rhythms most likely to feel energizing and sustainable.`;
    keyTakeaways = top3.map(
      (d) => `${d.dimension.label} (${d.dimension.code}): ${d.dimension.summary}`
    );
    recommendedActions = [
      ...top3[0].dimension.growthTips.slice(0, 2),
      ...top3[1].dimension.growthTips.slice(0, 1),
      'Compare roles that combine at least two of your top three themes rather than optimizing for just one.',
    ];
    const pathwaySet = new Set<string>();
    for (const d of top3) {
      for (const p of d.dimension.pathways ?? []) {
        pathwaySet.add(p);
      }
    }
    suggestedPathways = Array.from(pathwaySet).slice(0, 12);
  } else if (assessment.scoringMode === 'total-band' && assessment.bands) {
    activeBand =
      assessment.bands.find((b) => overallPct >= b.minPct && overallPct <= b.maxPct) ??
      assessment.bands[assessment.bands.length - 1];
    headlineLabel = activeBand.label;
    headlineSummary = activeBand.summary;
    keyTakeaways = rankedDimensions.map(
      (d) =>
        `${d.dimension.label}: ${d.percentage}% (${d.bandLabel}) — ${
          d.percentage >= 55 ? d.dimension.highDescription : d.dimension.lowDescription
        }`
    );
    recommendedActions = activeBand.recommendations;
  } else if (assessment.scoringMode === 'bipolar' && assessment.bipolarAxes) {
    const dimMap = Object.fromEntries(dimensionResults.map((d) => [d.dimension.key, d]));
    const breakdown = assessment.bipolarAxes.map((axis) => {
      const left = dimMap[axis.leftKey]?.percentage ?? 50;
      const right = dimMap[axis.rightKey]?.percentage ?? 50;
      const total = Math.max(1, left + right);
      const leftPct = Math.round((left / total) * 100);
      const rightPct = 100 - leftPct;
      const isLeft = leftPct >= rightPct;
      const lead = Math.max(leftPct, rightPct);
      const strengthLabel =
        lead >= 72 ? 'Strong' : lead >= 58 ? 'Moderate' : 'Balanced';
      return {
        axis,
        leftPct,
        rightPct,
        dominantCode: isLeft ? axis.leftCode : axis.rightCode,
        dominantLabel: isLeft ? axis.leftLabel : axis.rightLabel,
        strengthLabel,
      };
    });
    bipolarBreakdown = breakdown;
    bipolarCode = breakdown.map((b) => b.dominantCode).join('');
    const archetype = assessment.archetypes?.[bipolarCode];
    headlineLabel = archetype
      ? `${bipolarCode} — ${archetype.title}`
      : `Preference Pattern: ${bipolarCode}`;
    headlineSummary =
      archetype?.summary ??
      `Your responses indicate a preference pattern leaning toward ${breakdown
        .map((b) => `${b.dominantLabel} (${b.strengthLabel})`)
        .join(', ')}.`;
    keyTakeaways = breakdown.map(
      (b) =>
        `${b.axis.leftLabel} vs. ${b.axis.rightLabel}: ${b.dominantLabel} (${b.strengthLabel} · ${Math.max(
          b.leftPct,
          b.rightPct
        )}%)`
    );
    recommendedActions = archetype?.strengths
      ? [
          ...archetype.strengths.map((s) => `Leverage: ${s}`),
          'Notice contexts where flexing toward your opposite pole unlocks smoother collaboration.',
        ]
      : [
          'Use these tendencies as flexible communication cues rather than rigid labels.',
          'Reflect on which axis shifts the most between personal life and high-pressure work.',
        ];
    suggestedPathways = archetype?.pathways ?? [];
  } else if (assessment.scoringMode === 'quadrant' && assessment.quadrantMeta) {
    const dimMap = Object.fromEntries(dimensionResults.map((d) => [d.dimension.key, d]));
    const xPct = dimMap[assessment.quadrantMeta.xDimension]?.percentage ?? 50;
    const yPct = dimMap[assessment.quadrantMeta.yDimension]?.percentage ?? 50;
    const position: 'bl' | 'br' | 'tl' | 'tr' =
      xPct < 50 && yPct < 50
        ? 'bl'
        : xPct >= 50 && yPct < 50
        ? 'br'
        : xPct < 50 && yPct >= 50
        ? 'tl'
        : 'tr';
    const quadrant =
      assessment.quadrantMeta.quadrants.find((q) => q.position === position) ??
      assessment.quadrantMeta.quadrants[0];
    quadrantResult = { xPct, yPct, quadrant };
    headlineLabel = quadrant.label;
    headlineSummary = quadrant.summary;
    keyTakeaways = [
      `${dimMap[assessment.quadrantMeta.xDimension]?.dimension.label}: ${xPct}% (${dimMap[assessment.quadrantMeta.xDimension]?.bandLabel})`,
      `${dimMap[assessment.quadrantMeta.yDimension]?.dimension.label}: ${yPct}% (${dimMap[assessment.quadrantMeta.yDimension]?.bandLabel})`,
      ...quadrant.strengths,
    ];
    recommendedActions = quadrant.growthTips;
  } else {
    // Standard multi-dimension profile (Big Five, EQ, Career Anchors, Conflict, Values, etc.)
    const top2 = rankedDimensions.slice(0, 2);
    const lowest = rankedDimensions[rankedDimensions.length - 1];
    headlineLabel = `${top2[0].dimension.label} · ${top2[1].dimension.label}`;
    headlineSummary = `Your highest scores appear in ${top2[0].dimension.label} (${top2[0].percentage}%) and ${top2[1].dimension.label} (${top2[1].percentage}%), with relatively lower emphasis on ${lowest.dimension.label} (${lowest.percentage}%).`;
    keyTakeaways = [
      ...top2.map(
        (d) => `${d.dimension.label} (${d.percentage}%): ${d.dimension.highDescription}`
      ),
      `Lower relative emphasis — ${lowest.dimension.label} (${lowest.percentage}%): ${lowest.dimension.lowDescription}`,
    ];
    recommendedActions = [
      ...top2[0].dimension.growthTips.slice(0, 2),
      ...lowest.dimension.growthTips.slice(0, 1),
    ];
    const pathwaySet = new Set<string>();
    for (const d of top2) {
      for (const p of d.dimension.pathways ?? []) {
        pathwaySet.add(p);
      }
    }
    suggestedPathways = Array.from(pathwaySet).slice(0, 8);
  }

  return {
    assessment,
    completedAt,
    dimensionResults,
    rankedDimensions,
    overallRaw,
    overallMax,
    overallPct,
    activeBand,
    hollandCode,
    bipolarCode,
    bipolarBreakdown,
    quadrantResult,
    headlineLabel,
    headlineSummary,
    keyTakeaways,
    recommendedActions,
    suggestedPathways,
  };
}
