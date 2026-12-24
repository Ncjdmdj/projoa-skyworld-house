import React, { useState, useEffect } from 'react';
import {
  X,
  Search,
  CheckCircle2,
  Clock,
  Circle,
  MapPin,
  Calendar,
  Home,
  AlertCircle,
  Copy,
  Check,
  Wrench
} from 'lucide-react';
import { api } from './api';

export interface TrackedStageItem {
  id: string;
  name: string;
  enName?: string;
  status: 'រួចរាល់' | 'កំពុងធ្វើ' | 'មិនទាន់ធ្វើ';
  completionPct?: number;
  note?: string;
}

export interface TrackedHousePayload {
  trackingCode: string;
  clientName: string;
  projectType: string;
  location: string;
  budgetUsd: number;
  status: string;
  date: string;
  progressNote?: string;
  linkedHouse?: {
    houseCode: string;
    houseName: string;
    buildStatus?: string;
    zone?: string;
    lotNo?: string;
    targetEndDate?: string;
  } | null;
  progressPct: number;
  completedItems: TrackedStageItem[];
  inProgressItems: TrackedStageItem[];
  missingItems: TrackedStageItem[];
  stages: TrackedStageItem[];
}

export function HouseTrackerModal({
  open,
  initialCode = '',
  lang = 'km',
  onClose
}: {
  open: boolean;
  initialCode?: string;
  lang?: 'km' | 'en';
  onClose: () => void;
}) {
  const [codeInput, setCodeInput] = useState(initialCode);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<TrackedHousePayload | null>(null);
  const [copied, setCopied] = useState(false);

  const performLookup = async (rawCode: string) => {
    const clean = rawCode.trim().toUpperCase();
    if (!clean) {
      setError(
        lang === 'km'
          ? 'សូមបញ្ចូលលេខកូដតាមដានផ្ទះ (ឧ. SW-2026-1234)។'
          : 'Please enter your tracking code (e.g. SW-2026-1234).'
      );
      return;
    }
    setLoading(true);
    setError('');
    try {
      const result = (await api(`/track/${encodeURIComponent(clean)}`)) as TrackedHousePayload;
      setData(result);
    } catch (err) {
      setData(null);
      setError(
        (err as Error)?.message ||
          (lang === 'km'
            ? 'រកមិនឃើញលេខកូដនេះទេ។ សូមពិនិត្យម្តងទៀត។'
            : 'Tracking code not found. Please check and try again.')
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      const next = initialCode.trim().toUpperCase();
      setCodeInput(next);
      setError('');
      if (next) {
        performLookup(next);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialCode]);

  if (!open) return null;

  const handleCopy = () => {
    if (!data?.trackingCode) return;
    navigator.clipboard?.writeText(data.trackingCode).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#0D121D] border border-[#E8BE68]/55 shadow-[0_24px_70px_rgba(0,0,0,0.8)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#131B2E] via-[#0F1524] to-[#131B2E] border-b border-[#E8BE68]/30 flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold tracking-[0.18em] text-[#E8BE68] uppercase">
              {lang === 'km' ? 'តាមដានវឌ្ឍនភាពសាងសង់ផ្ទះ' : 'HOUSE CONSTRUCTION TRACKER'}
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5">
              {lang === 'km'
                ? 'ពិនិត្យមើលថាផ្ទះរបស់អ្នកសាងសង់បានអ្វីខ្លះ & ខ្វះអ្វីខ្លះ'
                : 'Check What Is Built & What Remains'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-gray-300 hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Code Search Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              performLookup(codeInput);
            }}
            className="flex flex-col sm:flex-row gap-2.5"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#E8BE68] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
                placeholder={lang === 'km' ? 'បញ្ចូលលេខកូដ ឧ. SW-2026-4829' : 'Enter code e.g. SW-2026-4829'}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#070B13] border border-[#E8BE68]/45 focus:border-[#FCE49E] text-sm font-mono font-bold text-white placeholder-gray-500 focus:outline-none uppercase tracking-wider"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FCE49E] via-[#E8BE68] to-[#C89436] text-[#090B0E] font-extrabold text-sm cursor-pointer hover:brightness-110 disabled:opacity-60 whitespace-nowrap"
            >
              {loading
                ? lang === 'km'
                  ? 'កំពុងស្វែងរក...'
                  : 'Searching...'
                : lang === 'km'
                ? 'ពិនិត្យមើល'
                : 'Track House'}
            </button>
          </form>

          {error && (
            <div className="rounded-xl bg-rose-950/50 border border-rose-500/45 px-4 py-3 text-xs text-rose-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {!data && !error && !loading && (
            <div className="rounded-xl bg-white/[0.03] border border-white/10 p-6 text-center space-y-2">
              <Home className="w-9 h-9 text-[#E8BE68] mx-auto opacity-80" />
              <p className="text-sm font-semibold text-gray-200">
                {lang === 'km'
                  ? 'បញ្ចូលលេខកូដដែលអ្នកទទួលបានក្រោយស្នើសុំ Quote'
                  : 'Enter the tracking code you received after submitting a Quote'}
              </p>
              <p className="text-xs text-gray-400">
                {lang === 'km'
                  ? 'ប្រព័ន្ធនឹងបង្ហាញពីវឌ្ឍនភាពផ្ទះ ការងារដែលសាងសង់រួច និងផ្នែកដែលនៅខ្វះ។'
                  : 'See your live construction progress, completed milestones, and remaining items.'}
              </p>
            </div>
          )}

          {data && (
            <div className="space-y-4">
              {/* Summary Header Card */}
              <div className="rounded-xl bg-[#070B13] border border-[#E8BE68]/40 p-4 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-base font-extrabold text-[#FCE49E] tracking-wider">
                        {data.trackingCode}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="px-2 py-0.5 rounded-md bg-white/[0.07] hover:bg-white/[0.15] text-[10px] font-semibold text-gray-200 inline-flex items-center gap-1 cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3 text-[#E8BE68]" />
                        )}
                        <span>{copied ? 'Copied' : lang === 'km' ? 'ចម្លង' : 'Copy'}</span>
                      </button>
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/40 text-amber-300 text-[10px] font-bold">
                        {data.status}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-white mt-1.5">
                      {data.clientName} — {data.projectType || 'House Project'}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400 mt-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#E8BE68]" />
                        {data.location || '-'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-[#E8BE68]" />
                        {data.date || '-'}
                      </span>
                      {data.linkedHouse && (
                        <span className="inline-flex items-center gap-1 text-sky-300 font-mono font-semibold">
                          <Home className="w-3.5 h-3.5" />
                          {data.linkedHouse.houseCode} ({data.linkedHouse.houseName})
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] text-gray-400 uppercase tracking-wider">
                      {lang === 'km' ? 'វឌ្ឍនភាពសរុប' : 'Progress'}
                    </div>
                    <div className="text-2xl font-extrabold font-mono text-[#FCE49E]">
                      {data.progressPct}%
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C89436] via-[#F2C652] to-emerald-400 transition-all duration-300"
                    style={{ width: `${data.progressPct}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="text-emerald-400 font-semibold">
                    {lang === 'km'
                      ? `✅ សាងសង់រួច: ${data.completedItems.length}`
                      : `✅ Completed: ${data.completedItems.length}`}
                  </span>
                  <span className="text-amber-300 font-semibold">
                    {lang === 'km'
                      ? `🔧 កំពុងធ្វើ: ${data.inProgressItems.length}`
                      : `🔧 In Progress: ${data.inProgressItems.length}`}
                  </span>
                  <span className="text-gray-300 font-semibold">
                    {lang === 'km'
                      ? `⏳ នៅខ្វះសរុប: ${data.missingItems.length}`
                      : `⏳ Remaining: ${data.missingItems.length}`}
                  </span>
                </div>
              </div>

              {/* Engineer Note */}
              {data.progressNote && (
                <div className="rounded-xl bg-[#131E33] border border-[#E8BE68]/35 px-4 py-3 text-xs text-gray-200 flex items-start gap-2.5">
                  <Wrench className="w-4 h-4 text-[#E8BE68] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#FCE49E] mb-0.5">
                      {lang === 'km' ? 'កំណត់ចំណាំពីក្រុមវិស្វករ៖' : 'Engineer Update:'}
                    </div>
                    <div>{data.progressNote}</div>
                  </div>
                </div>
              )}

              {/* Split: Built vs Still Missing */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Completed */}
                <div className="rounded-xl bg-emerald-950/25 border border-emerald-500/35 p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {lang === 'km'
                        ? `បានសាងសង់រួច (${data.completedItems.length})`
                        : `Completed (${data.completedItems.length})`}
                    </span>
                  </div>
                  {data.completedItems.length === 0 ? (
                    <div className="text-xs text-gray-400 italic py-2">
                      {lang === 'km'
                        ? 'មិនទាន់មានដំណាក់កាលបានបញ្ចប់នៅឡើយទេ។'
                        : 'No completed stages yet.'}
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {data.completedItems.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-lg bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-xs"
                        >
                          <div className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <div className="min-w-0">
                              <div className="font-semibold text-white">{item.name}</div>
                              {item.enName && (
                                <div className="text-[10px] text-emerald-200/80">{item.enName}</div>
                              )}
                              {item.note && (
                                <div className="text-[10px] text-gray-300 mt-0.5">{item.note}</div>
                              )}
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Still Missing / Remaining */}
                <div className="rounded-xl bg-amber-950/20 border border-amber-500/35 p-4 space-y-2.5">
                  <div className="text-xs font-extrabold text-amber-300 flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>
                      {lang === 'km'
                        ? `នៅខ្វះ / មិនទាន់ធ្វើរួច (${data.missingItems.length})`
                        : `Remaining / Missing (${data.missingItems.length})`}
                    </span>
                  </div>
                  {data.missingItems.length === 0 ? (
                    <div className="text-xs text-emerald-300 font-semibold py-2">
                      {lang === 'km'
                        ? '🎉 អបអរសាទរ! ការសាងសង់បានបញ្ចប់ ១០០% ហើយ។'
                        : '🎉 Congratulations! Construction is 100% complete.'}
                    </div>
                  ) : (
                    <ul className="space-y-2">
                      {data.missingItems.map((item) => {
                        const isInProg = item.status === 'កំពុងធ្វើ';
                        return (
                          <li
                            key={item.id}
                            className={`rounded-lg px-3 py-2 text-xs border ${
                              isInProg
                                ? 'bg-amber-500/15 border-amber-400/35'
                                : 'bg-white/[0.03] border-white/10'
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              {isInProg ? (
                                <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                              ) : (
                                <Circle className="w-3.5 h-3.5 text-gray-500 shrink-0 mt-0.5" />
                              )}
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-semibold text-gray-100">{item.name}</span>
                                  <span
                                    className={`text-[10px] font-bold whitespace-nowrap ${
                                      isInProg ? 'text-amber-300' : 'text-gray-400'
                                    }`}
                                  >
                                    {item.status}
                                  </span>
                                </div>
                                {item.enName && (
                                  <div className="text-[10px] text-gray-400">{item.enName}</div>
                                )}
                                {item.note && (
                                  <div className="text-[10px] text-gray-300 mt-0.5">{item.note}</div>
                                )}
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
