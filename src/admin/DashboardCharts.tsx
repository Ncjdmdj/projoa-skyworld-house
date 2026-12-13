import React, { useState } from 'react';
import type { ProjectItem, FinanceRecord } from './types';
import { KhmerOrnateCard } from './KhmerTheme';

export function Sparkline({ points, color }: { points: number[]; color: string }) {
  const w = 72;
  const h = 30;
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = max - min || 1;
  const coords = points
    .map((v, i) => {
      const x = (i / Math.max(1, points.length - 1)) * (w - 6) + 3;
      const y = h - 5 - ((v - min) / range) * (h - 10);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible shrink-0" aria-hidden="true">
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: `drop-shadow(0 0 6px ${color}88)` }}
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
  const displayIdx = hoveredIdx !== null ? hoveredIdx : 0;

  return (
    <KhmerOrnateCard showFlower className="p-5">
      <div className="h-full flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm font-bold text-[#F7CE5B]">ចំណាយគម្រោងប្រចាំខែ (USD)</h3>
            <p className="text-[11px] text-slate-300 mt-0.5">Monthly project spending</p>
          </div>
          <span className="text-xs font-mono font-bold text-sky-400 tabular-nums whitespace-nowrap">
            {MONTHS[displayIdx]} : ${values[displayIdx]}K
          </span>
        </div>

        <div className="relative h-52 flex gap-3">
          <div className="flex flex-col justify-between text-[10px] font-mono text-slate-400 tabular-nums py-1 text-right w-9 shrink-0">
            {[...yTicks].reverse().map((tick, idx) => (
              <span key={idx}>{tick}K</span>
            ))}
          </div>

          <div className="flex-1 flex flex-col justify-end relative">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none py-1">
              {yTicks.map((_, idx) => (
                <div key={idx} className="w-full border-b border-[#D4A738]/15" />
              ))}
            </div>

            <div className="relative z-10 flex items-end justify-between gap-1.5 sm:gap-2 h-full pt-2 pb-1">
              {values.map((val, idx) => {
                const heightPct = Math.max(10, Math.round((val / maxVal) * 100));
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
                        className={`w-full rounded-t-full transition-all duration-150 ${
                          isActive
                            ? 'bg-gradient-to-t from-[#F59E0B] via-[#FDE047] to-[#FEF9C3] shadow-[0_0_16px_rgba(253,224,71,0.65)] scale-x-105'
                            : 'bg-gradient-to-t from-[#D97706] via-[#F5B427] to-[#FFE270] shadow-[0_0_10px_rgba(245,180,39,0.28)]'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pl-12 pt-2 text-[10px] text-slate-300 font-medium">
          {MONTHS.map((m, idx) => (
            <span key={m} className={`flex-1 text-center ${hoveredIdx === idx ? 'text-[#F7CE5B] font-bold' : ''}`}>
              {m}
            </span>
          ))}
        </div>

        <div className="mt-3 pt-3 border-t border-[#D4A738]/20 flex items-center justify-center gap-2 text-xs text-slate-200">
          <span className="w-3 h-3 rounded-sm bg-gradient-to-t from-[#D97706] to-[#FFE270] inline-block" />
          <span>Monthly Costs (USD)</span>
        </div>
      </div>
    </KhmerOrnateCard>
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
      color: '#22C55E'
    },
    {
      label: 'Renovations & MEP',
      km: 'កែលម្អ & ប្រព័ន្ធទឹកភ្លើង',
      amount: Math.round(projectSum * 0.14),
      pct: 14,
      color: '#F59E0B'
    },
    {
      label: 'Materials Reserve',
      km: 'សម្ភារៈសំណង់',
      amount: Math.max(18000, extraMaterials),
      pct: 7,
      color: '#8B5CF6'
    },
    {
      label: 'Design & Permits',
      km: 'ប្លង់ 3D & លិខិតអនុញ្ញាត',
      amount: Math.round(projectSum * 0.04),
      pct: 4,
      color: '#06B6D4'
    }
  ];

  const totalAmount = slices.reduce((s, item) => s + item.amount, 0);
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  let cumulativePct = 0;

  return (
    <KhmerOrnateCard showFlower className="p-5">
      <div className="h-full flex flex-col justify-between">
        <div className="mb-3">
          <h3 className="text-sm font-bold text-[#F7CE5B]">ការបែងចែកថវិកាតាមប្រភេទ</h3>
          <p className="text-[11px] text-slate-300 mt-0.5">Budget allocation by category</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-5 my-auto">
          <div className="relative w-40 h-40 shrink-0 flex items-center justify-center">
            <svg viewBox="0 0 150 150" className="w-full h-full -rotate-90 drop-shadow-[0_0_12px_rgba(0,0,0,0.45)]">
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
              <span className="text-[10px] text-[#F7CE5B] uppercase tracking-wider font-semibold">TOTAL</span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-2">
            {slices.map((s, idx) => (
              <div
                key={s.label}
                onMouseEnter={() => setActiveSlice(idx)}
                onMouseLeave={() => setActiveSlice(null)}
                className={`flex items-center justify-between gap-2 text-xs rounded-lg px-2 py-1 transition-colors cursor-pointer ${
                  activeSlice === idx ? 'bg-[#D4A738]/15' : ''
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                  <div className="min-w-0">
                    <div className="text-slate-100 font-medium truncate">{s.label}</div>
                    <div className="text-[10px] text-slate-400 font-mono tabular-nums">
                      ${s.amount.toLocaleString()}
                    </div>
                  </div>
                </div>
                <span className="font-mono font-bold text-[#F7CE5B] tabular-nums shrink-0">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </KhmerOrnateCard>
  );
}

export function ProjectProgressLineChart({ projects }: { projects: ProjectItem[] }) {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const tracked = projects.slice(0, 4);
  const colors = ['#38BDF8', '#A855F7', '#22C55E', '#F59E0B'];

  const generateSeries = (target: number, offset: number) => {
    const start = Math.max(6, Math.round(target * 0.14) - offset * 2);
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
    <KhmerOrnateCard showFlower flowerPosition="br" className="p-5">
      <div className="h-full flex flex-col justify-between">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm font-bold text-[#F7CE5B]">វឌ្ឍនភាពគម្រោងតាមរយៈពេល</h3>
            <p className="text-[11px] text-slate-300 mt-0.5">Project completion progress</p>
          </div>
          <span className="text-[11px] font-mono font-semibold text-slate-200 tabular-nums whitespace-nowrap">
            {hoveredMonth !== null ? MONTHS[hoveredMonth] : '6% → 100%'}
          </span>
        </div>

        <div className="flex gap-2 items-stretch">
          <div className="flex flex-col justify-between text-[10px] font-mono text-slate-400 tabular-nums py-1 text-right w-8 shrink-0">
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
                    stroke="rgba(212,167,56,0.16)"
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
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ filter: `drop-shadow(0 0 5px ${color}66)` }}
                      points={linePoints}
                    />
                    {coords.map((c, mIdx) => (
                      <circle
                        key={mIdx}
                        cx={c.x}
                        cy={c.y}
                        r={hoveredMonth === mIdx ? 4.2 : 2.8}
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

            <div className="flex items-center justify-between text-[10px] text-slate-300 px-2 pt-1">
              {MONTHS.map((m, idx) => (
                <span key={m} className={hoveredMonth === idx ? 'text-[#F7CE5B] font-bold' : ''}>
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#D4A738]/20 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-200">
          {tracked.map((proj, idx) => (
            <span key={proj.id} className="inline-flex items-center gap-1.5">
              <span className="w-3 h-0.5 rounded-full inline-block" style={{ backgroundColor: colors[idx % colors.length] }} />
              <span className="truncate max-w-[130px]">{proj.title}</span>
            </span>
          ))}
        </div>
      </div>
    </KhmerOrnateCard>
  );
}
