import React, { useMemo, useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Search,
  FileSpreadsheet,
  Printer,
  RotateCcw,
  X,
  Save,
  Filter
} from 'lucide-react';
import {
  computeContractReportRow,
  sumReceivedByProjectCode,
  type AccountRole,
  type ContractReportRecord,
  type ContractReportStatus,
  type ReportReceiptRecord
} from './types';

function fmtCurrencyOrDash(val: number | null | undefined): string {
  if (val === null || val === undefined) return '';
  const n = Number(val);
  if (!Number.isFinite(n) || Math.abs(n) < 0.005) return '-';
  const abs = Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return n < 0 ? `-$${abs}` : `$${abs}`;
}

function fmtSizeOrBlank(val: number | ''): string {
  if (val === '' || val === null || val === undefined) return '';
  const n = Number(val);
  if (!Number.isFinite(n)) return '';
  return n.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function fmtDateDMY(iso: string): string {
  if (!iso) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}-${m[2]}-${m[1]}`;
}

function downloadCsv(filename: string, headers: string[], rows: (string | number)[][]) {
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))];
  const blob = new Blob(['\uFEFF' + lines.join('\n')], {
    type: 'text/csv;charset=utf-8;'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const EMPTY_FORM: Omit<ContractReportRecord, 'id'> = {
  projectCode: '',
  customerCode: '',
  customerName: '',
  constructionCode: '',
  workNameEn: '',
  contractWorkKh: '',
  category: 'ហេដ្ឋារចនាសម្ព័ន្ធ',
  saleName: '',
  unit: 'ម៉ែត',
  qty: 1,
  unitSize: '',
  contractValueUsd: 0,
  receivedUsd: 0,
  commissionUsd: 0,
  commissionPaidUsd: 0,
  constructionCostUsd: 0,
  contractDate: new Date().toISOString().slice(0, 10),
  etdDate: '',
  endDate: '',
  status: 'កំពុងសាង',
  contractType: 'អតិថិជនខាងក្រៅ',
  isOverhead: false,
  notes: ''
};

type FilterKey =
  | 'projectCode'
  | 'customerCode'
  | 'constructionCode'
  | 'workNameEn'
  | 'contractWorkKh'
  | 'category'
  | 'saleName'
  | 'unit'
  | 'status'
  | 'contractType';

const INITIAL_FILTERS: Record<FilterKey, string> = {
  projectCode: '',
  customerCode: '',
  constructionCode: '',
  workNameEn: '',
  contractWorkKh: '',
  category: '',
  saleName: '',
  unit: '',
  status: '',
  contractType: ''
};

export function ContractReportSheetView({
  records,
  receipts,
  currentRole,
  onSaveRecords,
  showToast
}: {
  records: ContractReportRecord[];
  receipts?: ReportReceiptRecord[];
  currentRole: AccountRole;
  onSaveRecords: (next: ContractReportRecord[]) => void;
  showToast: (msg: string) => void;
}) {
  const canEdit = currentRole === 'admin' || currentRole === 'manager';
  const [search, setSearch] = useState('');
  const [colFilters, setColFilters] = useState<Record<FilterKey, string>>(INITIAL_FILTERS);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formError, setFormError] = useState('');
  const [form, setForm] = useState<Omit<ContractReportRecord, 'id'>>(EMPTY_FORM);

  const receivedByCode = useMemo(
    () => (receipts && receipts.length > 0 ? sumReceivedByProjectCode(receipts) : {}),
    [receipts]
  );

  const codesWithReceipts = useMemo(() => {
    const s = new Set<string>();
    for (const r of receipts || []) {
      if (r.projectCode) s.add(r.projectCode);
    }
    return s;
  }, [receipts]);

  const enriched = useMemo(
    () =>
      records.map((raw) => {
        const hasLinkedReceipts = codesWithReceipts.has(raw.projectCode);
        const row = hasLinkedReceipts
          ? { ...raw, receivedUsd: receivedByCode[raw.projectCode] ?? 0 }
          : raw;
        return { row, calc: computeContractReportRow(row), hasLinkedReceipts };
      }),
    [records, codesWithReceipts, receivedByCode]
  );

  const filterOptions = useMemo(() => {
    const uniq = (key: FilterKey) =>
      Array.from(
        new Set(
          records
            .map((r) => String(r[key] || '').trim())
            .filter(Boolean)
        )
      ).sort((a, b) => a.localeCompare(b));
    return {
      projectCode: uniq('projectCode'),
      customerCode: uniq('customerCode'),
      constructionCode: uniq('constructionCode'),
      workNameEn: uniq('workNameEn'),
      contractWorkKh: uniq('contractWorkKh'),
      category: uniq('category'),
      saleName: uniq('saleName'),
      unit: uniq('unit'),
      status: uniq('status'),
      contractType: uniq('contractType')
    };
  }, [records]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enriched.filter(({ row }) => {
      for (const k of Object.keys(INITIAL_FILTERS) as FilterKey[]) {
        if (colFilters[k] && String(row[k] || '') !== colFilters[k]) return false;
      }
      if (!q) return true;
      return [
        row.projectCode,
        row.customerCode,
        row.customerName,
        row.constructionCode,
        row.workNameEn,
        row.contractWorkKh,
        row.category,
        row.saleName,
        row.unit,
        row.status,
        row.contractType,
        row.notes
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [enriched, search, colFilters]);

  const totals = useMemo(() => {
    let contractValue = 0;
    let received = 0;
    let balance = 0;
    let commission = 0;
    let commissionPaid = 0;
    let commissionBalance = 0;
    let constructionCost = 0;
    let overheadCost = 0;
    let grossProfit = 0;
    let contractCount = 0;

    for (const { row, calc } of filteredRows) {
      if (calc.isOverhead) {
        overheadCost += Number(row.constructionCostUsd || 0);
        continue;
      }
      contractCount += 1;
      contractValue += Number(row.contractValueUsd || 0);
      received += Number(row.receivedUsd || 0);
      balance += calc.balanceUsd;
      commission += Number(row.commissionUsd || 0);
      commissionPaid += Number(row.commissionPaidUsd || 0);
      commissionBalance += calc.commissionBalanceUsd;
      constructionCost += Number(row.constructionCostUsd || 0);
      grossProfit += calc.grossProfitUsd ?? 0;
    }

    const grossMarginPct =
      contractValue > 0 ? Math.round((grossProfit / contractValue) * 1000) / 10 : 0;

    return {
      contractCount,
      contractValue,
      received,
      balance,
      commission,
      commissionPaid,
      commissionBalance,
      constructionCost,
      overheadCost,
      grossProfit,
      grossMarginPct
    };
  }, [filteredRows]);

  const hasActiveFilters =
    Boolean(search.trim()) || Object.values(colFilters).some((v) => Boolean(v));

  const nextCodes = () => {
    let maxInf = 0;
    let maxCus = 0;
    for (const r of records) {
      const mP = /^PRJ-2026-INF-(\d+)$/i.exec(r.projectCode);
      if (mP) maxInf = Math.max(maxInf, Number(mP[1]));
      const mC = /^CUS-(\d+)$/i.exec(r.customerCode);
      if (mC) maxCus = Math.max(maxCus, Number(mC[1]));
    }
    return {
      projectCode: `PRJ-2026-INF-${String(maxInf + 1).padStart(3, '0')}`,
      customerCode: `CUS-${String(maxCus + 1).padStart(4, '0')}`
    };
  };

  const openAddForm = () => {
    const codes = nextCodes();
    setEditingId(null);
    setFormError('');
    setForm({
      ...EMPTY_FORM,
      projectCode: codes.projectCode,
      customerCode: codes.customerCode
    });
    setShowForm(true);
  };

  const openEditForm = (row: ContractReportRecord) => {
    setEditingId(row.id);
    setFormError('');
    setForm({
      projectCode: row.projectCode,
      customerCode: row.customerCode,
      customerName: row.customerName,
      constructionCode: row.constructionCode,
      workNameEn: row.workNameEn,
      contractWorkKh: row.contractWorkKh,
      category: row.category,
      saleName: row.saleName,
      unit: row.unit,
      qty: row.qty,
      unitSize: row.unitSize,
      contractValueUsd: row.contractValueUsd,
      receivedUsd: row.receivedUsd,
      commissionUsd: row.commissionUsd,
      commissionPaidUsd: row.commissionPaidUsd,
      constructionCostUsd: row.constructionCostUsd,
      contractDate: row.contractDate,
      etdDate: row.etdDate,
      endDate: row.endDate,
      status: row.status,
      contractType: row.contractType,
      isOverhead: Boolean(row.isOverhead),
      notes: row.notes
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.projectCode.trim() || !form.customerName.trim()) {
      setFormError('សូមបញ្ចូល Project Code និង ឈ្មោះអតិថិជន។');
      return;
    }

    const payload: Omit<ContractReportRecord, 'id'> = {
      ...form,
      projectCode: form.projectCode.trim(),
      customerCode: form.customerCode.trim(),
      customerName: form.customerName.trim(),
      constructionCode: form.constructionCode.trim(),
      workNameEn: form.workNameEn.trim(),
      contractWorkKh: form.contractWorkKh.trim(),
      category: form.category.trim(),
      saleName: form.saleName.trim(),
      unit: form.unit.trim(),
      qty: form.qty === '' ? '' : Number(form.qty) || 0,
      unitSize: form.unitSize === '' ? '' : Number(form.unitSize) || 0,
      contractValueUsd: Number(form.contractValueUsd) || 0,
      receivedUsd: Number(form.receivedUsd) || 0,
      commissionUsd: Number(form.commissionUsd) || 0,
      commissionPaidUsd: Number(form.commissionPaidUsd) || 0,
      constructionCostUsd: Number(form.constructionCostUsd) || 0,
      contractType: form.contractType.trim(),
      isOverhead: Boolean(form.isOverhead),
      notes: form.notes.trim()
    };

    if (editingId !== null) {
      const next = records.map((r) => (r.id === editingId ? { ...payload, id: editingId } : r));
      onSaveRecords(next);
      showToast(`បានកែប្រែកិច្ចសន្យា ${payload.projectCode}!`);
    } else {
      const next = [...records, { ...payload, id: Date.now() }];
      onSaveRecords(next);
      showToast(`បានបន្ថែមកិច្ចសន្យា ${payload.projectCode} ថ្មី!`);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (row: ContractReportRecord) => {
    onSaveRecords(records.filter((r) => r.id !== row.id));
    showToast(`បានលុបជួរ ${row.projectCode}!`);
  };

  const previewCalc = computeContractReportRow({ ...form, id: 0 });

  const renderHeaderFilter = (key: FilterKey) => (
    <select
      value={colFilters[key]}
      onChange={(e) => setColFilters((prev) => ({ ...prev, [key]: e.target.value }))}
      aria-label={`Filter ${key}`}
      className="mt-1.5 w-full min-w-[44px] h-5 px-1 rounded bg-white text-[#1E293B] border border-slate-300 text-[10px] font-medium focus:outline-none cursor-pointer"
    >
      <option value="">All</option>
      {filterOptions[key].map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );

  return (
    <div className="space-y-4">
      {/* Header Title & Legend (matching screenshot) */}
      <div className="rounded-xl bg-[#091228] border border-[#D4A738]/65 p-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-white tracking-tight">
            បញ្ជីកិច្ចសន្យា (Construction Report)
          </h3>
          <p className="text-[11px] italic text-slate-300 mt-0.5">
            កិច្ចសន្យាមួយជួរ (តាម Sale Income) •{' '}
            <span className="text-sky-300 font-semibold not-italic">ពណ៌ខៀវ = វាយបញ្ចូល</span> •{' '}
            <span className="text-slate-100 font-semibold not-italic">ពណ៌ខ្មៅ/ស = រូបមន្ត</span> •
            ប្រាក់បានទទួល បូកពី «បញ្ជីទទួលប្រាក់» • ចំណាយសំណង់ បូកពី «បញ្ជីចំណាយ» • សរុប មិនរាប់
            «ចំណាយប្រតិបត្តិការ (Overhead)»
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              downloadCsv(
                `skyworld-construction-report-${new Date().toISOString().slice(0, 10)}.csv`,
                [
                  'Project Code (លេខគម្រោង)',
                  'កូដអតិថិជន',
                  'ឈ្មោះអតិថិជន',
                  'កូដសំណង់',
                  'ឈ្មោះការងារ (EN)',
                  'Contract (ការងារ)',
                  'ប្រភេទ (Category)',
                  'អ្នកលក់ (Sale Name)',
                  'ឯកតា',
                  'ចំនួន (QTY)',
                  'ទំហំ (Unit Size)',
                  'តម្លៃកិច្ចសន្យា ($)',
                  'ប្រាក់បានទទួល ($)',
                  'ប្រាក់នៅសល់ ($)',
                  'កម្រៃជើងសារ ($)',
                  'កម្រៃបានបង់ ($)',
                  'កម្រៃនៅសល់ ($)',
                  'ចំណាយសំណង់ ($)',
                  'ប្រាក់ចំណេញដុល ($)',
                  '% ចំណេញដុល',
                  'ថ្ងៃចុះកិច្ចសន្យា',
                  'ETD (ថ្ងៃគ្រោងបញ្ចប់)',
                  'End Date (ថ្ងៃបញ្ចប់ពិត)',
                  'ចំនួនថ្ងៃ',
                  'ស្ថានភាព',
                  'ប្រភេទកិច្ចសន្យា',
                  'កំណត់សម្គាល់'
                ],
                filteredRows.map(({ row, calc }) => [
                  row.projectCode,
                  row.customerCode,
                  row.customerName,
                  row.constructionCode,
                  row.workNameEn,
                  row.contractWorkKh,
                  row.category,
                  row.saleName,
                  row.unit,
                  row.qty,
                  row.unitSize,
                  row.contractValueUsd || 0,
                  row.receivedUsd || 0,
                  calc.balanceUsd,
                  row.commissionUsd || 0,
                  row.commissionPaidUsd || 0,
                  calc.commissionBalanceUsd,
                  row.constructionCostUsd || 0,
                  calc.grossProfitUsd ?? '',
                  calc.grossMarginPct !== null ? `${calc.grossMarginPct.toFixed(1)}%` : '',
                  fmtDateDMY(row.contractDate),
                  fmtDateDMY(row.etdDate),
                  fmtDateDMY(row.endDate),
                  calc.durationDays ?? '',
                  row.status,
                  row.contractType,
                  row.notes
                ])
              );
              showToast('បានទាញយក បញ្ជីកិច្ចសន្យា (Construction Report) CSV!');
            }}
            className="px-3 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/45 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>បោះពុម្ព</span>
          </button>

          {canEdit && (
            <button
              type="button"
              onClick={openAddForm}
              className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shadow-[0_4px_12px_rgba(245,184,46,0.28)]"
            >
              <Plus className="w-4 h-4" />
              <span>បន្ថែមកិច្ចសន្យា</span>
            </button>
          )}
        </div>
      </div>

      {/* 5 Summary KPI Cards (excluding Overhead) */}
      <div className="grid grid-cols-5 gap-3">
        <div className="rounded-xl bg-[#091228] border border-blue-500/45 p-3.5">
          <div className="text-[11px] text-slate-400">
            តម្លៃកិច្ចសន្យាសរុប ({totals.contractCount})
          </div>
          <div className="text-xl font-extrabold text-[#F7CE5B] font-mono mt-1">
            {fmtCurrencyOrDash(totals.contractValue)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">មិនរាប់ Overhead</div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-emerald-500/45 p-3.5">
          <div className="text-[11px] text-emerald-300">ប្រាក់បានទទួលសរុប</div>
          <div className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
            {fmtCurrencyOrDash(totals.received)}
          </div>
          <div className="text-[10px] text-amber-300 mt-0.5">
            នៅសល់: {fmtCurrencyOrDash(totals.balance)}
          </div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-amber-500/45 p-3.5">
          <div className="text-[11px] text-amber-300">ចំណាយសំណង់សរុប</div>
          <div className="text-xl font-extrabold text-amber-400 font-mono mt-1">
            {fmtCurrencyOrDash(totals.constructionCost)}
          </div>
          <div className="text-[10px] text-rose-300 mt-0.5">
            Overhead: {fmtCurrencyOrDash(totals.overheadCost)}
          </div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-emerald-400/60 p-3.5">
          <div className="text-[11px] text-[#F9D66B]">ប្រាក់ចំណេញដុល</div>
          <div className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
            {fmtCurrencyOrDash(totals.grossProfit)}
          </div>
          <div className="text-[10px] text-slate-300 mt-0.5">
            % ចំណេញដុល: {totals.grossMarginPct.toFixed(1)}%
          </div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-[#D4A738]/55 p-3.5">
          <div className="text-[11px] text-slate-400">កម្រៃជើងសារសរុប</div>
          <div className="text-xl font-extrabold text-sky-300 font-mono mt-1">
            {fmtCurrencyOrDash(totals.commission)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            បានបង់: {fmtCurrencyOrDash(totals.commissionPaid)}
          </div>
        </div>
      </div>

      {/* Search & Reset Filters Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ស្វែងរក Project Code, កូដអតិថិជន, ឈ្មោះ, ការងារ, អ្នកលក់..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Filter className="w-3.5 h-3.5 text-[#F6CC54]" />
          <span>
            បង្ហាញ {filteredRows.length} / {records.length} ជួរ
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setColFilters(INITIAL_FILTERS);
              }}
              className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>សម្អាតតម្រង</span>
            </button>
          )}
        </div>
      </div>

      {/* Add / Edit Modal Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-[#091228] border border-[#D4A738]/75 p-5 space-y-4 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h4 className="text-sm font-bold text-[#F7CE5B]">
              {editingId !== null
                ? `កែប្រែកិច្ចសន្យា (${form.projectCode})`
                : 'បន្ថែមជួរកិច្ចសន្យាថ្មី (Construction Report)'}
            </h4>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {formError && (
            <div className="px-3 py-2 rounded-lg bg-rose-950/60 border border-rose-500/50 text-rose-300 text-xs">
              {formError}
            </div>
          )}

          <div className="grid grid-cols-4 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-slate-300">Project Code *</span>
              <input
                value={form.projectCode}
                onChange={(e) => setForm({ ...form, projectCode: e.target.value })}
                placeholder="PRJ-2026-INF-005"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">កូដអតិថិជន</span>
              <input
                value={form.customerCode}
                onChange={(e) => setForm({ ...form, customerCode: e.target.value })}
                placeholder="CUS-0007"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ឈ្មោះអតិថិជន *</span>
              <input
                value={form.customerName}
                onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">កូដសំណង់</span>
              <input
                value={form.constructionCode}
                onChange={(e) => setForm({ ...form, constructionCode: e.target.value })}
                placeholder="PRJ-INF-001"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ឈ្មោះការងារ (EN)</span>
              <input
                value={form.workNameEn}
                onChange={(e) => setForm({ ...form, workNameEn: e.target.value })}
                placeholder="Wall / Gate / Rent House"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">Contract (ការងារ)</span>
              <input
                value={form.contractWorkKh}
                onChange={(e) => setForm({ ...form, contractWorkKh: e.target.value })}
                placeholder="របងជញ្ជាំង"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ប្រភេទ (Category)</span>
              <input
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                placeholder="ហេដ្ឋារចនាសម្ព័ន្ធ"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">អ្នកលក់ (Sale Name)</span>
              <input
                value={form.saleName}
                onChange={(e) => setForm({ ...form, saleName: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ឯកតា</span>
              <input
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
                placeholder="ម៉ែត / បន្ទប់"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ចំនួន (QTY)</span>
              <input
                type="number"
                step="any"
                value={form.qty}
                onChange={(e) =>
                  setForm({ ...form, qty: e.target.value === '' ? '' : Number(e.target.value) })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ទំហំ (Unit Size)</span>
              <input
                type="number"
                step="any"
                value={form.unitSize}
                onChange={(e) =>
                  setForm({
                    ...form,
                    unitSize: e.target.value === '' ? '' : Number(e.target.value)
                  })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">តម្លៃកិច្ចសន្យា ($)</span>
              <input
                type="number"
                step="0.01"
                value={form.contractValueUsd}
                onChange={(e) => setForm({ ...form, contractValueUsd: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ប្រាក់បានទទួល ($)</span>
              <input
                type="number"
                step="0.01"
                value={form.receivedUsd}
                onChange={(e) => setForm({ ...form, receivedUsd: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-emerald-400 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">កម្រៃជើងសារ ($)</span>
              <input
                type="number"
                step="0.01"
                value={form.commissionUsd}
                onChange={(e) => setForm({ ...form, commissionUsd: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">កម្រៃបានបង់ ($)</span>
              <input
                type="number"
                step="0.01"
                value={form.commissionPaidUsd}
                onChange={(e) => setForm({ ...form, commissionPaidUsd: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ចំណាយសំណង់ ($)</span>
              <input
                type="number"
                step="0.01"
                value={form.constructionCostUsd}
                onChange={(e) => setForm({ ...form, constructionCostUsd: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-amber-300 font-mono"
              />
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ថ្ងៃចុះកិច្ចសន្យា</span>
              <input
                type="date"
                value={form.contractDate}
                onChange={(e) => setForm({ ...form, contractDate: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ETD (ថ្ងៃគ្រោងបញ្ចប់)</span>
              <input
                type="date"
                value={form.etdDate}
                onChange={(e) => setForm({ ...form, etdDate: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">End Date (ថ្ងៃបញ្ចប់ពិត)</span>
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>
            <label className="space-y-1">
              <span className="text-slate-300">ស្ថានភាព</span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as ContractReportStatus })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              >
                <option value="កំពុងសាង">កំពុងសាង</option>
                <option value="បញ្ចប់">បញ្ចប់</option>
                <option value="ផ្អាក">ផ្អាក</option>
                <option value="">(ទទេ)</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ប្រភេទកិច្ចសន្យា</span>
              <input
                value={form.contractType}
                onChange={(e) => setForm({ ...form, contractType: e.target.value })}
                placeholder="អតិថិជនខាងក្រៅ"
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>
            <label className="space-y-1 col-span-2">
              <span className="text-slate-300">កំណត់សម្គាល់</span>
              <input
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-white"
              />
            </label>
            <label className="flex items-center gap-2 pt-5 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(form.isOverhead)}
                onChange={(e) => setForm({ ...form, isOverhead: e.target.checked })}
                className="w-4 h-4 accent-amber-500"
              />
              <span className="text-amber-300 font-semibold">ជាចំណាយប្រតិបត្តិការ (Overhead)</span>
            </label>
          </div>

          {/* Live Formula Preview Strip */}
          <div className="rounded-lg bg-[#060C1D] border border-slate-700 px-3 py-2 flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px] font-mono">
            <span className="text-slate-400">
              ប្រាក់នៅសល់:{' '}
              <strong className="text-slate-100">{fmtCurrencyOrDash(previewCalc.balanceUsd)}</strong>
            </span>
            <span className="text-slate-400">
              កម្រៃនៅសល់:{' '}
              <strong className="text-slate-100">
                {fmtCurrencyOrDash(previewCalc.commissionBalanceUsd)}
              </strong>
            </span>
            <span className="text-slate-400">
              ប្រាក់ចំណេញដុល:{' '}
              <strong className="text-emerald-400">
                {previewCalc.grossProfitUsd !== null
                  ? fmtCurrencyOrDash(previewCalc.grossProfitUsd)
                  : '-'}
              </strong>
            </span>
            <span className="text-slate-400">
              % ចំណេញដុល:{' '}
              <strong className="text-emerald-400">
                {previewCalc.grossMarginPct !== null
                  ? `${previewCalc.grossMarginPct.toFixed(1)}%`
                  : '-'}
              </strong>
            </span>
            <span className="text-slate-400">
              ចំនួនថ្ងៃ:{' '}
              <strong className="text-slate-100">{previewCalc.durationDays ?? '-'}</strong>
            </span>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
            >
              បោះបង់
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{editingId !== null ? 'រក្សាទុកការកែប្រែ' : 'បន្ថែមចូលតារាង'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Full 27-Column Excel-Style Table */}
      <div className="rounded-xl bg-[#091228] border border-[#D4A738]/65 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] whitespace-nowrap border-collapse">
            <thead className="bg-[#3B66B0] text-white">
              <tr>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[130px]">
                  <div>Project Code (លេខគម្រោង)</div>
                  {renderHeaderFilter('projectCode')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[88px]">
                  <div>កូដអតិថិជន</div>
                  {renderHeaderFilter('customerCode')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[120px]">
                  <div>ឈ្មោះអតិថិជន</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[100px]">
                  <div>កូដសំណង់</div>
                  {renderHeaderFilter('constructionCode')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[92px]">
                  <div>ឈ្មោះការងារ (EN)</div>
                  {renderHeaderFilter('workNameEn')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[130px]">
                  <div>Contract (ការងារ)</div>
                  {renderHeaderFilter('contractWorkKh')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[125px]">
                  <div>ប្រភេទ (Category)</div>
                  {renderHeaderFilter('category')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[98px]">
                  <div>អ្នកលក់ (Sale Name)</div>
                  {renderHeaderFilter('saleName')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[70px]">
                  <div>ឯកតា</div>
                  {renderHeaderFilter('unit')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[66px]">
                  <div>ចំនួន (QTY)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[84px]">
                  <div>ទំហំ (Unit Size)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[105px]">
                  <div>តម្លៃកិច្ចសន្យា ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[105px]">
                  <div>ប្រាក់បានទទួល ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[100px]">
                  <div>ប្រាក់នៅសល់ ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[96px]">
                  <div>កម្រៃជើងសារ ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[96px]">
                  <div>កម្រៃបានបង់ ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[96px]">
                  <div>កម្រៃនៅសល់ ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[104px]">
                  <div>ចំណាយសំណង់ ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[104px]">
                  <div>ប្រាក់ចំណេញដុល ($)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-right min-w-[82px]">
                  <div>% ចំណេញដុល</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-center min-w-[95px]">
                  <div>ថ្ងៃចុះកិច្ចសន្យា</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-center min-w-[95px]">
                  <div>ETD (ថ្ងៃគ្រោងបញ្ចប់)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-center min-w-[95px]">
                  <div>End Date (ថ្ងៃបញ្ចប់ពិត)</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-center min-w-[70px]">
                  <div>ចំនួនថ្ងៃ</div>
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top text-center min-w-[84px]">
                  <div>ស្ថានភាព</div>
                  {renderHeaderFilter('status')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[110px]">
                  <div>ប្រភេទកិច្ចសន្យា</div>
                  {renderHeaderFilter('contractType')}
                </th>
                <th className="py-2 px-2 border-r border-white/20 align-top min-w-[160px]">
                  <div>កំណត់សម្គាល់</div>
                </th>
                {canEdit && (
                  <th className="py-2 px-2 align-top text-center min-w-[72px]">
                    <div>សកម្មភាព</div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={canEdit ? 28 : 27}
                    className="py-8 text-center text-slate-400 text-xs"
                  >
                    មិនមានទិន្នន័យត្រូវនឹងការស្វែងរកទេ។
                  </td>
                </tr>
              ) : (
                filteredRows.map(({ row, calc }) => (
                  <tr
                    key={row.id}
                    className={`transition-colors hover:bg-blue-950/35 ${
                      calc.isOverhead ? 'bg-amber-500/10' : ''
                    }`}
                  >
                    <td className="py-2 px-2 font-mono text-sky-300 border-r border-slate-800/70">
                      {row.projectCode}
                    </td>
                    <td className="py-2 px-2 font-mono text-sky-300 border-r border-slate-800/70">
                      {row.customerCode}
                    </td>
                    <td className="py-2 px-2 text-slate-100 border-r border-slate-800/70">
                      {row.customerName}
                    </td>
                    <td className="py-2 px-2 font-mono text-sky-300 border-r border-slate-800/70">
                      {row.constructionCode}
                    </td>
                    <td className="py-2 px-2 text-slate-200 border-r border-slate-800/70">
                      {row.workNameEn}
                    </td>
                    <td className="py-2 px-2 text-sky-300 border-r border-slate-800/70">
                      {row.contractWorkKh}
                    </td>
                    <td className="py-2 px-2 text-slate-200 border-r border-slate-800/70">
                      {row.category}
                    </td>
                    <td className="py-2 px-2 text-sky-300 border-r border-slate-800/70">
                      {row.saleName}
                    </td>
                    <td className="py-2 px-2 text-sky-300 border-r border-slate-800/70">
                      {row.unit}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                      {row.qty === '' ? '' : row.qty}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                      {fmtSizeOrBlank(row.unitSize)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                      {fmtCurrencyOrDash(row.contractValueUsd)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-100 border-r border-slate-800/70">
                      {fmtCurrencyOrDash(row.receivedUsd)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-100 border-r border-slate-800/70">
                      {fmtCurrencyOrDash(calc.balanceUsd)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                      {row.commissionUsd ? fmtCurrencyOrDash(row.commissionUsd) : calc.isOverhead ? '-' : ''}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                      {row.commissionPaidUsd
                        ? fmtCurrencyOrDash(row.commissionPaidUsd)
                        : calc.isOverhead
                        ? '-'
                        : ''}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-100 border-r border-slate-800/70">
                      {fmtCurrencyOrDash(calc.commissionBalanceUsd)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-100 border-r border-slate-800/70">
                      {fmtCurrencyOrDash(row.constructionCostUsd)}
                    </td>
                    <td className="py-2 px-2 text-right font-mono font-semibold text-slate-100 border-r border-slate-800/70">
                      {calc.grossProfitUsd !== null ? fmtCurrencyOrDash(calc.grossProfitUsd) : ''}
                    </td>
                    <td className="py-2 px-2 text-right font-mono text-slate-100 border-r border-slate-800/70">
                      {calc.grossMarginPct !== null ? `${calc.grossMarginPct.toFixed(1)}%` : ''}
                    </td>
                    <td className="py-2 px-2 text-center font-mono text-sky-300 border-r border-slate-800/70">
                      {fmtDateDMY(row.contractDate)}
                    </td>
                    <td className="py-2 px-2 text-center font-mono text-sky-300 border-r border-slate-800/70">
                      {fmtDateDMY(row.etdDate)}
                    </td>
                    <td className="py-2 px-2 text-center font-mono text-sky-300 border-r border-slate-800/70">
                      {fmtDateDMY(row.endDate)}
                    </td>
                    <td className="py-2 px-2 text-center font-mono text-slate-100 border-r border-slate-800/70">
                      {calc.durationDays !== null ? calc.durationDays : ''}
                    </td>
                    <td className="py-2 px-2 text-center text-sky-300 font-semibold border-r border-slate-800/70">
                      {row.status}
                    </td>
                    <td className="py-2 px-2 text-sky-300 border-r border-slate-800/70">
                      {row.contractType}
                    </td>
                    <td className="py-2 px-2 text-sky-300 border-r border-slate-800/70">
                      {row.notes}
                    </td>
                    {canEdit && (
                      <td className="py-1.5 px-2 text-center">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditForm(row)}
                            title="កែប្រែ"
                            className="p-1 rounded bg-blue-950/35 hover:bg-blue-600/30 text-sky-300 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(row)}
                            title="លុប"
                            className="p-1 rounded bg-rose-950/50 hover:bg-rose-600/30 text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
            <tfoot className="bg-[#060C1D] border-t-2 border-[#D4A738]/65 font-bold text-[11px]">
              <tr>
                <td colSpan={11} className="py-2.5 px-3 text-[#F7CE5B] border-r border-slate-800/70">
                  សរុប ({totals.contractCount} កិច្ចសន្យា — មិនរាប់ចំណាយប្រតិបត្តិការ Overhead)
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-white border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.contractValue)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-emerald-400 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.received)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-amber-300 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.balance)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.commission)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-sky-300 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.commissionPaid)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-slate-200 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.commissionBalance)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-amber-300 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.constructionCost)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-emerald-400 border-r border-slate-800/70">
                  {fmtCurrencyOrDash(totals.grossProfit)}
                </td>
                <td className="py-2.5 px-2 text-right font-mono text-emerald-400 border-r border-slate-800/70">
                  {totals.grossMarginPct.toFixed(1)}%
                </td>
                <td colSpan={canEdit ? 8 : 7} className="py-2.5 px-3 text-slate-400 font-normal">
                  Overhead ដាច់ដោយឡែក: {fmtCurrencyOrDash(totals.overheadCost)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
