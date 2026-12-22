import React from 'react';
import { ComputedAssessmentResult } from '../types/assessment';

interface ChartProps {
  result: ComputedAssessmentResult;
}

/**
 * Pure vector SVG radar/hexagon chart.
 * Renders crisply on screen and at full print DPI on A4 reports.
 */
export const RadarChart: React.FC<ChartProps> = ({ result }) => {
  const dims = result.dimensionResults;
  const count = dims.length;
  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const radius = 112;
  const levels = [25, 50, 75, 100];

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (pct / 100) * radius;
    return {
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    };
  };

  const dataPoints = dims.map((d, i) => getPoint(i, Math.max(4, d.percentage)));
  const dataPolygon = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="flex items-center justify-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[340px] h-auto"
        role="img"
        aria-label={`Radar chart showing dimension scores for ${result.assessment.title}`}
      >
        {/* Concentric polygon grid rings */}
        {levels.map((lvl) => {
          const pts = dims
            .map((_, i) => {
              const p = getPoint(i, lvl);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={lvl}
              points={pts}
              fill={lvl === 100 ? '#F4F6F5' : 'none'}
              stroke="#CFD7D4"
              strokeWidth={lvl === 100 ? 1.2 : 0.8}
              strokeDasharray={lvl < 100 ? '2 3' : undefined}
            />
          );
        })}

        {/* Radial spoke axes */}
        {dims.map((d, i) => {
          const outer = getPoint(i, 100);
          return (
            <line
              key={d.dimension.key}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="#D8DFDC"
              strokeWidth={1}
            />
          );
        })}

        {/* Data polygon */}
        <polygon
          points={dataPolygon}
          fill="#184E43"
          fillOpacity={0.18}
          stroke="#184E43"
          strokeWidth={2.2}
          strokeLinejoin="round"
        />

        {/* Vertex markers */}
        {dataPoints.map((p, i) => (
          <circle
            key={dims[i].dimension.key}
            cx={p.x}
            cy={p.y}
            r={4.2}
            fill="#184E43"
            stroke="#FFFFFF"
            strokeWidth={1.6}
          />
        ))}

        {/* Ring numeric reference */}
        <text x={cx + 5} y={cy - radius * 0.5 + 3} fontSize="9" fill="#687470" fontFamily="IBM Plex Mono, monospace">
          50
        </text>
        <text x={cx + 5} y={cy - radius + 11} fontSize="9" fill="#687470" fontFamily="IBM Plex Mono, monospace">
          100
        </text>

        {/* Dimension labels */}
        {dims.map((d, i) => {
          const labelPt = getPoint(i, 128);
          const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
          const cos = Math.cos(angle);
          const textAnchor = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';
          const shortX = Math.max(10, Math.min(size - 10, labelPt.x));
          const shortY = Math.max(16, Math.min(size - 12, labelPt.y));

          return (
            <g key={d.dimension.key}>
              <text
                x={shortX}
                y={shortY - 4}
                textAnchor={textAnchor}
                fontSize="11.5"
                fontWeight="600"
                fill="#141B19"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {d.dimension.shortLabel}
              </text>
              <text
                x={shortX}
                y={shortY + 11}
                textAnchor={textAnchor}
                fontSize="10.5"
                fontWeight="500"
                fill="#184E43"
                fontFamily="IBM Plex Mono, monospace"
              >
                {d.percentage}%
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/**
 * Clean horizontal comparative bar chart for multi-dimension profiles.
 */
export const HorizontalBarsChart: React.FC<ChartProps> = ({ result }) => {
  return (
    <div className="space-y-4 w-full">
      {result.rankedDimensions.map((item) => (
        <div key={item.dimension.key} className="space-y-1.5">
          <div className="flex items-baseline justify-between gap-4">
            <div className="flex items-baseline gap-2 min-w-0">
              <span className="font-mono text-xs text-[#687470] tabular-nums shrink-0">
                {item.dimension.code}
              </span>
              <span className="text-sm font-semibold text-[#141B19] truncate">
                {item.dimension.label}
              </span>
            </div>
            <div className="flex items-baseline gap-2 shrink-0 text-xs">
              <span className="text-[#687470]">{item.bandLabel}</span>
              <span className="font-mono font-medium text-[#141B19] tabular-nums">
                {item.percentage}%
              </span>
            </div>
          </div>
          <div className="h-2.5 w-full bg-[#E8ECEA] rounded-sm overflow-hidden">
            <div
              className="h-full rounded-sm transition-transform duration-300 origin-left"
              style={{
                width: `${Math.max(3, item.percentage)}%`,
                backgroundColor: item.dimension.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Four-axis bipolar preference spectrum visualization for Jungian Preferences.
 */
export const BipolarSpectrumChart: React.FC<ChartProps> = ({ result }) => {
  if (!result.bipolarBreakdown) return null;

  return (
    <div className="space-y-6 w-full">
      {result.bipolarBreakdown.map((row) => {
        const leftActive = row.leftPct >= row.rightPct;
        return (
          <div key={row.axis.key} className="space-y-2">
            <div className="flex items-baseline justify-between text-xs text-[#687470]">
              <span>{row.axis.summary}</span>
              <span className="font-mono tabular-nums text-[#184E43] font-medium">
                {row.strengthLabel} · {row.dominantLabel}
              </span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <div className="w-28 shrink-0">
                <div className={`text-sm font-semibold ${leftActive ? 'text-[#184E43]' : 'text-[#687470]'}`}>
                  {row.axis.leftLabel} ({row.axis.leftCode})
                </div>
                <div className="font-mono text-xs tabular-nums text-[#4B5653]">{row.leftPct}%</div>
              </div>

              <div className="relative flex-1 h-3 bg-[#E8ECEA] rounded-sm overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#184E43]/80"
                  style={{ width: `${row.leftPct}%` }}
                />
                <div
                  className="absolute inset-y-0 right-0 bg-[#516676]/55"
                  style={{ width: `${row.rightPct}%` }}
                />
                <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#FFFFFF]" />
              </div>

              <div className="w-28 shrink-0 text-right">
                <div className={`text-sm font-semibold ${!leftActive ? 'text-[#184E43]' : 'text-[#687470]'}`}>
                  ({row.axis.rightCode}) {row.axis.rightLabel}
                </div>
                <div className="font-mono text-xs tabular-nums text-[#4B5653]">{row.rightPct}%</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/**
 * 2D Cartesian quadrant chart for Adult Attachment Styles (Avoidance x Anxiety).
 */
export const QuadrantChart: React.FC<ChartProps> = ({ result }) => {
  const q = result.quadrantResult;
  const meta = result.assessment.quadrantMeta;
  if (!q || !meta) return null;

  const size = 340;
  const pad = 42;
  const plot = size - pad * 2;
  const dotX = pad + (q.xPct / 100) * plot;
  // Invert Y so high anxiety sits toward top
  const dotY = pad + ((100 - q.yPct) / 100) * plot;

  return (
    <div className="flex items-center justify-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[360px] h-auto"
        role="img"
        aria-label={`Attachment quadrant chart plotting avoidance at ${q.xPct}% and anxiety at ${q.yPct}%`}
      >
        {/* Subtle quadrant tints */}
        <rect x={pad} y={pad} width={plot / 2} height={plot / 2} fill="#F4EFEA" />
        <rect x={pad + plot / 2} y={pad} width={plot / 2} height={plot / 2} fill="#F1ECEA" />
        <rect x={pad} y={pad + plot / 2} width={plot / 2} height={plot / 2} fill="#EBF2EF" />
        <rect x={pad + plot / 2} y={pad + plot / 2} width={plot / 2} height={plot / 2} fill="#EEF1F3" />

        {/* Outer frame and crosshair */}
        <rect x={pad} y={pad} width={plot} height={plot} fill="none" stroke="#C2CCC8" strokeWidth={1.2} />
        <line x1={pad + plot / 2} y1={pad} x2={pad + plot / 2} y2={pad + plot} stroke="#C2CCC8" strokeDasharray="4 3" />
        <line x1={pad} y1={pad + plot / 2} x2={pad + plot} y2={pad + plot / 2} stroke="#C2CCC8" strokeDasharray="4 3" />

        {/* Quadrant labels */}
        <text x={pad + 10} y={pad + 20} fontSize="10.5" fontWeight="600" fill="#4B5653">
          Anxious-Preoccupied
        </text>
        <text x={pad + plot - 10} y={pad + 20} textAnchor="end" fontSize="10.5" fontWeight="600" fill="#4B5653">
          Fearful-Avoidant
        </text>
        <text x={pad + 10} y={pad + plot - 12} fontSize="10.5" fontWeight="600" fill="#184E43">
          Secure
        </text>
        <text x={pad + plot - 10} y={pad + plot - 12} textAnchor="end" fontSize="10.5" fontWeight="600" fill="#4B5653">
          Dismissive-Avoidant
        </text>

        {/* Axis captions */}
        <text x={size / 2} y={pad - 14} textAnchor="middle" fontSize="10" fill="#687470" fontFamily="Plus Jakarta Sans, sans-serif">
          Higher Anxiety ↑
        </text>
        <text x={size / 2} y={size - 12} textAnchor="middle" fontSize="10" fill="#687470" fontFamily="Plus Jakarta Sans, sans-serif">
          Lower Avoidance ←  Avoidance Dimension  → Higher Avoidance
        </text>

        {/* Plotted position marker */}
        <circle cx={dotX} cy={dotY} r={12} fill="#184E43" fillOpacity={0.18} />
        <circle cx={dotX} cy={dotY} r={5.5} fill="#184E43" stroke="#FFFFFF" strokeWidth={2} />
      </svg>
    </div>
  );
};

/**
 * Clean semi-circular band gauge for Perceived Stress & total-band assessments.
 */
export const BandGaugeChart: React.FC<ChartProps> = ({ result }) => {
  const pct = Math.max(0, Math.min(100, result.overallPct));
  const toneColor =
    result.activeBand?.tone === 'nominal'
      ? '#184E43'
      : result.activeBand?.tone === 'moderate'
        ? '#8A6A3A'
        : '#8F493C';

  // Semi-circle geometry
  const cx = 150;
  const cy = 148;
  const r = 104;
  const circumference = Math.PI * r;
  const offset = circumference * (1 - pct / 100);

  return (
    <div className="flex flex-col items-center justify-center">
      <svg
        viewBox="0 0 300 180"
        className="w-full max-w-[300px] h-auto"
        role="img"
        aria-label={`Overall score gauge showing ${pct}% — ${result.activeBand?.label ?? ''}`}
      >
        {/* Background track */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#E3E8E6"
          strokeWidth={18}
          strokeLinecap="butt"
        />
        {/* Active arc */}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={toneColor}
          strokeWidth={18}
          strokeLinecap="butt"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <text
          x={cx}
          y={cy - 24}
          textAnchor="middle"
          fontSize="36"
          fontWeight="600"
          fill="#141B19"
          fontFamily="Fraunces, Georgia, serif"
        >
          {pct}%
        </text>
        <text
          x={cx}
          y={cy - 2}
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="600"
          fill={toneColor}
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          {result.activeBand?.label ?? 'Score Index'}
        </text>
        <text x={cx - r} y={cy + 20} textAnchor="middle" fontSize="10" fill="#687470" fontFamily="IBM Plex Mono, monospace">
          0%
        </text>
        <text x={cx + r} y={cy + 20} textAnchor="middle" fontSize="10" fill="#687470" fontFamily="IBM Plex Mono, monospace">
          100%
        </text>
      </svg>
    </div>
  );
};

export const AssessmentResultChart: React.FC<ChartProps> = ({ result }) => {
  switch (result.assessment.chartKind) {
    case 'radar':
      return <RadarChart result={result} />;
    case 'spectrum':
      return <BipolarSpectrumChart result={result} />;
    case 'quadrant':
      return <QuadrantChart result={result} />;
    case 'gauge':
      return <BandGaugeChart result={result} />;
    case 'bars':
    default:
      return <HorizontalBarsChart result={result} />;
  }
};
