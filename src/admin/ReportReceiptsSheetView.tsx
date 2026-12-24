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
  formatYearMonth,
  type AccountRole,
  type ContractReportRecord,
  type ReportReceiptRecord,
  type ReportReceiptStatus
} from './types';

function fmtUsd(val: number): string {
  const n = Number(val || 0);
  const abs = Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return n < 0 ? `-$${abs}` : `$${abs}`;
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

type FilterKey =
  | 'projectCode'
  | 'customerName'
  | 'saleName'
  | 'contractWorkKh'
  | 'category'
  | 'status'
  | 'yearMonth';

const INITIAL_FILTERS: Record<FilterKey, string> = {
  projectCode: '',
  customerName: '',
  saleName: '',
  contractWorkKh: '',
  category: '',
  status: '',
  yearMonth: ''
};

export function ReportReceiptsSheetView({
  receipts,
  contracts,
  currentRole,
  onSaveReceipts,
  showToast
}: {
  receipts: ReportReceiptRecord[];
  contracts: ContractReportRecord[];
  currentRole: AccountRole;
  onSaveReceipts: (next: ReportReceiptRecord[]) => void;
  showToast: (msg: string) => void;
}) {
  const canEdit = currentRole === 'admin' || currentRole === 'manager';
  const [search, setSearch] = useState('');
  const [colFilters, setColFilters] = useState<Record<FilterKey, string>>(INITIAL_FILTERS);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formError, setFormError] = useState('');

  const nonOverheadContracts = useMemo(
    () =>
      contracts.filter(
        (c) => !c.isOverhead && !String(c.projectCode || '').toUpperCase().includes('-OH-')
      ),
    [contracts]
  );

  const contractMap = useMemo(() => {
    const map: Record<string, ContractReportRecord> = {};
    for (const c of contracts) {
      if (c.projectCode) map[c.projectCode] = c;
    }
    return map;
  }, [contracts]);

  const buildEmptyForm = (): Omit<ReportReceiptRecord, 'id'> => ({
    projectCode: nonOverheadContracts[0]?.projectCode || contracts[0]?.projectCode || '',
    amountUsd: 0,
    status: 'បានទទួល',
    receivedDate: new Date().toISOString().slice(0, 10),
    description: '',
    notes: ''
  });

  const [form, setForm] = useState<Omit<ReportReceiptRecord, 'id'>>(buildEmptyForm);

  const enriched = useMemo(
    () =>
      receipts.map((row) => {
        const linked = contractMap[row.projectCode];
        return {
          row,
          customerName: linked?.customerName || '',
          saleName: linked?.saleName || '',
          contractWorkKh: linked?.contractWorkKh || '',
          category: linked?.category || '',
          yearMonth: formatYearMonth(row.receivedDate)
        };
      }),
    [receipts, contractMap]
  );

  const filterOptions = useMemo(() => {
    const uniq = (fn: (item: (typeof enriched)[number]) => string) =>
      Array.from(new Set(enriched.map(fn).filter(Boolean))).sort((a, b) => a.localeCompare(b));
    return {
      projectCode: uniq((i) => i.row.projectCode),
      customerName: uniq((i) => i.customerName),
      saleName: uniq((i) => i.saleName),
      contractWorkKh: uniq((i) => i.contractWorkKh),
      category: uniq((i) => i.category),
      status: uniq((i) => i.row.status),
      yearMonth: uniq((i) => i.yearMonth)
    };
  }, [enriched]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enriched.filter((item) => {
      if (colFilters.projectCode && item.row.projectCode !== colFilters.projectCode) return false;
      if (colFilters.customerName && item.customerName !== colFilters.customerName) return false;
      if (colFilters.saleName && item.saleName !== colFilters.saleName) return false;
      if (colFilters.contractWorkKh && item.contractWorkKh !== colFilters.contractWorkKh)
        return false;
      if (colFilters.category && item.category !== colFilters.category) return false;
      if (colFilters.status && item.row.status !== colFilters.status) return false;
      if (colFilters.yearMonth && item.yearMonth !== colFilters.yearMonth) return false;
      if (!q) return true;
      return [
        item.row.projectCode,
        item.customerName,
        item.saleName,
        item.contractWorkKh,
        item.category,
        item.row.status,
        item.row.description,
        item.yearMonth,
        item.row.notes
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [enriched, search, colFilters]);

  const totals = useMemo(() => {
    let receivedSum = 0;
    let pendingSum = 0;
    let receivedCount = 0;
    let pendingCount = 0;
    for (const { row } of filteredRows) {
      const amt = Number(row.amountUsd || 0);
      if (row.status === 'បានទទួល') {
        receivedSum += amt;
        receivedCount += 1;
      } else {
        pendingSum += amt;
        pendingCount += 1;
      }
    }
    return {
      receivedSum: Math.round(receivedSum * 100) / 100,
      pendingSum: Math.round(pendingSum * 100) / 100,
      allSum: Math.round((receivedSum + pendingSum) * 100) / 100,
      receivedCount,
      pendingCount
    };
  }, [filteredRows]);

  const hasActiveFilters =
    Boolean(search.trim()) || Object.values(colFilters).some((v) => Boolean(v));

  const openAddForm = () => {
    setEditingId(null);
    setFormError('');
    setForm(buildEmptyForm());
    setShowForm(true);
  };

  const openEditForm = (row: ReportReceiptRecord) => {
    setEditingId(row.id);
    setFormError('');
    setForm({
      projectCode: row.projectCode,
      amountUsd: row.amountUsd,
      status: row.status,
      receivedDate: row.receivedDate,
      description: row.description,
      notes: row.notes
    });
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.projectCode.trim()) {
      setFormError('សូមជ្រើសរើស Project Code។');
      return;
    }
    if (!Number(form.amountUsd) || Number(form.amountUsd) <= 0) {
      setFormError('សូមបញ្ចូលចំនួនទឹកប្រាក់ ($) ធំជាង 0។');
      return;
    }

    const payload: Omit<ReportReceiptRecord, 'id'> = {
      projectCode: form.projectCode.trim(),
      amountUsd: Number(form.amountUsd) || 0,
      status: form.status,
      receivedDate: form.status === 'បានទទួល' ? form.receivedDate : form.receivedDate || '',
      description: form.description.trim(),
      notes: form.notes.trim()
    };

    if (editingId !== null) {
      onSaveReceipts(receipts.map((r) => (r.id === editingId ? { ...payload, id: editingId } : r)));
      showToast(`បានកែប្រែប្រតិបត្តិការទទួលប្រាក់ ${payload.projectCode}!`);
    } else {
      onSaveReceipts([...receipts, { ...payload, id: Date.now() }]);
      showToast(`បានបន្ថែមប្រតិបត្តិការទទួលប្រាក់ ${payload.projectCode}!`);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const handleDelete = (row: ReportReceiptRecord) => {
    onSaveReceipts(receipts.filter((r) => r.id !== row.id));
    showToast(`បានលុបជួរទទួលប្រាក់ ${row.projectCode}!`);
  };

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

  const previewLinked = contractMap[form.projectCode];

  return (
    <div className="space-y-4">
      {/* Header Title & Legend (matching screenshot) */}
      <div className="rounded-xl bg-[#091228] border border-[#D4A738]/65 p-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-white tracking-tight">
            បញ្ជីទទួលប្រាក់ (Construction Report)
          </h3>
          <p className="text-[11px] italic text-slate-300 mt-0.5">
            មួយជួរ = ការទទួលប្រាក់មួយលើក •{' '}
            <span className="text-sky-300 font-semibold not-italic">ពណ៌ខៀវ = វាយបញ្ចូល</span> •{' '}
            <span className="text-slate-100 font-semibold not-italic">ពណ៌ខ្មៅ/ស = រូបមន្ត</span> •
            តែ «បានទទួល» ប៉ុណ្ណោះ ដែលរាប់ចូល «ប្រាក់បានទទួល» ក្នុងបញ្ជីកិច្ចសន្យា
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              downloadCsv(
                `skyworld-payment-receipts-${new Date().toISOString().slice(0, 10)}.csv`,
                [
                  'Project Code',
                  'ឈ្មោះអតិថិជន',
                  'អ្នកលក់',
                  'Contract (ការងារ)',
                  'ប្រភេទ (Category)',
                  'ចំនួនទឹកប្រាក់ ($)',
                  'ស្ថានភាព',
                  'ថ្ងៃទទួលប្រាក់',
                  'ការពិពណ៌នា',
                  'ខែ-ឆ្នាំ',
                  'កំណត់សម្គាល់'
                ],
                filteredRows.map((item) => [
                  item.row.projectCode,
                  item.customerName,
                  item.saleName,
                  item.contractWorkKh,
                  item.category,
                  item.row.amountUsd,
                  item.row.status,
                  fmtDateDMY(item.row.receivedDate),
                  item.row.description,
                  item.yearMonth,
                  item.row.notes
                ])
              );
              showToast('បានទាញយក បញ្ជីទទួលប្រាក់ CSV!');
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
              <span>បន្ថែមការទទួលប្រាក់</span>
            </button>
          )}
        </div>
      </div>

      {/* 4 Summary KPI Cards */}
      <div className="grid grid-cols-4 gap-3">
        <div className="rounded-xl bg-[#091228] border border-emerald-500/45 p-3.5">
          <div className="text-[11px] text-emerald-300">
            សរុបបានទទួល ({totals.receivedCount} លើក)
          </div>
          <div className="text-xl font-extrabold text-emerald-400 font-mono mt-1">
            {fmtUsd(totals.receivedSum)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">រាប់ចូល «ប្រាក់បានទទួល» កិច្ចសន្យា</div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-amber-500/45 p-3.5">
          <div className="text-[11px] text-amber-300">
            មិនទាន់ទទួល ({totals.pendingCount} លើក)
          </div>
          <div className="text-xl font-extrabold text-amber-400 font-mono mt-1">
            {fmtUsd(totals.pendingSum)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">មិនទាន់រាប់ចូលបញ្ជីកិច្ចសន្យា</div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-blue-500/45 p-3.5">
          <div className="text-[11px] text-slate-400">សរុបទឹកប្រាក់ទាំងអស់</div>
          <div className="text-xl font-extrabold text-[#F7CE5B] font-mono mt-1">
            {fmtUsd(totals.allSum)}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">បានទទួល + មិនទាន់ទទួល</div>
        </div>

        <div className="rounded-xl bg-[#091228] border border-[#D4A738]/55 p-3.5">
          <div className="text-[11px] text-slate-400">ចំនួនប្រតិបត្តិការ</div>
          <div className="text-xl font-extrabold text-sky-300 font-mono mt-1">
            {filteredRows.length} ជួរ
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            ភ្ជាប់ស្វ័យប្រវត្តិជាមួយ {nonOverheadContracts.length} កិច្ចសន្យា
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
            placeholder="ស្វែងរក Project Code, អតិថិជន, អ្នកលក់, ការពិពណ៌នា..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <Filter className="w-3.5 h-3.5 text-[#F6CC54]" />
          <span>
            បង្ហាញ {filteredRows.length} / {receipts.length} ជួរ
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

      {/* Add / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-[#091228] border border-[#D4A738]/75 p-5 space-y-4 shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
            <h4 className="text-sm font-bold text-[#F7CE5B]">
              {editingId !== null
                ? `កែប្រែការទទួលប្រាក់ (${form.projectCode})`
                : 'បន្ថែមការទទួលប្រាក់ថ្មី'}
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
              <select
                value={form.projectCode}
                onChange={(e) => setForm({ ...form, projectCode: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              >
                {nonOverheadContracts.map((c) => (
                  <option key={c.id} value={c.projectCode}>
                    {c.projectCode} — {c.customerName}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ចំនួនទឹកប្រាក់ ($) *</span>
              <input
                type="number"
                step="0.01"
                value={form.amountUsd}
                onChange={(e) => setForm({ ...form, amountUsd: Number(e.target.value) })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300 font-mono"
              />
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ស្ថានភាព</span>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value as ReportReceiptStatus })
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              >
                <option value="បានទទួល">បានទទួល</option>
                <option value="មិនទាន់ទទួល">មិនទាន់ទទួល</option>
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-slate-300">ថ្ងៃទទួលប្រាក់</span>
              <input
                type="date"
                value={form.receivedDate}
                onChange={(e) => setForm({ ...form, receivedDate: e.target.value })}
                className="w-full px-2.5 py-1.5 rounded-lg bg-[#060C1D] border border-slate-700 text-sky-300"
              />
            </label>

            <label className="space-y-1 col-span-2">
              <span className="text-slate-300">ការពិពណ៌នា</span>
              <input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="ឧ. ចុះកុងត្រាដាក់សម្ភារៈ..."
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
          </div>

          {/* Live Lookup Preview */}
          <div className="rounded-lg bg-[#060C1D] border border-slate-700 px-3 py-2 flex flex-wrap items-center gap-x-6 gap-y-1 text-[11px]">
            <span className="text-slate-400">
              ឈ្មោះអតិថិជន:{' '}
              <strong className="text-slate-100">{previewLinked?.customerName || '-'}</strong>
            </span>
            <span className="text-slate-400">
              អ្នកលក់: <strong className="text-slate-100">{previewLinked?.saleName || '-'}</strong>
            </span>
            <span className="text-slate-400">
              ការងារ:{' '}
              <strong className="text-slate-100">{previewLinked?.contractWorkKh || '-'}</strong>
            </span>
            <span className="text-slate-400">
              ប្រភេទ: <strong className="text-slate-100">{previewLinked?.category || '-'}</strong>
            </span>
            <span className="text-slate-400">
              ខែ-ឆ្នាំ:{' '}
              <strong className="text-slate-100 font-mono">
                {formatYearMonth(form.receivedDate) || '-'}
              </strong>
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

      {/* 11-Column Excel-Style Table */}
      <div className="rounded-xl bg-[#091228] border border-[#D4A738]/65 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px] whitespace-nowrap border-collapse">
            <thead className="bg-[#3B66B0] text-white">
              <tr>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[128px]">
                  <div>Project Code</div>
                  {renderHeaderFilter('projectCode')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[116px]">
                  <div>ឈ្មោះអតិថិជន</div>
                  {renderHeaderFilter('customerName')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[92px]">
                  <div>អ្នកលក់</div>
                  {renderHeaderFilter('saleName')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[112px]">
                  <div>Contract (ការងារ)</div>
                  {renderHeaderFilter('contractWorkKh')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[120px]">
                  <div>ប្រភេទ (Category)</div>
                  {renderHeaderFilter('category')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top text-right min-w-[112px]">
                  <div>ចំនួនទឹកប្រាក់ ($)</div>
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[100px]">
                  <div>ស្ថានភាព</div>
                  {renderHeaderFilter('status')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top text-center min-w-[98px]">
                  <div>ថ្ងៃទទួលប្រាក់</div>
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[260px]">
                  <div>ការពិពណ៌នា</div>
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top text-center min-w-[78px]">
                  <div>ខែ-ឆ្នាំ</div>
                  {renderHeaderFilter('yearMonth')}
                </th>
                <th className="py-2 px-2.5 border-r border-white/20 align-top min-w-[120px]">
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
                    colSpan={canEdit ? 12 : 11}
                    className="py-8 text-center text-slate-400 text-xs"
                  >
                    មិនមានទិន្នន័យត្រូវនឹងការស្វែងរកទេ។
                  </td>
                </tr>
              ) : (
                filteredRows.map((item) => {
                  const isPending = item.row.status !== 'បានទទួល';
                  return (
                    <tr
                      key={item.row.id}
                      className={`transition-colors hover:bg-blue-950/35 ${
                        isPending ? 'bg-amber-500/10' : ''
                      }`}
                    >
                      <td className="py-2 px-2.5 font-mono text-sky-300 border-r border-slate-800/70">
                        {item.row.projectCode}
                      </td>
                      <td className="py-2 px-2.5 text-slate-100 border-r border-slate-800/70">
                        {item.customerName || '-'}
                      </td>
                      <td className="py-2 px-2.5 text-slate-200 border-r border-slate-800/70">
                        {item.saleName || '-'}
                      </td>
                      <td className="py-2 px-2.5 text-slate-200 border-r border-slate-800/70">
                        {item.contractWorkKh || '-'}
                      </td>
                      <td className="py-2 px-2.5 text-slate-200 border-r border-slate-800/70">
                        {item.category || '-'}
                      </td>
                      <td className="py-2 px-2.5 text-right font-mono font-semibold text-sky-300 border-r border-slate-800/70">
                        {fmtUsd(item.row.amountUsd)}
                      </td>
                      <td
                        className={`py-2 px-2.5 font-semibold border-r border-slate-800/70 ${
                          isPending ? 'text-amber-300' : 'text-sky-300'
                        }`}
                      >
                        {item.row.status}
                      </td>
                      <td className="py-2 px-2.5 text-center font-mono text-sky-300 border-r border-slate-800/70">
                        {fmtDateDMY(item.row.receivedDate)}
                      </td>
                      <td className="py-2 px-2.5 text-sky-300 border-r border-slate-800/70">
                        {item.row.description}
                      </td>
                      <td className="py-2 px-2.5 text-center font-mono text-slate-100 border-r border-slate-800/70">
                        {item.yearMonth}
                      </td>
                      <td className="py-2 px-2.5 text-sky-300 border-r border-slate-800/70">
                        {item.row.notes}
                      </td>
                      {canEdit && (
                        <td className="py-1.5 px-2 text-center">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditForm(item.row)}
                              title="កែប្រែ"
                              className="p-1 rounded bg-blue-950/35 hover:bg-blue-600/30 text-sky-300 cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(item.row)}
                              title="លុប"
                              className="p-1 rounded bg-rose-950/50 hover:bg-rose-600/30 text-rose-300 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
            <tfoot className="bg-[#060C1D] border-t-2 border-[#D4A738]/65 font-bold text-[11px]">
              <tr>
                <td colSpan={5} className="py-2.5 px-3 text-[#F7CE5B] border-r border-slate-800/70">
                  សរុបបានទទួល ({totals.receivedCount} លើក) • មិនទាន់ទទួល ({totals.pendingCount} លើក)
                </td>
                <td className="py-2.5 px-2.5 text-right font-mono text-emerald-400 border-r border-slate-800/70">
                  {fmtUsd(totals.receivedSum)}
                </td>
                <td colSpan={canEdit ? 6 : 5} className="py-2.5 px-3 text-slate-400 font-normal">
                  មិនទាន់ទទួល: <span className="font-mono text-amber-300">{fmtUsd(totals.pendingSum)}</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
