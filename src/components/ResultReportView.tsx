import React, { useState } from 'react';
import { ArrowLeft, ExternalLink, Printer, RotateCcw, Trash2 } from 'lucide-react';
import { ComputedAssessmentResult } from '../types/assessment';
import { ZetaPsycLogo } from './ZetaPsycLogo';
import { AssessmentResultChart } from './ResultCharts';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface ResultReportViewProps {
  result: ComputedAssessmentResult;
  onRetake: () => void;
  onBackToLibrary: () => void;
  onClearSession: () => void;
}

export const ResultReportView: React.FC<ResultReportViewProps> = ({
  result,
  onRetake,
  onBackToLibrary,
  onClearSession,
}) => {
  // Strictly ephemeral display name strictly for paper/PDF printout; never persisted
  const [printName, setPrintName] = useState('');
  const { t, getAssessmentTitle } = useLanguage();

  const formattedDate = result.completedAt.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedTime = result.completedAt.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handlePrint = () => {
    window.print();
  };

  const isHolland = result.assessment.scoringMode === 'holland';
  const topThreeThemes = isHolland ? result.rankedDimensions.slice(0, 3) : [];
  const onetThreeCodeUrl =
    topThreeThemes.length === 3
      ? `https://www.onetonline.org/explore/interests/${topThreeThemes
          .map((d) => encodeURIComponent(d.dimension.label))
          .join('/')}/`
      : null;
  const onetTwoCodeUrl =
    topThreeThemes.length >= 2
      ? `https://www.onetonline.org/explore/interests/${topThreeThemes
          .slice(0, 2)
          .map((d) => encodeURIComponent(d.dimension.label))
          .join('/')}/`
      : null;

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 md:py-12 animate-settle">
      {/* Screen-only action controls */}
      <div className="no-print mb-8 pb-6 border-b border-[#DAE0DD] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#4B5653] hover:text-[#141B19] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.report.allAssessments}
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <LanguageSelector compact />
            <button
              type="button"
              onClick={onRetake}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#141B19] bg-[#FFFFFF] border border-[#DAE0DD] rounded-md hover:bg-[#EFF2F0] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t.report.retake}
            </button>
            <button
              type="button"
              onClick={onClearSession}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#8F493C] bg-[#FFFFFF] border border-[#DAE0DD] rounded-md hover:bg-[#FAF2F0] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              {t.report.clearExit}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-medium text-white bg-[#184E43] rounded-md hover:bg-[#113A32] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {t.report.printPdf}
            </button>
          </div>
        </div>

        {/* Optional print name input — ephemeral in-memory field */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[#EFF2F0]">
          <label htmlFor="print-name-input" className="text-xs text-[#687470]">
            {t.report.optionalNameLabel}
          </label>
          <input
            id="print-name-input"
            type="text"
            value={printName}
            onChange={(e) => setPrintName(e.target.value)}
            maxLength={64}
            autoComplete="off"
            spellCheck={false}
            placeholder={t.report.optionalNamePlaceholder}
            className="w-full sm:w-64 px-3 py-2 text-xs bg-[#FFFFFF] border border-[#DAE0DD] rounded-md text-[#141B19] placeholder:text-[#96A29E] focus:border-[#184E43] focus:outline-none"
          />
        </div>
      </div>

      {/* Branded Printable Report Sheet */}
      <article className="print-sheet bg-[#FFFFFF] border border-[#DAE0DD] rounded-xl p-8 sm:p-12 md:p-14 shadow-xs">
        {/* Report Masthead with ZetaPsyc + Tekzilver Branding */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-7 border-b border-[#141B19]/15 print-break-avoid">
          <div className="flex items-center gap-4">
            <ZetaPsycLogo size={46} variant="badge" className="shrink-0" />
            <div>
              <div className="text-2xl font-serif font-semibold tracking-tight text-[#141B19] leading-none">
                ZetaPsyc
              </div>
              <div className="mt-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#687470]">
                Powered by Tekzilver
              </div>
            </div>
          </div>

          <div className="sm:text-right text-xs text-[#4B5653] space-y-1">
            <div className="font-mono tabular-nums text-[#141B19] font-medium">
              {t.report.reportRef} · {result.assessment.code}
            </div>
            <div>
              {t.report.generated} {formattedDate} · {formattedTime}
            </div>
            {printName.trim() && (
              <div className="font-medium text-[#141B19]">
                {t.report.preparedFor} {printName.trim()}
              </div>
            )}
          </div>
        </header>

        {/* Title & Executive Profile Summary */}
        <section className="py-8 border-b border-[#DAE0DD] print-break-avoid">
          <div className="text-xs text-[#687470] mb-2">
            {t.report.selfAssessmentReport}
            <span className="mx-2" aria-hidden="true">·</span>
            <span className="tabular-nums">{result.assessment.questions.length}</span> {t.report.responsesLocal}
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-medium text-[#141B19] tracking-tight">
            {getAssessmentTitle(result.assessment)}
          </h1>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-5 bg-[#F7F8F7] border border-[#E5EAE8] rounded-lg p-5">
              <div className="text-xs text-[#687470]">{t.report.primaryResult}</div>
              <div className="mt-1.5 text-2xl sm:text-3xl font-serif font-semibold text-[#184E43] tracking-tight">
                {result.hollandCode ?? result.bipolarCode ?? `${result.overallPct}%`}
              </div>
              <div className="mt-1 text-sm font-semibold text-[#141B19]">
                {result.headlineLabel}
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="text-[15px] text-[#333F3C] leading-relaxed">
                {result.headlineSummary}
              </p>
            </div>
          </div>
        </section>

        {/* Data Visualization & Numeric Breakdown */}
        <section className="py-8 border-b border-[#DAE0DD] print-break-avoid">
          <h2 className="text-lg font-serif font-medium text-[#141B19] mb-6">
            {t.report.scoreBreakdown}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div
              className={
                result.assessment.chartKind === 'bars' || result.assessment.chartKind === 'spectrum'
                  ? 'lg:col-span-12'
                  : 'lg:col-span-5'
              }
            >
              <AssessmentResultChart result={result} />
            </div>

            {result.assessment.chartKind !== 'bars' && (
              <div
                className={
                  result.assessment.chartKind === 'spectrum'
                    ? 'lg:col-span-12 mt-4'
                    : 'lg:col-span-7'
                }
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#DAE0DD] text-[11px] uppercase tracking-wider text-[#687470]">
                        <th className="py-2.5 pr-4 font-medium">{t.report.dimension}</th>
                        <th className="py-2.5 px-3 font-medium text-right">{t.report.raw}</th>
                        <th className="py-2.5 px-3 font-medium text-right">{t.report.score}</th>
                        <th className="py-2.5 pl-3 font-medium text-right">{t.report.relativeBand}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFF2F0] text-sm">
                      {result.rankedDimensions.map((row) => (
                        <tr key={row.dimension.key}>
                          <td className="py-2.5 pr-4">
                            <span className="font-mono text-xs text-[#687470] mr-2">
                              {row.dimension.code}
                            </span>
                            <span className="font-medium text-[#141B19]">
                              {row.dimension.label}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono text-xs text-[#4B5653] tabular-nums">
                            {row.rawScore}/{row.maxScore}
                          </td>
                          <td className="py-2.5 px-3 text-right font-mono font-medium text-[#141B19] tabular-nums">
                            {row.percentage}%
                          </td>
                          <td className="py-2.5 pl-3 text-right text-xs text-[#4B5653]">
                            {row.bandLabel}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Key Takeaways & Actionable Reflections */}
        <section className="py-8 border-b border-[#DAE0DD] grid grid-cols-1 md:grid-cols-2 gap-8 print-break-avoid">
          <div className="space-y-3">
            <h2 className="text-lg font-serif font-medium text-[#141B19]">
              {t.report.keyObservations}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#333F3C] leading-relaxed">
              {result.keyTakeaways.map((item, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="font-mono text-xs text-[#184E43] pt-0.5 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-lg font-serif font-medium text-[#141B19]">
              {t.report.nextSteps}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#333F3C] leading-relaxed">
              {result.recommendedActions.map((item, idx) => (
                <li key={idx} className="flex gap-2.5">
                  <span className="text-[#184E43] font-semibold shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Suggested Career / Role Pathways (for RIASEC & Career Anchors) */}
        {result.suggestedPathways.length > 0 && (
          <section className="py-8 border-b border-[#DAE0DD] print-break-avoid">
            <h2 className="text-lg font-serif font-medium text-[#141B19] mb-2">
              {t.report.suggestedPathways}
            </h2>
            <p className="text-xs text-[#687470] mb-5">
              {t.report.pathwaysNote}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-sm text-[#141B19]">
              {result.suggestedPathways.map((pathway) => (
                <div
                  key={pathway}
                  className="py-1.5 border-b border-[#EFF2F0] flex items-center gap-2"
                >
                  <span className="text-[#184E43] text-xs" aria-hidden="true">•</span>
                  <span>{pathway}</span>
                </div>
              ))}
            </div>

            {isHolland && onetThreeCodeUrl && (
              <div className="mt-7 p-5 bg-[#F7F8F7] border border-[#DAE0DD] rounded-lg space-y-4 print-break-avoid">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="text-sm font-semibold text-[#141B19]">
                      {t.report.onetTitlePrefix} {result.hollandCode} {t.report.onetTitleSuffix}
                    </h3>
                    <p className="text-xs text-[#687470] leading-relaxed">
                      {t.report.onetDesc}
                    </p>
                  </div>
                  <a
                    href={onetThreeCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#184E43] rounded-md hover:bg-[#113A32] transition-colors whitespace-nowrap shrink-0"
                  >
                    {t.report.onetOpenBtn} ({result.hollandCode})
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                {/* Readable direct URL for printed / PDF copies */}
                <div className="print-only text-[10px] font-mono text-[#184E43] break-all">
                  O*NET {result.hollandCode} Link: {onetThreeCodeUrl}
                </div>

                <div className="pt-3 border-t border-[#E5EAE8] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                  {onetTwoCodeUrl && (
                    <a
                      href={onetTwoCodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#184E43] hover:underline underline-offset-2"
                    >
                      {t.report.onetBroader} ({topThreeThemes[0].dimension.code}{topThreeThemes[1].dimension.code})
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {topThreeThemes.map((item) => (
                    <a
                      key={item.dimension.key}
                      href={`https://www.onetonline.org/explore/interests/${encodeURIComponent(item.dimension.label)}/`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#4B5653] hover:text-[#184E43] hover:underline underline-offset-2"
                    >
                      {item.dimension.label} ({item.dimension.code})
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                  <a
                    href="https://www.onetonline.org/explore/interests"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#687470] hover:text-[#141B19] hover:underline underline-offset-2"
                  >
                    {t.report.onetAllTools}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Dimension Interpretations Detail */}
        {result.assessment.scoringMode !== 'bipolar' && (
          <section className="py-8 border-b border-[#DAE0DD]">
            <h2 className="text-lg font-serif font-medium text-[#141B19] mb-5">
              {t.report.dimensionInterpretations}
            </h2>
            <div className="space-y-5">
              {result.rankedDimensions.map((item) => (
                <div
                  key={item.dimension.key}
                  className="pb-5 border-b border-[#EFF2F0] last:border-b-0 last:pb-0 print-break-avoid"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h3 className="text-sm font-semibold text-[#141B19]">
                      <span className="font-mono text-xs text-[#687470] mr-2">
                        {item.dimension.code}
                      </span>
                      {item.dimension.label}
                    </h3>
                    <span className="font-mono text-xs tabular-nums text-[#184E43] font-medium">
                      {item.percentage}% · {item.bandLabel}
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5653] leading-relaxed">
                    {item.percentage >= 50
                      ? item.dimension.highDescription
                      : item.dimension.lowDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Well-being note when applicable */}
        {result.assessment.hasWellbeingNote && (
          <section className="mt-8 p-5 bg-[#F7F8F7] border border-[#DAE0DD] rounded-lg text-xs text-[#4B5653] leading-relaxed print-break-avoid">
            <strong className="text-[#141B19]">{t.report.supportiveNoteLabel}</strong> {t.report.supportiveNote}
          </section>
        )}

        {/* Branded Disclaimer & Zero-Retention Footer */}
        <footer className="mt-8 pt-6 border-t border-[#141B19]/15 space-y-4 text-xs text-[#687470] leading-relaxed print-break-avoid">
          <div>
            <strong className="text-[#141B19]">{t.report.disclaimerLabel}</strong>{' '}
            {t.report.disclaimerText}
          </div>

          <div className="text-[11px] text-[#687470]">
            {result.assessment.citation}
          </div>

          <div className="pt-4 border-t border-[#EFF2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-[#4B5653]">
            <div className="flex items-center gap-2">
              <ZetaPsycLogo size={18} variant="badge" />
              <span className="font-serif font-semibold text-[#141B19]">ZetaPsyc</span>
              <span aria-hidden="true">·</span>
              <span>Powered by Tekzilver</span>
            </div>
            <div>
              {t.report.zeroDataFooter}
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
};
