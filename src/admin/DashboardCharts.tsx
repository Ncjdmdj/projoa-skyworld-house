import React, { useState } from 'react';
import type { ProjectItem, FinanceRecord } from './types';

export function Sparkline({ points, color }: { points: number[]; color: string }) {
  const w = 72;
  const h = 28;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points
    .map((v, i) => {
      const x = (i / Math.max(1, points.length - 1)) * (w - 4) + 2;
      const y = h - 4 - ((v - min) / range) * (h - 8);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function MonthlyCostBarChart({
  totalBudget,
  timeframe
}: {
  totalBudget: number;
  timeframe: string;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const multiplier = timeframe === 'month' ? 0.35 : timeframe === 'quarter' ? 0.65 : 1;
  const baseSeries = [18, 24, 21, 29, 34, 26, 39, 33, 27, 31, 23, 19];
  const scaleFactor = Math.max(1, Math.round((totalBudget / 270000) * 10) / 10);
  const values = baseSeries.map((v) => Math.round(v * multiplier * scaleFactor));
  const maxVal = Math.max(...values, 40);
  const yTicks = [0, Math.round(maxVal * 0.25), Math.round(maxVal * 0.5), Math.round(maxVal * 0.75), maxVal];

  return (
    <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-sm font-bold text-white">ចំណាយគម្រោងប្រចាំខែ (USD)</h3>
          <p className="text-[11px] text-slate-400">Monthly project spending</p>
        </div>
        {hoveredIdx !== null ? (
          <span className="text-xs font-mono font-bold text-blue-400 tabular-nums">
            {MONTHS[hoveredIdx]}: ${values[hoveredIdx]}K
          </span>
        ) : (
          <span className="text-[11px] font-mono text-slate-400 tabular-nums">Unit: $K USD</span>
        )}
      </div>

      <div className="relative h-52 flex gap-3">
        <div className="flex flex-col justify-between text-[10px] font-mono text-slate-500 tabular-nums py-1 text-right w-8 shrink-0">
          {[...yTicks].reverse().map((tick, idx) => (
            <span key={idx}>{tick}K</span>
          ))}
        </div>

        <div className="flex-1 flex flex-col justify-end relative">
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-1">
            {yTicks.map((_, idx) => (
              <div key={idx} className="w-full border-b border-slate-800/70" />
            ))}
          </div>

          <div className="relative z-10 flex items-end justify-between gap-1.5 sm:gap-2 h-full pt-2 pb-1">
            {values.map((val, idx) => {
              const heightPct = Math.max(8, Math.round((val / maxVal) * 100));
              const isActive = hoveredIdx === idx;
              return (
                <div
                  key={MONTHS[idx]}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group cursor-pointer"
                >
                  <div className="w-full max-w-[18px] h-full flex items-end">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-all duration-150 ${
                        isActive
                          ? 'bg-gradient-to-t from-blue-600 to-sky-400'
                          : 'bg-gradient-to-t from-blue-700/90 to-blue-500/95'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pl-11 pt-2 text-[10px] text-slate-400 font-medium">
        {MONTHS.map((m, idx) => (
          <span key={m} className={`flex-1 text-center ${hoveredIdx === idx ? 'text-blue-400 font-bold' : ''}`}>
            {m}
          </span>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/70 flex items-center justify-center gap-2 text-xs text-slate-300">
        <span className="w-3 h-3 rounded-sm bg-blue-500 inline-block" />
        <span>Monthly Costs (USD)</span>
      </div>
    </div>
  );
}

export function BudgetDonutChart({
  projects,
  finance
}: {
  projects: ProjectItem[];
  finance: FinanceRecord[];
}) {
  const [activeSlice, setActiveSlice] = useState<number | null>(null);
  const projectSum = projects.reduce((acc, p) => acc + Number(p.price || 0), 0);
  const extraMaterials = finance
    .filter((f) => f.category === 'Materials')
    .reduce((s, f) => s + Number(f.amountUsd || 0), 0);

  const slices = [
    {
      label: 'Residential Villas',
      km: 'វីឡាប្រណីត',
      amount: Math.round(projectSum * 0.44),
      pct: 44,
      color: '#2563EB'
    },
    {
      label: 'Family Houses',
      km: 'ផ្ទះគ្រួសារ',
      amount: Math.round(projectSum * 0.31),
      pct: 31,
      color: '#8B5CF6'
    },
    {
      label: 'Renovations & MEP',
      km: 'កែលម្អ & ប្រព័ន្ធទឹកភ្លើង',
      amount: Math.round(projectSum * 0.14),
      pct: 14,
      color: '#10B981'
    },
    {
      label: 'Materials Reserve',
      km: 'សម្ភារៈសំណង់',
      amount: Math.max(18000, extraMaterials),
      pct: 7,
      color: '#F59E0B'
    },
    {
      label: 'Design & Permits',
      km: 'ប្លង់ 3D & លិខិតអនុញ្ញាត',
      amount: Math.round(projectSum * 0.04),
      pct: 4,
      color: '#38BDF8'
    }
  ];

  const totalAmount = slices.reduce((s, item) => s + item.amount, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex flex-col justify-between">
      <div className="mb-3">
        <h3 className="text-sm font-bold text-white">ការបែងចែកថវិកាតាមប្រភេទ</h3>
        <p className="text-[11px] text-slate-400">Budget allocation by category</p>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-5 my-auto">
        <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
          <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90">
            {slices.map((slice, idx) => {
              const dash = (slice.pct / 100) * circumference;
              const gap = circumference - dash;
              const offset = -((cumulativePct / 100) * circumference);
              cumulativePct += slice.pct;
              return (
                <circle
                  key={slice.label}
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke={slice.color}
                  strokeWidth={activeSlice === idx ? 26 : 22}
                  strokeDasharray={`${dash} ${gap}`}
                  strokeDashoffset={offset}
                  onMouseEnter={() => setActiveSlice(idx)}
                  onMouseLeave={() => setActiveSlice(null)}
                  className="transition-all duration-150 cursor-pointer"
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            <span className="text-lg font-extrabold text-white font-mono tabular-nums">
              ${Math.round(totalAmount / 1000)}K
            </span>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider">Total</span>
          </div>
        </div>

        <div className="flex-1 w-full space-y-2.5">
          {slices.map((s, idx) => (
            <div
              key={s.label}
              onMouseEnter={() => setActiveSlice(idx)}
              onMouseLeave={() => setActiveSlice(null)}
              className={`flex items-center justify-between gap-2 text-xs rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                activeSlice === idx ? 'bg-slate-800/70' : ''
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                <div className="min-w-0">
                  <div className="text-slate-200 font-medium truncate">{s.label}</div>
                  <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                    ${s.amount.toLocaleString()}
                  </div>
                </div>
              </div>
              <span className="font-mono font-bold text-slate-300 tabular-nums shrink-0">{s.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProjectProgressLineChart({ projects }: { projects: ProjectItem[] }) {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const tracked = projects.slice(0, 4);
  const colors = ['#38BDF8', '#8B5CF6', '#10B981', '#F59E0B'];

  const generateSeries = (target: number, offset: number) => {
    const start = Math.max(4, Math.round(target * 0.14) - offset * 2);
    return MONTHS.map((_, idx) => {
      const ratio = idx / 11;
      const curve = Math.pow(ratio, 0.85);
      return Math.min(100, Math.round(start + (target - start) * curve));
    });
  };

  const w = 340;
  const h = 156;
  const padX = 12;
  const padY = 12;
  const innerW = w - padX * 2;
  const innerH = h - padY * 2;

  return (
    <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-bold text-white">វឌ្ឍនភាពគម្រោងតាមពេលវេលា</h3>
          <p className="text-[11px] text-slate-400">Project completion progress</p>
        </div>
        <span className="text-[11px] font-mono text-slate-400 tabular-nums">
          {hoveredMonth !== null ? MONTHS[hoveredMonth] : '0% – 100%'}
        </span>
      </div>

      <div className="flex gap-2 items-stretch">
        <div className="flex flex-col justify-between text-[10px] font-mono text-slate-500 tabular-nums py-1 text-right w-8 shrink-0">
          <span>100%</span>
          <span>75%</span>
          <span>50%</span>
          <span>25%</span>
          <span>0%</span>
        </div>

        <div className="flex-1 min-w-0">
          <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-40 overflow-visible">
            {[0, 25, 50, 75, 100].map((pct) => {
              const y = padY + innerH - (pct / 100) * innerH;
              return (
                <line
                  key={pct}
                  x1={padX}
                  x2={w - padX}
                  y1={y}
                  y2={y}
                  stroke="rgba(148,163,184,0.12)"
                  strokeWidth="1"
                />
              );
            })}

            {tracked.map((proj, pIdx) => {
              const target = Number(proj.progress ?? (85 - pIdx * 15));
              const pts = generateSeries(target, pIdx);
              const color = colors[pIdx % colors.length];
              const coords = pts.map((v, mIdx) => {
                const x = padX + (mIdx / 11) * innerW;
                const y = padY + innerH - (v / 100) * innerH;
                return { x, y, v };
              });
              const linePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
              return (
                <g key={proj.id}>
                  <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={linePoints}
                  />
                  {coords.map((c, mIdx) => (
                    <circle
                      key={mIdx}
                      cx={c.x}
                      cy={c.y}
                      r={hoveredMonth === mIdx ? 4 : 2.6}
                      fill={color}
                      onMouseEnter={() => setHoveredMonth(mIdx)}
                      onMouseLeave={() => setHoveredMonth(null)}
                      className="cursor-pointer"
                    />
                  ))}
                </g>
              );
            })}
          </svg>

          <div className="flex items-center justify-between text-[10px] text-slate-400 px-2 pt-1">
            {MONTHS.map((m, idx) => (
              <span key={m} className={hoveredMonth === idx ? 'text-sky-400 font-bold' : ''}>
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-slate-800/70 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-300">
        {tracked.map((proj, idx) => (
          <span key={proj.id} className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-0.5 rounded-full inline-block" style={{ backgroundColor: colors[idx % colors.length] }} />
            <span className="truncate max-w-[130px]">{proj.title}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
