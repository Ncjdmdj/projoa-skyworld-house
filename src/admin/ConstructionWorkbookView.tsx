import React, { useMemo, useState } from 'react';
import {
  Building2,
  Users,
  FileText,
  Receipt,
  Wrench,
  BarChart3,
  Plus,
  Edit3,
  Trash2,
  Search,
  FileSpreadsheet,
  Printer,
  CheckCircle2,
  AlertTriangle,
  X,
  Calculator,
  Calendar,
  ArrowRight,
  Sparkles,
  Layers
} from 'lucide-react';
import { KhmerOrnateCard } from './KhmerTheme';
import { CustomersView } from './ManagementViews';
import { ContractReportSheetView } from './ContractReportSheetView';
import { ReportReceiptsSheetView } from './ReportReceiptsSheetView';
import {
  buildStandardTasksForHouse,
  computeContractMetrics,
  computeHouseMetrics,
  type AccountRole,
  type ConstructionExpenseCat,
  type ConstructionExpenseRecord,
  type ConstructionTaskRecord,
  type ConstructionTaskStatus,
  type ContractPaymentRecord,
  type ContractPaymentType,
  type ContractRecord,
  type ContractReportRecord,
  type ReportReceiptRecord,
  type ContractStatus,
  type CustomerRecord,
  type EmployeeRecord,
  type HouseBuildStatus,
  type HouseSaleStatus,
  type HouseUnitRecord,
  type ProjectItem
} from './types';

type WorkbookSheet =
  | 'summary'
  | 'contract_report'
  | 'report_receipts'
  | 'houses'
  | 'customers'
  | 'contracts'
  | 'payments'
  | 'costs';

function fmtUsd(amount: number): string {
  const n = Number(amount || 0);
  const abs = Math.abs(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return n < 0 ? `-$${abs}` : `$${abs}`;
}

function nextPrefixedCode(codes: string[], prefix: string, minStart = 1): string {
  let maxNum = 0;
  const re = new RegExp(`^${prefix}-(\\d+)$`, 'i');
  for (const c of codes) {
    const m = String(c || '').trim().match(re);
    if (m) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n > maxNum) maxNum = n;
    }
  }
  const next = Math.max(maxNum + 1, minStart);
  return `${prefix}-${String(next).padStart(4, '0')}`;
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

const EXPENSE_CATEGORIES: ConstructionExpenseCat[] = [
  'សម្ភារៈ (Materials)',
  'ពលកម្ម/ជាង (Labor)',
  'ដឹកជញ្ជូន (Transport)',
  'គ្រឿងចក្រ/ម៉ាស៊ីន (Machinery)',
  'រដ្ឋបាល/ផ្សេងៗ (Other)'
];

const PAYMENT_TYPES: ContractPaymentType[] = [
  'ប្រាក់កក់ (Deposit)',
  'បង់តាមដំណាក់កាល (Installment)',
  'បង់ផ្តាច់ (Final Payment)'
];

export function ConstructionWorkbookView({
  houses,
  customers,
  contracts,
  contractReports,
  reportReceipts,
  contractPayments,
  constructionExpenses,
  constructionTasks,
  projects,
  employees,
  currentUserName,
  currentRole,
  onSaveHouses,
  onSaveCustomers,
  onSaveContracts,
  onSaveContractReports,
  onSaveReportReceipts,
  onSavePayments,
  onSaveExpenses,
  onSaveTasks,
  showToast
}: {
  houses: HouseUnitRecord[];
  customers: CustomerRecord[];
  contracts: ContractRecord[];
  contractReports: ContractReportRecord[];
  reportReceipts: ReportReceiptRecord[];
  contractPayments: ContractPaymentRecord[];
  constructionExpenses: ConstructionExpenseRecord[];
  constructionTasks: ConstructionTaskRecord[];
  projects: ProjectItem[];
  employees: EmployeeRecord[];
  currentUserName: string;
  currentRole: AccountRole;
  onSaveHouses: (next: HouseUnitRecord[]) => void;
  onSaveCustomers: (next: CustomerRecord[]) => void;
  onSaveContracts: (next: ContractRecord[]) => void;
  onSaveContractReports: (next: ContractReportRecord[]) => void;
  onSaveReportReceipts: (next: ReportReceiptRecord[]) => void;
  onSavePayments: (next: ContractPaymentRecord[]) => void;
  onSaveExpenses: (next: ConstructionExpenseRecord[]) => void;
  onSaveTasks: (next: ConstructionTaskRecord[]) => void;
  showToast: (msg: string) => void;
}) {
  const canEditFinance = currentRole === 'admin' || currentRole === 'manager';
  const [activeSheet, setActiveSheet] = useState<WorkbookSheet>('summary');

  // Shared filters
  const [houseSearch, setHouseSearch] = useState('');
  const [houseStatusFilter, setHouseStatusFilter] = useState('All');
  const [contractSearch, setContractSearch] = useState('');
  const [paymentContractFilter, setPaymentContractFilter] = useState('All');
  const [costHouseFilter, setCostHouseFilter] = useState('All');
  const [costSubTab, setCostSubTab] = useState<'expenses' | 'tasks'>('expenses');

  // House Form
  const [showHouseForm, setShowHouseForm] = useState(false);
  const [editingHouseId, setEditingHouseId] = useState<number | null>(null);
  const [houseFormError, setHouseFormError] = useState('');
  const buildEmptyHouseForm = (): Omit<HouseUnitRecord, 'id'> => ({
    houseCode: nextPrefixedCode(houses.map((h) => h.houseCode), 'HSE', houses.length + 1),
    houseName: '',
    houseType: 'វីឡាទោល',
    zone: 'Zone A',
    street: 'ផ្លូវ ១២ម៉ែត្រ',
    lotNo: '',
    landSize: '10m x 20m',
    houseSize: '8m x 14m',
    areaSqm: 220,
    floors: 2,
    bedrooms: 3,
    bathrooms: 4,
    ratePerSqm: 240,
    estimatedBuildCost: 52800,
    sellingPriceUsd: 85000,
    siteEngineer: employees[0]?.name || 'ចាន់ សុខា',
    buildStatus: 'មិនទាន់សាងសង់',
    saleStatus: 'ទំនេរ',
    progressPct: 0,
    startDate: new Date().toISOString().slice(0, 10),
    targetEndDate: '2027-06-30',
    notes: ''
  });
  const [houseForm, setHouseForm] = useState<Omit<HouseUnitRecord, 'id'>>(buildEmptyHouseForm);

  // Contract Form
  const [showContractForm, setShowContractForm] = useState(false);
  const [editingContractId, setEditingContractId] = useState<number | null>(null);
  const [contractFormError, setContractFormError] = useState('');
  const [autoRecordDeposit, setAutoRecordDeposit] = useState(true);
  const buildEmptyContractForm = (): Omit<ContractRecord, 'id'> => {
    const firstAvailableHouse = houses.find((h) => h.saleStatus === 'ទំនេរ') || houses[0];
    return {
      contractCode: nextPrefixedCode(
        contracts.map((c) => c.contractCode),
        'CTR',
        contracts.length + 1
      ),
      contractDate: new Date().toISOString().slice(0, 10),
      customerCode: customers[0]?.customerCode || 'CUS-0001',
      houseCode: firstAvailableHouse?.houseCode || 'HSE-0001',
      contractPriceUsd: Number(firstAvailableHouse?.sellingPriceUsd || 85000),
      discountUsd: 0,
      depositUsd: 10000,
      installmentMonths: 12,
      salesperson: 'អ៊ុក សារុន',
      status: 'កំពុងដំណើរការ',
      notes: ''
    };
  };
  const [contractForm, setContractForm] = useState<Omit<ContractRecord, 'id'>>(
    buildEmptyContractForm
  );

  // Payment Form
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState<number | null>(null);
  const [paymentFormError, setPaymentFormError] = useState('');
  const buildEmptyPaymentForm = (targetCtr?: string): Omit<ContractPaymentRecord, 'id'> => {
    const ctrCode = targetCtr || contracts[0]?.contractCode || '';
    const countForCtr = contractPayments.filter((p) => p.contractCode === ctrCode).length;
    return {
      receiptNo: nextPrefixedCode(
        contractPayments.map((p) => p.receiptNo),
        'RCP',
        contractPayments.length + 1
      ),
      paymentDate: new Date().toISOString().slice(0, 10),
      contractCode: ctrCode,
      paymentType: countForCtr === 0 ? 'ប្រាក់កក់ (Deposit)' : 'បង់តាមដំណាក់កាល (Installment)',
      installmentNo: countForCtr + 1,
      amountUsd: 10000,
      method: 'ABA Bank',
      receivedBy: currentUserName || 'Skyworld Admin',
      notes: ''
    };
  };
  const [paymentForm, setPaymentForm] = useState<Omit<ContractPaymentRecord, 'id'>>(() =>
    buildEmptyPaymentForm()
  );

  // Schedule / Invoice Preview Modal
  const [scheduleContract, setScheduleContract] = useState<ContractRecord | null>(null);

  // Expense Form
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [editingExpenseId, setEditingExpenseId] = useState<number | null>(null);
  const buildEmptyExpenseForm = (): Omit<ConstructionExpenseRecord, 'id'> => ({
    expenseCode: nextPrefixedCode(
      constructionExpenses.map((e) => e.expenseCode),
      'EXP',
      constructionExpenses.length + 1
    ),
    date: new Date().toISOString().slice(0, 10),
    houseCode: houses[0]?.houseCode || 'HSE-0001',
    category: 'សម្ភារៈ (Materials)',
    description: '',
    qty: 1,
    unit: 'កញ្ចប់',
    unitPriceUsd: 0,
    vendorOrWorker: '',
    paidStatus: 'បានទូទាត់',
    notes: ''
  });
  const [expenseForm, setExpenseForm] = useState<Omit<ConstructionExpenseRecord, 'id'>>(
    buildEmptyExpenseForm
  );

  // Task Form
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState<number | null>(null);
  const buildEmptyTaskForm = (): Omit<ConstructionTaskRecord, 'id'> => ({
    taskCode: nextPrefixedCode(
      constructionTasks.map((t) => t.taskCode),
      'TSK',
      constructionTasks.length + 1
    ),
    houseCode: houses[0]?.houseCode || 'HSE-0001',
    phaseName: '',
    assignedTeam: 'ក្រុមជាងការដ្ឋាន',
    budgetUsd: 5000,
    actualCostUsd: 0,
    completionPct: 0,
    status: 'មិនទាន់ធ្វើ',
    dueDate: new Date().toISOString().slice(0, 10),
    notes: ''
  });
  const [taskForm, setTaskForm] = useState<Omit<ConstructionTaskRecord, 'id'>>(buildEmptyTaskForm);

  // Computed Workbook Metrics
  const houseRows = useMemo(
    () =>
      houses.map((h) => ({
        house: h,
        metrics: computeHouseMetrics(
          h,
          contracts,
          contractPayments,
          constructionExpenses,
          constructionTasks,
          customers
        )
      })),
    [houses, contracts, contractPayments, constructionExpenses, constructionTasks, customers]
  );

  const contractRows = useMemo(
    () =>
      contracts.map((c) => ({
        contract: c,
        metrics: computeContractMetrics(c, contractPayments, customers, houses)
      })),
    [contracts, contractPayments, customers, houses]
  );

  const summaryTotals = useMemo(() => {
    const activeContracts = contractRows.filter((r) => r.contract.status !== 'បោះបង់');
    const totalContractNet = activeContracts.reduce((s, r) => s + r.metrics.netPriceUsd, 0);
    const totalPaid = activeContracts.reduce((s, r) => s + r.metrics.totalPaidUsd, 0);
    const totalRemaining = Math.max(0, totalContractNet - totalPaid);
    const totalConstructionCost = constructionExpenses.reduce(
      (s, e) => s + Number(e.qty || 0) * Number(e.unitPriceUsd || 0),
      0
    );
    const totalHouseSellingValue = houses.reduce((s, h) => s + Number(h.sellingPriceUsd || 0), 0);
    const revenueBase = totalContractNet > 0 ? totalContractNet : totalHouseSellingValue;
    const netProfit = revenueBase - totalConstructionCost;
    const collectionPct =
      totalContractNet > 0 ? Math.round((totalPaid / totalContractNet) * 1000) / 10 : 0;
    const soldOrReservedHouses = houses.filter((h) => h.saleStatus !== 'ទំនេរ').length;
    const availableHouses = houses.filter((h) => h.saleStatus === 'ទំនេរ').length;
    const avgProgress =
      houseRows.length > 0
        ? Math.round(houseRows.reduce((s, r) => s + r.metrics.autoProgressPct, 0) / houseRows.length)
        : 0;

    // Salesperson Leaderboard
    const salesMap = new Map<string, { count: number; netUsd: number; paidUsd: number }>();
    for (const r of activeContracts) {
      const sp = (r.contract.salesperson || 'មិនទាន់កំណត់').trim() || 'មិនទាន់កំណត់';
      const cur = salesMap.get(sp) || { count: 0, netUsd: 0, paidUsd: 0 };
      cur.count += 1;
      cur.netUsd += r.metrics.netPriceUsd;
      cur.paidUsd += r.metrics.totalPaidUsd;
      salesMap.set(sp, cur);
    }

    return {
      totalHouses: houses.length,
      soldOrReservedHouses,
      availableHouses,
      activeContractsCount: activeContracts.length,
      totalContractNet,
      totalPaid,
      totalRemaining,
      totalConstructionCost,
      netProfit,
      collectionPct,
      avgProgress,
      salesLeaderboard: Array.from(salesMap.entries()).map(([name, val]) => ({ name, ...val }))
    };
  }, [houses, houseRows, contractRows, constructionExpenses]);

  // Filtered Houses
  const filteredHouses = houseRows.filter(({ house, metrics }) => {
    const matchStatus =
      houseStatusFilter === 'All' ||
      house.buildStatus === houseStatusFilter ||
      house.saleStatus === houseStatusFilter;
    const q = houseSearch.trim().toLowerCase();
    const matchQ =
      !q ||
      house.houseCode.toLowerCase().includes(q) ||
      house.houseName.toLowerCase().includes(q) ||
      house.lotNo.toLowerCase().includes(q) ||
      house.zone.toLowerCase().includes(q) ||
      house.siteEngineer.toLowerCase().includes(q) ||
      (metrics.linkedCustomer?.name || '').toLowerCase().includes(q) ||
      (metrics.linkedCustomer?.customerCode || '').toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  // Filtered Contracts
  const filteredContracts = contractRows.filter(({ contract, metrics }) => {
    const q = contractSearch.trim().toLowerCase();
    return (
      !q ||
      contract.contractCode.toLowerCase().includes(q) ||
      contract.customerCode.toLowerCase().includes(q) ||
      contract.houseCode.toLowerCase().includes(q) ||
      (metrics.customer?.name || '').toLowerCase().includes(q) ||
      (metrics.house?.houseName || '').toLowerCase().includes(q) ||
      contract.salesperson.toLowerCase().includes(q)
    );
  });

  // Filtered Payments
  const filteredPayments = contractPayments.filter(
    (p) => paymentContractFilter === 'All' || p.contractCode === paymentContractFilter
  );

  // Filtered Expenses & Tasks
  const filteredExpenses = constructionExpenses.filter(
    (e) => costHouseFilter === 'All' || e.houseCode === costHouseFilter
  );
  const filteredTasks = constructionTasks.filter(
    (t) => costHouseFilter === 'All' || t.houseCode === costHouseFilter
  );

  // Handlers: Houses
  const handleSaveHouseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHouseFormError('');
    const code = houseForm.houseCode.trim().toUpperCase();
    if (!code || !houseForm.houseName.trim()) {
      setHouseFormError('សូមបញ្ចូលកូដផ្ទះ និងឈ្មោះម៉ូដែលផ្ទះ!');
      return;
    }
    const dup = houses.some((h) => h.id !== editingHouseId && h.houseCode.toUpperCase() === code);
    if (dup) {
      setHouseFormError(`កូដផ្ទះ ${code} មានរួចហើយ! កូដផ្ទះនីមួយៗមិនត្រូវស្ទួនទេ។`);
      return;
    }
    const payload: Omit<HouseUnitRecord, 'id'> = {
      ...houseForm,
      houseCode: code,
      estimatedBuildCost:
        Number(houseForm.estimatedBuildCost) ||
        Math.round(Number(houseForm.areaSqm || 0) * Number(houseForm.ratePerSqm || 0))
    };
    if (editingHouseId !== null) {
      onSaveHouses(houses.map((h) => (h.id === editingHouseId ? { ...payload, id: editingHouseId } : h)));
      showToast(`បានកែប្រែព័ត៌មានផ្ទះ ${code}!`);
    } else {
      onSaveHouses([{ ...payload, id: Date.now() }, ...houses]);
      showToast(`បានបន្ថែមផ្ទះថ្មីកូដ ${code}!`);
    }
    setShowHouseForm(false);
    setEditingHouseId(null);
  };

  // Handlers: Contracts
  const handleSaveContractSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContractFormError('');
    const code = contractForm.contractCode.trim().toUpperCase();
    if (!code || !contractForm.customerCode || !contractForm.houseCode) {
      setContractFormError('សូមបញ្ចូលលេខកិច្ចសន្យា កូដអតិថិជន និងកូដផ្ទះ!');
      return;
    }
    const dup = contracts.some(
      (c) => c.id !== editingContractId && c.contractCode.toUpperCase() === code
    );
    if (dup) {
      setContractFormError(`លេខកិច្ចសន្យា ${code} មានរួចហើយ! មិនត្រូវស្ទួនទេ។`);
      return;
    }
    const payload: Omit<ContractRecord, 'id'> = {
      ...contractForm,
      contractCode: code
    };
    if (editingContractId !== null) {
      onSaveContracts(
        contracts.map((c) => (c.id === editingContractId ? { ...payload, id: editingContractId } : c))
      );
      showToast(`បានកែប្រែកិច្ចសន្យា ${code}!`);
    } else {
      onSaveContracts([{ ...payload, id: Date.now() }, ...contracts]);
      // Auto update house saleStatus to Sold/Reserved
      onSaveHouses(
        houses.map((h) =>
          h.houseCode === payload.houseCode
            ? { ...h, saleStatus: payload.status === 'បោះបង់' ? 'ទំនេរ' : 'បានលក់' }
            : h
        )
      );
      // Optionally create initial deposit receipt
      if (autoRecordDeposit && Number(payload.depositUsd) > 0) {
        const rcpCode = nextPrefixedCode(
          contractPayments.map((p) => p.receiptNo),
          'RCP',
          contractPayments.length + 1
        );
        const newPayment: ContractPaymentRecord = {
          id: Date.now() + 1,
          receiptNo: rcpCode,
          paymentDate: payload.contractDate,
          contractCode: code,
          paymentType: 'ប្រាក់កក់ (Deposit)',
          installmentNo: 1,
          amountUsd: Number(payload.depositUsd),
          method: 'ABA Bank',
          receivedBy: currentUserName || 'Skyworld Admin',
          notes: `ប្រាក់កក់ស្វ័យប្រវត្តិសម្រាប់ ${code} (${payload.houseCode})`
        };
        onSavePayments([newPayment, ...contractPayments]);
      }
      showToast(`បានបង្កើតកិច្ចសន្យា ${code} និងភ្ជាប់អតិថិជន + ផ្ទះដោយជោគជ័យ!`);
    }
    setShowContractForm(false);
    setEditingContractId(null);
  };

  // Handlers: Payments
  const handleSavePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentFormError('');
    const rcp = paymentForm.receiptNo.trim().toUpperCase();
    if (!rcp || !paymentForm.contractCode || Number(paymentForm.amountUsd) <= 0) {
      setPaymentFormError('សូមបញ្ចូលលេខវិក្កយបត្រ កិច្ចសន្យា និងចំនួនទឹកប្រាក់ > 0!');
      return;
    }
    const dup = contractPayments.some(
      (p) => p.id !== editingPaymentId && p.receiptNo.toUpperCase() === rcp
    );
    if (dup) {
      setPaymentFormError(`លេខវិក្កយបត្រ ${rcp} មានរួចហើយ!`);
      return;
    }
    const payload: Omit<ContractPaymentRecord, 'id'> = { ...paymentForm, receiptNo: rcp };
    if (editingPaymentId !== null) {
      onSavePayments(
        contractPayments.map((p) =>
          p.id === editingPaymentId ? { ...payload, id: editingPaymentId } : p
        )
      );
      showToast(`បានកែប្រែវិក្កយបត្រ ${rcp}!`);
    } else {
      onSavePayments([{ ...payload, id: Date.now() }, ...contractPayments]);
      showToast(`បានកត់ត្រាការបង់ប្រាក់ ${rcp} (${fmtUsd(payload.amountUsd)})!`);
    }
    setShowPaymentForm(false);
    setEditingPaymentId(null);
  };

  // Handlers: Expenses
  const handleSaveExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code =
      expenseForm.expenseCode.trim().toUpperCase() ||
      nextPrefixedCode(
        constructionExpenses.map((x) => x.expenseCode),
        'EXP',
        constructionExpenses.length + 1
      );
    if (!expenseForm.description.trim() || !expenseForm.houseCode) return;
    const payload = { ...expenseForm, expenseCode: code };
    if (editingExpenseId !== null) {
      onSaveExpenses(
        constructionExpenses.map((x) =>
          x.id === editingExpenseId ? { ...payload, id: editingExpenseId } : x
        )
      );
      showToast(`បានកែប្រែចំណាយ ${code}!`);
    } else {
      onSaveExpenses([{ ...payload, id: Date.now() }, ...constructionExpenses]);
      showToast(`បានកត់ត្រាចំណាយសាងសង់ ${code}!`);
    }
    setShowExpenseForm(false);
    setEditingExpenseId(null);
  };

  // Handlers: Tasks
  const handleSaveTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code =
      taskForm.taskCode.trim().toUpperCase() ||
      nextPrefixedCode(
        constructionTasks.map((t) => t.taskCode),
        'TSK',
        constructionTasks.length + 1
      );
    if (!taskForm.phaseName.trim() || !taskForm.houseCode) return;
    const payload = { ...taskForm, taskCode: code };
    if (editingTaskId !== null) {
      onSaveTasks(
        constructionTasks.map((t) => (t.id === editingTaskId ? { ...payload, id: editingTaskId } : t))
      );
      showToast(`បានកែប្រែការងារ ${code}!`);
    } else {
      onSaveTasks([{ ...payload, id: Date.now() }, ...constructionTasks]);
      showToast(`បានបន្ថែមការងារសាងសង់ ${code}!`);
    }
    setShowTaskForm(false);
    setEditingTaskId(null);
  };

  const handleGenerate6PhasesForHouse = (h: HouseUnitRecord) => {
    const existingCount = constructionTasks.filter((t) => t.houseCode === h.houseCode).length;
    if (existingCount > 0) {
      showToast(`ផ្ទះ ${h.houseCode} មានបញ្ជីការងារចំនួន ${existingCount} រួចហើយ!`);
      setCostHouseFilter(h.houseCode);
      setCostSubTab('tasks');
      setActiveSheet('costs');
      return;
    }
    const generated = buildStandardTasksForHouse(
      h.houseCode,
      h.estimatedBuildCost || h.areaSqm * h.ratePerSqm,
      constructionTasks
    );
    onSaveTasks([...generated, ...constructionTasks]);
    setCostHouseFilter(h.houseCode);
    setCostSubTab('tasks');
    setActiveSheet('costs');
    showToast(`បានបង្កើតការងារសាងសង់ ៦ ដំណាក់កាលសម្រាប់ ${h.houseCode}!`);
  };

  const handleStartContractForHouse = (h: HouseUnitRecord) => {
    setEditingContractId(null);
    setContractFormError('');
    setContractForm({
      ...buildEmptyContractForm(),
      houseCode: h.houseCode,
      contractPriceUsd: Number(h.sellingPriceUsd || 0)
    });
    setShowContractForm(true);
    setActiveSheet('contracts');
  };

  const handleQuickAddPaymentForContract = (c: ContractRecord) => {
    setEditingPaymentId(null);
    setPaymentFormError('');
    setPaymentForm(buildEmptyPaymentForm(c.contractCode));
    setShowPaymentForm(true);
    setPaymentContractFilter(c.contractCode);
    setActiveSheet('payments');
  };

  const sheetTabs: {
    id: WorkbookSheet;
    label: string;
    en: string;
    count?: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'summary', label: 'របាយការណ៍សរុប', en: 'Construction Report', icon: BarChart3 },
    {
      id: 'contract_report',
      label: 'បញ្ជីកិច្ចសន្យា (Report)',
      en: 'Construction Report Sheet',
      count: contractReports.length,
      icon: FileSpreadsheet
    },
    {
      id: 'report_receipts',
      label: 'បញ្ជីទទួលប្រាក់ (Report)',
      en: 'Payment Receipts Sheet',
      count: reportReceipts.length,
      icon: Receipt
    },
    { id: 'houses', label: 'បញ្ជីផ្ទះ', en: 'Houses (HSE)', count: houses.length, icon: Building2 },
    { id: 'customers', label: 'បញ្ជីអតិថិជន', en: 'Customers (CUS)', count: customers.length, icon: Users },
    { id: 'contracts', label: 'បញ្ជីកិច្ចសន្យា', en: 'Contracts (CTR)', count: contracts.length, icon: FileText },
    { id: 'payments', label: 'ការបង់ប្រាក់', en: 'Payments (RCP)', count: contractPayments.length, icon: Receipt },
    {
      id: 'costs',
      label: 'ចំណាយ & ការងារ',
      en: 'Costs & Tasks',
      count: constructionExpenses.length,
      icon: Wrench
    }
  ];

  return (
    <div className="space-y-5">
      {/* Top Workbook Header */}
      <KhmerOrnateCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#F7CE5B] uppercase tracking-wider">
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>SKYWORLD CONSTRUCTION WORKBOOK SYSTEM (CONSTRUCTION.XLSX)</span>
            </div>
            <h2 className="text-xl font-extrabold text-white mt-0.5">
              ប្រព័ន្ធគ្រប់គ្រងផ្ទះ អតិថិជន កិច្ចសន្យា និងចំណាយសាងសង់ស្វ័យប្រវត្តិ
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              ផ្ទះនីមួយៗមានកូដផ្ទាល់ខ្លួន (<span className="font-mono text-sky-300">HSE-xxxx</span>) •
              អតិថិជន (<span className="font-mono text-sky-300">CUS-xxxx</span>) • កិច្ចសន្យា (
              <span className="font-mono text-sky-300">CTR-xxxx</span>) • វិក្កយបត្រ (
              <span className="font-mono text-sky-300">RCP-xxxx</span>) — តម្លៃ ប្រាក់នៅសល់ ចំណាយ និងចំណេញគណនាស្វ័យប្រវត្តិ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                downloadCsv(
                  `skyworld-construction-summary-${new Date().toISOString().slice(0, 10)}.csv`,
                  [
                    'កូដផ្ទះ',
                    'ឈ្មោះផ្ទះ',
                    'ប្រភេទ',
                    'ឡូត៍/ផ្លូវ',
                    'ផ្ទៃក្រឡា (m2)',
                    'កូដអតិថិជន',
                    'ឈ្មោះអតិថិជន',
                    'លេខកិច្ចសន្យា',
                    'តម្លៃកិច្ចសន្យា ($)',
                    'បានទទួល ($)',
                    'នៅសល់ ($)',
                    'ចំណាយសាងសង់ ($)',
                    'ចំណេញសុទ្ធ ($)',
                    'វឌ្ឍនភាព (%)',
                    'ស្ថានភាពសាងសង់',
                    'ស្ថានភាពលក់'
                  ],
                  houseRows.map(({ house, metrics }) => [
                    house.houseCode,
                    house.houseName,
                    house.houseType,
                    `${house.lotNo} ${house.street}`.trim(),
                    house.areaSqm,
                    metrics.linkedCustomer?.customerCode || '-',
                    metrics.linkedCustomer?.name || '-',
                    metrics.activeContract?.contractCode || '-',
                    metrics.contractValueUsd || house.sellingPriceUsd,
                    metrics.totalPaidUsd,
                    metrics.remainingUsd,
                    metrics.totalExpenseUsd,
                    metrics.netProfitUsd,
                    `${metrics.autoProgressPct}%`,
                    house.buildStatus,
                    house.saleStatus
                  ])
                );
                showToast('បានទាញយករបាយការណ៍សរុប (Excel/CSV)!');
              }}
              className="px-3.5 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/45 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export របាយការណ៍សរុប (CSV)</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>បោះពុម្ព</span>
            </button>
          </div>
        </div>

        {/* Excel-Style Sheet Switcher Tabs */}
        <div className="mt-4 pt-3 border-t border-[#D4A738]/25 flex flex-wrap items-center gap-2">
          {sheetTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeSheet === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSheet(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer border ${
                  active
                    ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] border-[#FCE494] font-extrabold shadow-[0_4px_14px_rgba(245,184,46,0.3)]'
                    : 'bg-[#060C1D] hover:bg-[#0D1936] text-slate-200 border-slate-700/80'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                      active ? 'bg-[#091022]/20 text-[#091022]' : 'bg-slate-800 text-[#F7CE5B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </KhmerOrnateCard>

      {/* ====================================================================
          SHEET 1B: CONSTRUCTION REPORT CONTRACT SHEET (27 Columns)
         ==================================================================== */}
      {activeSheet === 'contract_report' && (
        <ContractReportSheetView
          records={contractReports}
          receipts={reportReceipts}
          currentRole={currentRole}
          onSaveRecords={onSaveContractReports}
          showToast={showToast}
        />
      )}

      {/* ====================================================================
          SHEET 1C: PAYMENT RECEIPTS REPORT SHEET (11 Columns)
         ==================================================================== */}
      {activeSheet === 'report_receipts' && (
        <ReportReceiptsSheetView
          receipts={reportReceipts}
          contracts={contractReports}
          currentRole={currentRole}
          onSaveReceipts={onSaveReportReceipts}
          showToast={showToast}
        />
      )}

      {/* ====================================================================
          SHEET 1: SUMMARY REPORT (របាយការណ៍សរុប)
         ==================================================================== */}
      {activeSheet === 'summary' && (
        <div className="space-y-5">
          {/* 5 KPI Summary Cards */}
          <div className="grid grid-cols-5 gap-3.5">
            <div className="rounded-xl bg-[#091228] border border-[#D4A738]/55 p-4">
              <div className="text-[11px] text-slate-400">ផ្ទះសរុប (Houses)</div>
              <div className="text-2xl font-extrabold text-white font-mono mt-1">
                {summaryTotals.totalHouses} ខ្នង
              </div>
              <div className="text-[11px] text-sky-300 mt-1">
                លក់/កក់: {summaryTotals.soldOrReservedHouses} · ទំនេរ: {summaryTotals.availableHouses}
              </div>
            </div>

            <div className="rounded-xl bg-[#091228] border border-blue-500/45 p-4">
              <div className="text-[11px] text-slate-400">តម្លៃកិច្ចសន្យាសរុប ({summaryTotals.activeContractsCount})</div>
              <div className="text-2xl font-extrabold text-[#F7CE5B] font-mono mt-1">
                {fmtUsd(summaryTotals.totalContractNet)}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                គណនាពី Sheet កិច្ចសន្យា
              </div>
            </div>

            <div className="rounded-xl bg-[#091228] border border-emerald-500/45 p-4">
              <div className="text-[11px] text-emerald-300">ប្រាក់បានទទួល ({summaryTotals.collectionPct}%)</div>
              <div className="text-2xl font-extrabold text-emerald-400 font-mono mt-1">
                {fmtUsd(summaryTotals.totalPaid)}
              </div>
              <div className="text-[11px] text-amber-300 mt-1">
                នៅសល់: {fmtUsd(summaryTotals.totalRemaining)}
              </div>
            </div>

            <div className="rounded-xl bg-[#091228] border border-amber-500/45 p-4">
              <div className="text-[11px] text-amber-300">ចំណាយសាងសង់សរុប</div>
              <div className="text-2xl font-extrabold text-amber-400 font-mono mt-1">
                {fmtUsd(summaryTotals.totalConstructionCost)}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                វឌ្ឍនភាពមធ្យម: {summaryTotals.avgProgress}%
              </div>
            </div>

            <div className="rounded-xl bg-[#091228] border border-emerald-400/60 p-4">
              <div className="text-[11px] text-[#F9D66B]">ចំណេញសុទ្ធប៉ាន់ស្មាន (Net Profit)</div>
              <div
                className={`text-2xl font-extrabold font-mono mt-1 ${
                  summaryTotals.netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
                }`}
              >
                {fmtUsd(summaryTotals.netProfit)}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                ចំណូលកិច្ចសន្យា - ចំណាយសាងសង់
              </div>
            </div>
          </div>

          {/* House-by-House Auto-Calculated Matrix */}
          <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 overflow-hidden">
            <div className="px-4 py-3 bg-[#1E3A8A]/45 border-b border-blue-400/30 flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-white">
                  តារាងសរុបផ្ទះនីមួយៗ (Auto-Calculated Construction Matrix)
                </div>
                <div className="text-[11px] text-slate-300">
                  បង្ហាញការភ្ជាប់ទំនាក់ទំនងរវាង កូដផ្ទះ (HSE) ↔ កូដអតិថិជន (CUS) ↔ កិច្ចសន្យា (CTR) ↔ ការបង់ប្រាក់ ↔ ចំណាយ និងចំណេញ
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveSheet('houses')}
                className="px-3 py-1.5 rounded-lg bg-[#D4A738]/20 hover:bg-[#D4A738]/30 border border-[#D4A738]/50 text-[#F7CE5B] text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>គ្រប់គ្រងផ្ទះទាំងអស់</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap border-collapse">
                <thead className="bg-[#3B66B0] text-white border-b border-blue-300/30">
                  <tr>
                    <th className="py-2.5 px-3 border-r border-white/15">កូដផ្ទះ</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ឈ្មោះផ្ទះ & ឡូត៍</th>
                    <th className="py-2.5 px-3 border-r border-white/15">កូដ & ឈ្មោះអតិថិជន</th>
                    <th className="py-2.5 px-3 border-r border-white/15">លេខកិច្ចសន្យា</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">តម្លៃកិច្ចសន្យា</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">បានបង់</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">នៅសល់</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">ចំណាយសាងសង់</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">ចំណាយ/m²</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">ចំណេញសុទ្ធ</th>
                    <th className="py-2.5 px-3 border-r border-white/15">វឌ្ឍនភាព</th>
                    <th className="py-2.5 px-3">ស្ថានភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {houseRows.map(({ house, metrics }) => (
                    <tr key={house.id} className="hover:bg-blue-950/35 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-sky-300 border-r border-slate-800/70">
                        {house.houseCode}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <div className="font-semibold text-white">{house.houseName}</div>
                        <div className="text-[11px] text-slate-400">
                          {house.zone} · ឡូត៍ {house.lotNo || '-'} · {house.areaSqm} m²
                        </div>
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        {metrics.linkedCustomer ? (
                          <div>
                            <span className="font-mono text-[11px] text-[#F7CE5B] mr-1.5">
                              {metrics.linkedCustomer.customerCode}
                            </span>
                            <span className="text-slate-200">{metrics.linkedCustomer.name}</span>
                          </div>
                        ) : (
                          <span className="text-slate-500">មិនទាន់មានអតិថិជន</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-sky-200 border-r border-slate-800/70">
                        {metrics.activeContract?.contractCode || '-'}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-white border-r border-slate-800/70">
                        {fmtUsd(metrics.contractValueUsd || house.sellingPriceUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-emerald-400 border-r border-slate-800/70">
                        {fmtUsd(metrics.totalPaidUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-amber-300 border-r border-slate-800/70">
                        {fmtUsd(metrics.remainingUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-rose-300 border-r border-slate-800/70">
                        {fmtUsd(metrics.totalExpenseUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-300 border-r border-slate-800/70">
                        {fmtUsd(metrics.costPerSqm)}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono font-bold border-r border-slate-800/70 ${
                          metrics.netProfitUsd >= 0 ? 'text-emerald-300' : 'text-red-400'
                        }`}
                      >
                        {fmtUsd(metrics.netProfitUsd)} ({metrics.profitMarginPct}%)
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <div className="flex items-center gap-2 min-w-[90px]">
                          <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#E69D14] to-emerald-400"
                              style={{ width: `${metrics.autoProgressPct}%` }}
                            />
                          </div>
                          <span className="font-mono text-[11px] text-white">
                            {metrics.autoProgressPct}%
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold ${
                            house.saleStatus === 'បានលក់'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : house.saleStatus === 'កក់ប្រាក់'
                              ? 'bg-amber-500/15 text-amber-300'
                              : 'bg-sky-500/15 text-sky-300'
                          }`}
                        >
                          {house.saleStatus} · {house.buildStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Salesperson Summary */}
          <div className="rounded-xl bg-[#091228] border border-[#D4A738]/50 p-4">
            <h3 className="text-sm font-bold text-[#F7CE5B] mb-3">
              របាយការណ៍លក់តាមអ្នកលក់ទទួលបន្ទុក (Salesperson Auto-Summary)
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {summaryTotals.salesLeaderboard.map((sp) => (
                <div
                  key={sp.name}
                  className="rounded-lg bg-[#060C1D] border border-slate-800 p-3 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-white">{sp.name}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">
                      ចំនួនកិច្ចសន្យា: <strong className="text-[#F7CE5B]">{sp.count}</strong>
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-xs font-bold text-white">{fmtUsd(sp.netUsd)}</div>
                    <div className="text-[11px] text-emerald-400">
                      បានទទួល: {fmtUsd(sp.paidUsd)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SHEET 2: HOUSES MANAGEMENT (បញ្ជីផ្ទះ · HSE-xxxx)
         ==================================================================== */}
      {activeSheet === 'houses' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[240px]">
              <div className="relative flex-1 min-w-[220px] max-w-sm">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={houseSearch}
                  onChange={(e) => setHouseSearch(e.target.value)}
                  placeholder="ស្វែងរកកូដផ្ទះ HSE ឈ្មោះ ឡូត៍ អតិថិជន..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
              <select
                value={houseStatusFilter}
                onChange={(e) => setHouseStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/40 text-xs text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="All">ស្ថានភាពទាំងអស់</option>
                <option value="ទំនេរ">ទំនេរ (Available)</option>
                <option value="កក់ប្រាក់">កក់ប្រាក់ (Reserved)</option>
                <option value="បានលក់">បានលក់ (Sold)</option>
                <option value="មិនទាន់សាងសង់">មិនទាន់សាងសង់</option>
                <option value="កំពុងសាងសង់">កំពុងសាងសង់</option>
                <option value="សាងសង់រួច">សាងសង់រួច</option>
                <option value="ប្រគល់សោររួច">ប្រគល់សោររួច</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadCsv(
                    `skyworld-houses-${new Date().toISOString().slice(0, 10)}.csv`,
                    [
                      'កូដផ្ទះ',
                      'ឈ្មោះផ្ទះ',
                      'ប្រភេទ',
                      'តំបន់',
                      'ផ្លូវ',
                      'លេខឡូត៍',
                      'ទំហំដី',
                      'ទំហំផ្ទះ',
                      'ក្រឡាផ្ទៃ (m2)',
                      'តម្លៃសាងសង់ $/m2',
                      'ប៉ាន់ស្មានសាងសង់ ($)',
                      'តម្លៃលក់ ($)',
                      'វិស្វករទទួលបន្ទុក',
                      'ស្ថានភាពសាងសង់',
                      'ស្ថានភាពលក់',
                      'វឌ្ឍនភាព (%)'
                    ],
                    filteredHouses.map(({ house, metrics }) => [
                      house.houseCode,
                      house.houseName,
                      house.houseType,
                      house.zone,
                      house.street,
                      house.lotNo,
                      house.landSize,
                      house.houseSize,
                      house.areaSqm,
                      house.ratePerSqm,
                      house.estimatedBuildCost,
                      house.sellingPriceUsd,
                      house.siteEngineer,
                      house.buildStatus,
                      house.saleStatus,
                      `${metrics.autoProgressPct}%`
                    ])
                  );
                  showToast('បានទាញយកបញ្ជីផ្ទះ CSV!');
                }}
                className="px-3.5 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/45 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingHouseId(null);
                  setHouseFormError('');
                  setHouseForm(buildEmptyHouseForm());
                  setShowHouseForm((p) => !p);
                }}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                {showHouseForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showHouseForm ? 'បិទទម្រង់' : 'បន្ថែមផ្ទះថ្មី (HSE)'}</span>
              </button>
            </div>
          </div>

          {showHouseForm && (
            <form
              onSubmit={handleSaveHouseSubmit}
              className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-[#F7CE5B]">
                  {editingHouseId ? 'កែប្រែព័ត៌មានផ្ទះ' : 'បន្ថែមផ្ទះថ្មី (កូដផ្ទាល់ខ្លួនមិនត្រូវស្ទួន)'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowHouseForm(false)}
                  className="p-1 rounded bg-slate-800 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {houseFormError && (
                <div className="px-3 py-2 rounded bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{houseFormError}</span>
                </div>
              )}

              <div className="grid grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">កូដផ្ទះ *</label>
                  <input
                    type="text"
                    required
                    value={houseForm.houseCode}
                    onChange={(e) => setHouseForm({ ...houseForm, houseCode: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-[#F7CE5B] font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ឈ្មោះ / ម៉ូដែលផ្ទះ *</label>
                  <input
                    type="text"
                    required
                    value={houseForm.houseName}
                    onChange={(e) => setHouseForm({ ...houseForm, houseName: e.target.value })}
                    placeholder="ឧ. វីឡាទោល Modern A"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ប្រភេទផ្ទះ</label>
                  <select
                    value={houseForm.houseType}
                    onChange={(e) => setHouseForm({ ...houseForm, houseType: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="វីឡាទោល">វីឡាទោល</option>
                    <option value="វីឡាភ្លោះ">វីឡាភ្លោះ</option>
                    <option value="ផ្ទះល្វែង">ផ្ទះល្វែង</option>
                    <option value="ផ្ទះអាជីវកម្ម">ផ្ទះអាជីវកម្ម</option>
                    <option value="ផ្ទះគ្រួសារ">ផ្ទះគ្រួសារ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">តំបន់ / ផ្លូវ / ឡូត៍</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    <input
                      type="text"
                      value={houseForm.zone}
                      onChange={(e) => setHouseForm({ ...houseForm, zone: e.target.value })}
                      placeholder="Zone A"
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={houseForm.street}
                      onChange={(e) => setHouseForm({ ...houseForm, street: e.target.value })}
                      placeholder="ផ្លូវ"
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={houseForm.lotNo}
                      onChange={(e) => setHouseForm({ ...houseForm, lotNo: e.target.value })}
                      placeholder="A-05"
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">ទំហំដី / ទំហំផ្ទះ</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="text"
                      value={houseForm.landSize}
                      onChange={(e) => setHouseForm({ ...houseForm, landSize: e.target.value })}
                      placeholder="10m x 20m"
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={houseForm.houseSize}
                      onChange={(e) => setHouseForm({ ...houseForm, houseSize: e.target.value })}
                      placeholder="8m x 14m"
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ក្រឡាផ្ទៃ (m²) & ថ្លៃ $/m²</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <input
                      type="number"
                      min={1}
                      value={houseForm.areaSqm}
                      onChange={(e) => {
                        const areaSqm = Number(e.target.value);
                        setHouseForm({
                          ...houseForm,
                          areaSqm,
                          estimatedBuildCost: Math.round(areaSqm * Number(houseForm.ratePerSqm || 0))
                        });
                      }}
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                    <input
                      type="number"
                      min={0}
                      value={houseForm.ratePerSqm}
                      onChange={(e) => {
                        const ratePerSqm = Number(e.target.value);
                        setHouseForm({
                          ...houseForm,
                          ratePerSqm,
                          estimatedBuildCost: Math.round(Number(houseForm.areaSqm || 0) * ratePerSqm)
                        });
                      }}
                      className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ប៉ាន់ស្មានសាងសង់ (Auto $)</label>
                  <input
                    type="number"
                    value={houseForm.estimatedBuildCost}
                    onChange={(e) =>
                      setHouseForm({ ...houseForm, estimatedBuildCost: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-emerald-500/40 text-xs text-emerald-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">តម្លៃលក់ / កិច្ចសន្យា ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={houseForm.sellingPriceUsd}
                    onChange={(e) =>
                      setHouseForm({ ...houseForm, sellingPriceUsd: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-[#F7CE5B] font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">វិស្វករ / មេការទទួលបន្ទុក</label>
                  <input
                    type="text"
                    value={houseForm.siteEngineer}
                    onChange={(e) => setHouseForm({ ...houseForm, siteEngineer: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ស្ថានភាពសាងសង់</label>
                  <select
                    value={houseForm.buildStatus}
                    onChange={(e) =>
                      setHouseForm({ ...houseForm, buildStatus: e.target.value as HouseBuildStatus })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="មិនទាន់សាងសង់">មិនទាន់សាងសង់</option>
                    <option value="កំពុងសាងសង់">កំពុងសាងសង់</option>
                    <option value="សាងសង់រួច">សាងសង់រួច</option>
                    <option value="ប្រគល់សោររួច">ប្រគល់សោររួច</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ស្ថានភាពលក់</label>
                  <select
                    value={houseForm.saleStatus}
                    onChange={(e) =>
                      setHouseForm({ ...houseForm, saleStatus: e.target.value as HouseSaleStatus })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="ទំនេរ">ទំនេរ (Available)</option>
                    <option value="កក់ប្រាក់">កក់ប្រាក់ (Reserved)</option>
                    <option value="បានលក់">បានលក់ (Sold)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">កំណត់សម្គាល់</label>
                  <input
                    type="text"
                    value={houseForm.notes || ''}
                    onChange={(e) => setHouseForm({ ...houseForm, notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold cursor-pointer"
                >
                  {editingHouseId ? 'រក្សាទុកការកែប្រែ' : 'រក្សាទុកផ្ទះ'}
                </button>
              </div>
            </form>
          )}

          <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap border-collapse">
                <thead className="bg-[#3B66B0] text-white border-b border-blue-300/30">
                  <tr>
                    <th className="py-2.5 px-3 border-r border-white/15">កូដផ្ទះ</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ឈ្មោះ & ប្រភេទផ្ទះ</th>
                    <th className="py-2.5 px-3 border-r border-white/15">តំបន់/ឡូត៍</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ទំហំ (m²)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">តម្លៃលក់</th>
                    <th className="py-2.5 px-3 border-r border-white/15">អតិថិជន (Auto)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">បានទទួល (Auto)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">ចំណាយសាងសង់ (Auto)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">ចំណេញសុទ្ធ (Auto)</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ស្ថានភាព</th>
                    <th className="py-2.5 px-3 text-right">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredHouses.map(({ house, metrics }) => (
                    <tr key={house.id} className="hover:bg-blue-950/35 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-sky-300 border-r border-slate-800/70">
                        {house.houseCode}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <div className="font-semibold text-white">{house.houseName}</div>
                        <div className="text-[11px] text-slate-400">
                          {house.houseType} · {house.floors} ជាន់ · {house.bedrooms} បន្ទប់គេង
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-slate-300 border-r border-slate-800/70">
                        {house.zone} · {house.lotNo || '-'} ({house.street})
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-200 border-r border-slate-800/70">
                        {house.areaSqm} m² ({house.houseSize})
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-[#F7CE5B] border-r border-slate-800/70">
                        {fmtUsd(house.sellingPriceUsd)}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        {metrics.linkedCustomer ? (
                          <div>
                            <span className="font-mono text-sky-300 mr-1">
                              {metrics.linkedCustomer.customerCode}
                            </span>
                            <span className="text-slate-200">{metrics.linkedCustomer.name}</span>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleStartContractForHouse(house)}
                            className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 cursor-pointer"
                          >
                            + ចងកិច្ចសន្យា
                          </button>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-emerald-400 border-r border-slate-800/70">
                        {fmtUsd(metrics.totalPaidUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-rose-300 border-r border-slate-800/70">
                        {fmtUsd(metrics.totalExpenseUsd)}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-mono font-bold border-r border-slate-800/70 ${
                          metrics.netProfitUsd >= 0 ? 'text-emerald-300' : 'text-red-400'
                        }`}
                      >
                        {fmtUsd(metrics.netProfitUsd)}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <div className="text-[11px]">
                          <span className="text-white font-semibold">{house.saleStatus}</span> ·{' '}
                          <span className="text-slate-300">{house.buildStatus}</span> ({metrics.autoProgressPct}%)
                        </div>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleGenerate6PhasesForHouse(house)}
                            className="px-2 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[11px] cursor-pointer"
                            title="បង្កើតការងារ ៦ ដំណាក់កាល"
                          >
                            + ការងារ
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingHouseId(house.id);
                              setHouseForm({ ...house });
                              setShowHouseForm(true);
                            }}
                            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                            title="កែប្រែ"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              onSaveHouses(houses.filter((item) => item.id !== house.id));
                              showToast(`បានលុបផ្ទះ ${house.houseCode}!`);
                            }}
                            className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                            title="លុប"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SHEET 3: CUSTOMERS (បញ្ជីអតិថិជន · CUS-xxxx)
         ==================================================================== */}
      {activeSheet === 'customers' && (
        <CustomersView
          customers={customers}
          projects={projects}
          contracts={contracts}
          contractPayments={contractPayments}
          onSave={onSaveCustomers}
          showToast={showToast}
        />
      )}

      {/* ====================================================================
          SHEET 4: CONTRACTS (បញ្ជីកិច្ចសន្យា · CTR-xxxx)
         ==================================================================== */}
      {activeSheet === 'contracts' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[220px] max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={contractSearch}
                onChange={(e) => setContractSearch(e.target.value)}
                placeholder="ស្វែងរកកិច្ចសន្យា CTR, កូដអតិថិជន CUS, កូដផ្ទះ HSE..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadCsv(
                    `skyworld-contracts-${new Date().toISOString().slice(0, 10)}.csv`,
                    [
                      'លេខកិច្ចសន្យា',
                      'ថ្ងៃចុះកិច្ចសន្យា',
                      'កូដអតិថិជន',
                      'ឈ្មោះអតិថិជន',
                      'កូដផ្ទះ',
                      'ឈ្មោះផ្ទះ',
                      'តម្លៃកិច្ចសន្យា ($)',
                      'បញ្ចុះតម្លៃ ($)',
                      'តម្លៃសុទ្ធ ($)',
                      'ប្រាក់កក់ ($)',
                      'ខែបង់រំលស់',
                      'បង់ប្រចាំខែ ($)',
                      'បានបង់សរុប ($)',
                      'នៅសល់ ($)',
                      'អ្នកលក់',
                      'ស្ថានភាព'
                    ],
                    filteredContracts.map(({ contract, metrics }) => [
                      contract.contractCode,
                      contract.contractDate,
                      contract.customerCode,
                      metrics.customer?.name || '-',
                      contract.houseCode,
                      metrics.house?.houseName || '-',
                      contract.contractPriceUsd,
                      contract.discountUsd,
                      metrics.netPriceUsd,
                      contract.depositUsd,
                      contract.installmentMonths,
                      metrics.monthlyInstallmentUsd,
                      metrics.totalPaidUsd,
                      metrics.remainingUsd,
                      contract.salesperson,
                      contract.status
                    ])
                  );
                  showToast('បានទាញយកបញ្ជីកិច្ចសន្យា CSV!');
                }}
                className="px-3.5 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/45 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              {canEditFinance && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingContractId(null);
                    setContractFormError('');
                    setContractForm(buildEmptyContractForm());
                    setShowContractForm((p) => !p);
                  }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {showContractForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{showContractForm ? 'បិទទម្រង់' : 'បង្កើតកិច្ចសន្យាថ្មី (CTR)'}</span>
                </button>
              )}
            </div>
          </div>

          {showContractForm && (
            <form
              onSubmit={handleSaveContractSubmit}
              className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-[#F7CE5B]">
                  {editingContractId ? 'កែប្រែកិច្ចសន្យា' : 'បង្កើតកិច្ចសន្យាថ្មី (ភ្ជាប់អតិថិជន + ផ្ទះ)'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowContractForm(false)}
                  className="p-1 rounded bg-slate-800 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {contractFormError && (
                <div className="px-3 py-2 rounded bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{contractFormError}</span>
                </div>
              )}

              <div className="grid grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">លេខកិច្ចសន្យា *</label>
                  <input
                    type="text"
                    required
                    value={contractForm.contractCode}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, contractCode: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-[#F7CE5B] font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ថ្ងៃចុះកិច្ចសន្យា</label>
                  <input
                    type="date"
                    value={contractForm.contractDate}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, contractDate: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ជ្រើសរើសអតិថិជន (CUS) *</label>
                  <select
                    value={contractForm.customerCode}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, customerCode: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    {customers.map((c, idx) => {
                      const code = c.customerCode || `CUS-${String(idx + 1).padStart(4, '0')}`;
                      return (
                        <option key={c.id} value={code}>
                          {code} — {c.name}
                        </option>
                      );
                    })}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ជ្រើសរើសផ្ទះ (HSE) *</label>
                  <select
                    value={contractForm.houseCode}
                    onChange={(e) => {
                      const h = houses.find((x) => x.houseCode === e.target.value);
                      setContractForm({
                        ...contractForm,
                        houseCode: e.target.value,
                        contractPriceUsd: h
                          ? Number(h.sellingPriceUsd || 0)
                          : contractForm.contractPriceUsd
                      });
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    {houses.map((h) => (
                      <option key={h.id} value={h.houseCode}>
                        {h.houseCode} — {h.houseName} (${Number(h.sellingPriceUsd).toLocaleString()})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">តម្លៃកិច្ចសន្យា ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={contractForm.contractPriceUsd}
                    onChange={(e) =>
                      setContractForm({
                        ...contractForm,
                        contractPriceUsd: Number(e.target.value)
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">បញ្ចុះតម្លៃ ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={contractForm.discountUsd}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, discountUsd: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ប្រាក់កក់ដំបូង ($)</label>
                  <input
                    type="number"
                    min={0}
                    value={contractForm.depositUsd}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, depositUsd: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-emerald-300 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">រយៈពេលបង់ (ខែ/ដំណាក់កាល)</label>
                  <input
                    type="number"
                    min={1}
                    value={contractForm.installmentMonths}
                    onChange={(e) =>
                      setContractForm({
                        ...contractForm,
                        installmentMonths: Number(e.target.value)
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">អ្នកលក់ទទួលបន្ទុក</label>
                  <input
                    type="text"
                    value={contractForm.salesperson}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, salesperson: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ស្ថានភាពកិច្ចសន្យា</label>
                  <select
                    value={contractForm.status}
                    onChange={(e) =>
                      setContractForm({ ...contractForm, status: e.target.value as ContractStatus })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="កំពុងដំណើរការ">កំពុងដំណើរការ</option>
                    <option value="បង់ផ្តាច់រួច">បង់ផ្តាច់រួច</option>
                    <option value="បោះបង់">បោះបង់</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs text-slate-400 mb-1">
                    តម្លៃសុទ្ធ (Auto):{' '}
                    <strong className="text-[#F7CE5B] font-mono">
                      {fmtUsd(
                        Math.max(
                          0,
                          Number(contractForm.contractPriceUsd || 0) -
                            Number(contractForm.discountUsd || 0)
                        )
                      )}
                    </strong>{' '}
                    · បង់ប្រចាំខែ (Auto):{' '}
                    <strong className="text-sky-300 font-mono">
                      {fmtUsd(
                        Math.max(
                          0,
                          (Number(contractForm.contractPriceUsd || 0) -
                            Number(contractForm.discountUsd || 0) -
                            Number(contractForm.depositUsd || 0)) /
                            Math.max(1, Number(contractForm.installmentMonths || 1))
                        )
                      )}
                    </strong>
                  </label>
                  <input
                    type="text"
                    value={contractForm.notes || ''}
                    onChange={(e) => setContractForm({ ...contractForm, notes: e.target.value })}
                    placeholder="កំណត់សម្គាល់កិច្ចសន្យា..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
              </div>

              {!editingContractId && (
                <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoRecordDeposit}
                    onChange={(e) => setAutoRecordDeposit(e.target.checked)}
                    className="rounded border-slate-600"
                  />
                  <span>កត់ត្រាវិក្កយបត្រប្រាក់កក់ (Deposit Receipt) ដោយស្វ័យប្រវត្តិនៅ Sheet ការបង់ប្រាក់</span>
                </label>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold cursor-pointer"
                >
                  {editingContractId ? 'រក្សាទុកការកែប្រែ' : 'រក្សាទុកកិច្ចសន្យា'}
                </button>
              </div>
            </form>
          )}

          <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap border-collapse">
                <thead className="bg-[#3B66B0] text-white border-b border-blue-300/30">
                  <tr>
                    <th className="py-2.5 px-3 border-r border-white/15">លេខកិច្ចសន្យា</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ថ្ងៃចុះកិច្ចសន្យា</th>
                    <th className="py-2.5 px-3 border-r border-white/15">អតិថិជន (CUS)</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ផ្ទះ (HSE)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">តម្លៃកិច្ចសន្យា</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">បញ្ចុះតម្លៃ</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">តម្លៃសុទ្ធ (Auto)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">បានបង់ (Auto)</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">នៅសល់ (Auto)</th>
                    <th className="py-2.5 px-3 border-r border-white/15">អ្នកលក់ & ស្ថានភាព</th>
                    <th className="py-2.5 px-3 text-right">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredContracts.map(({ contract, metrics }) => (
                    <tr key={contract.id} className="hover:bg-blue-950/35 transition-colors">
                      <td className="py-2.5 px-3 font-mono font-bold text-sky-300 border-r border-slate-800/70">
                        {contract.contractCode}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-slate-300 border-r border-slate-800/70">
                        {contract.contractDate}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <span className="font-mono text-[#F7CE5B] mr-1.5">
                          {contract.customerCode}
                        </span>
                        <span className="text-white">{metrics.customer?.name || '-'}</span>
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <span className="font-mono text-sky-300 mr-1.5">{contract.houseCode}</span>
                        <span className="text-slate-200">{metrics.house?.houseName || '-'}</span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-200 border-r border-slate-800/70">
                        {fmtUsd(contract.contractPriceUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono text-slate-400 border-r border-slate-800/70">
                        {fmtUsd(contract.discountUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-[#F7CE5B] border-r border-slate-800/70">
                        {fmtUsd(metrics.netPriceUsd)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-semibold text-emerald-400 border-r border-slate-800/70">
                        {fmtUsd(metrics.totalPaidUsd)} ({metrics.paidPct}%)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-amber-300 border-r border-slate-800/70">
                        {fmtUsd(metrics.remainingUsd)}
                      </td>
                      <td className="py-2.5 px-3 border-r border-slate-800/70">
                        <div className="text-slate-200">{contract.salesperson || '-'}</div>
                        <div className="text-[11px] text-emerald-400">{contract.status}</div>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleQuickAddPaymentForContract(contract)}
                            className="px-2 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-[11px] font-semibold cursor-pointer"
                          >
                            + បង់ប្រាក់
                          </button>
                          <button
                            type="button"
                            onClick={() => setScheduleContract(contract)}
                            className="px-2 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-[11px] cursor-pointer"
                            title="មើលកាលវិភាគ"
                          >
                            កាលវិភាគ
                          </button>
                          {canEditFinance && (
                            <>
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingContractId(contract.id);
                                  setContractForm({ ...contract });
                                  setShowContractForm(true);
                                }}
                                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onSaveContracts(contracts.filter((x) => x.id !== contract.id));
                                  showToast(`បានលុបកិច្ចសន្យា ${contract.contractCode}!`);
                                }}
                                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SHEET 5: PAYMENTS & INSTALLMENTS (ការបង់ប្រាក់ · RCP-xxxx)
         ==================================================================== */}
      {activeSheet === 'payments' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <select
                value={paymentContractFilter}
                onChange={(e) => setPaymentContractFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white focus:outline-none cursor-pointer"
              >
                <option value="All">កិច្ចសន្យាទាំងអស់ ({contracts.length})</option>
                {contracts.map((c) => (
                  <option key={c.id} value={c.contractCode}>
                    {c.contractCode} · {c.houseCode} · {c.customerCode}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  downloadCsv(
                    `skyworld-payments-${new Date().toISOString().slice(0, 10)}.csv`,
                    [
                      'លេខវិក្កយបត្រ',
                      'ថ្ងៃបង់ប្រាក់',
                      'លេខកិច្ចសន្យា',
                      'កូដផ្ទះ',
                      'កូដអតិថិជន',
                      'ប្រភេទការបង់',
                      'លើកទី',
                      'ទឹកប្រាក់ ($)',
                      'វិធីទូទាត់',
                      'អ្នកទទួល',
                      'កំណត់ចំណាំ'
                    ],
                    filteredPayments.map((p) => {
                      const ctr = contracts.find((c) => c.contractCode === p.contractCode);
                      return [
                        p.receiptNo,
                        p.paymentDate,
                        p.contractCode,
                        ctr?.houseCode || '-',
                        ctr?.customerCode || '-',
                        p.paymentType,
                        p.installmentNo,
                        p.amountUsd,
                        p.method,
                        p.receivedBy,
                        p.notes || ''
                      ];
                    })
                  );
                  showToast('បានទាញយកតារាងបង់ប្រាក់ CSV!');
                }}
                className="px-3.5 py-2 rounded-lg bg-emerald-600/15 hover:bg-emerald-600/25 border border-emerald-500/45 text-emerald-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
              {canEditFinance && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingPaymentId(null);
                    setPaymentFormError('');
                    setPaymentForm(
                      buildEmptyPaymentForm(
                        paymentContractFilter !== 'All' ? paymentContractFilter : undefined
                      )
                    );
                    setShowPaymentForm((p) => !p);
                  }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {showPaymentForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{showPaymentForm ? 'បិទទម្រង់' : 'កត់ត្រាការបង់ប្រាក់ (RCP)'}</span>
                </button>
              )}
            </div>
          </div>

          {showPaymentForm && (
            <form
              onSubmit={handleSavePaymentSubmit}
              className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <h3 className="text-sm font-bold text-[#F7CE5B]">
                  {editingPaymentId ? 'កែប្រែវិក្កយបត្របង់ប្រាក់' : 'កត់ត្រាការបង់ប្រាក់ថ្មី'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowPaymentForm(false)}
                  className="p-1 rounded bg-slate-800 text-slate-300 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {paymentFormError && (
                <div className="px-3 py-2 rounded bg-red-500/15 border border-red-500/40 text-red-300 text-xs flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{paymentFormError}</span>
                </div>
              )}

              <div className="grid grid-cols-4 gap-3.5">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">លេខវិក្កយបត្រ *</label>
                  <input
                    type="text"
                    required
                    value={paymentForm.receiptNo}
                    onChange={(e) => setPaymentForm({ ...paymentForm, receiptNo: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-[#F7CE5B] font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ថ្ងៃបង់ប្រាក់</label>
                  <input
                    type="date"
                    value={paymentForm.paymentDate}
                    onChange={(e) =>
                      setPaymentForm({ ...paymentForm, paymentDate: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">លេខកិច្ចសន្យា *</label>
                  <select
                    value={paymentForm.contractCode}
                    onChange={(e) =>
                      setPaymentForm({ ...paymentForm, contractCode: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    {contracts.map((c) => (
                      <option key={c.id} value={c.contractCode}>
                        {c.contractCode} ({c.houseCode} · {c.customerCode})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ប្រភេទការបង់</label>
                  <select
                    value={paymentForm.paymentType}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        paymentType: e.target.value as ContractPaymentType
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    {PAYMENT_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-slate-400 mb-1">លើកទី</label>
                  <input
                    type="number"
                    min={1}
                    value={paymentForm.installmentNo}
                    onChange={(e) =>
                      setPaymentForm({ ...paymentForm, installmentNo: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">ទឹកប្រាក់ ($) *</label>
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    required
                    value={paymentForm.amountUsd}
                    onChange={(e) =>
                      setPaymentForm({ ...paymentForm, amountUsd: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-emerald-500/40 text-xs text-emerald-300 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">វិធីទូទាត់</label>
                  <select
                    value={paymentForm.method}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        method: e.target.value as ContractPaymentRecord['method']
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="ABA Bank">ABA Bank</option>
                    <option value="ACLEDA">ACLEDA</option>
                    <option value="Wing">Wing</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">កំណត់ចំណាំ</label>
                  <input
                    type="text"
                    value={paymentForm.notes || ''}
                    onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold cursor-pointer"
                >
                  {editingPaymentId ? 'រក្សាទុកការកែប្រែ' : 'រក្សាទុកវិក្កយបត្រ'}
                </button>
              </div>
            </form>
          )}

          <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs whitespace-nowrap border-collapse">
                <thead className="bg-[#3B66B0] text-white border-b border-blue-300/30">
                  <tr>
                    <th className="py-2.5 px-3 border-r border-white/15">លេខវិក្កយបត្រ</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ថ្ងៃបង់ប្រាក់</th>
                    <th className="py-2.5 px-3 border-r border-white/15">កិច្ចសន្យា</th>
                    <th className="py-2.5 px-3 border-r border-white/15">កូដផ្ទះ & អតិថិជន</th>
                    <th className="py-2.5 px-3 border-r border-white/15">ប្រភេទការបង់</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">លើកទី</th>
                    <th className="py-2.5 px-3 text-right border-r border-white/15">ទឹកប្រាក់ ($)</th>
                    <th className="py-2.5 px-3 border-r border-white/15">វិធីទូទាត់</th>
                    <th className="py-2.5 px-3 border-r border-white/15">អ្នកទទួល</th>
                    <th className="py-2.5 px-3 text-right">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filteredPayments.map((p) => {
                    const ctr = contracts.find((c) => c.contractCode === p.contractCode);
                    const cus = customers.find((c) => c.customerCode === ctr?.customerCode);
                    return (
                      <tr key={p.id} className="hover:bg-blue-950/35 transition-colors">
                        <td className="py-2.5 px-3 font-mono font-bold text-sky-300 border-r border-slate-800/70">
                          {p.receiptNo}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-slate-300 border-r border-slate-800/70">
                          {p.paymentDate}
                        </td>
                        <td className="py-2.5 px-3 font-mono text-[#F7CE5B] border-r border-slate-800/70">
                          {p.contractCode}
                        </td>
                        <td className="py-2.5 px-3 border-r border-slate-800/70">
                          <span className="font-mono text-sky-200 mr-1.5">
                            {ctr?.houseCode || '-'}
                          </span>
                          <span className="text-slate-300">{cus?.name || ctr?.customerCode || '-'}</span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-200 border-r border-slate-800/70">
                          {p.paymentType}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-300 border-r border-slate-800/70">
                          #{p.installmentNo}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono font-bold text-emerald-400 border-r border-slate-800/70">
                          {fmtUsd(p.amountUsd)}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 border-r border-slate-800/70">
                          {p.method}
                        </td>
                        <td className="py-2.5 px-3 text-slate-300 border-r border-slate-800/70">
                          {p.receivedBy}
                        </td>
                        <td className="py-2.5 px-3 text-right">
                          {canEditFinance && (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingPaymentId(p.id);
                                  setPaymentForm({ ...p });
                                  setShowPaymentForm(true);
                                }}
                                className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onSavePayments(contractPayments.filter((x) => x.id !== p.id));
                                  showToast(`បានលុបវិក្កយបត្រ ${p.receiptNo}!`);
                                }}
                                className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SHEET 6: CONSTRUCTION COSTS & WORK TASKS (ចំណាយ & ការងារសាងសង់)
         ==================================================================== */}
      {activeSheet === 'costs' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCostSubTab('expenses')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                    costSubTab === 'expenses'
                      ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold'
                      : 'text-slate-300'
                  }`}
                >
                  ចំណាយសាងសង់ ({filteredExpenses.length})
                </button>
                <button
                  type="button"
                  onClick={() => setCostSubTab('tasks')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer ${
                    costSubTab === 'tasks'
                      ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold'
                      : 'text-slate-300'
                  }`}
                >
                  បញ្ជីការងារសាងសង់ ({filteredTasks.length})
                </button>
              </div>

              <select
                value={costHouseFilter}
                onChange={(e) => setCostHouseFilter(e.target.value)}
                className="px-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/40 text-xs text-white focus:outline-none cursor-pointer"
              >
                <option value="All">ផ្ទះទាំងអស់ ({houses.length})</option>
                {houses.map((h) => (
                  <option key={h.id} value={h.houseCode}>
                    {h.houseCode} — {h.houseName}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              {costSubTab === 'expenses' ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingExpenseId(null);
                    setExpenseForm(buildEmptyExpenseForm());
                    setShowExpenseForm((p) => !p);
                  }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>បន្ថែមចំណាយ (EXP)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setEditingTaskId(null);
                    setTaskForm(buildEmptyTaskForm());
                    setShowTaskForm((p) => !p);
                  }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>បន្ថែមការងារ (TSK)</span>
                </button>
              )}
            </div>
          </div>

          {costSubTab === 'expenses' && (
            <>
              {showExpenseForm && (
                <form
                  onSubmit={handleSaveExpenseSubmit}
                  className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 grid grid-cols-4 gap-3.5"
                >
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">កូដចំណាយ</label>
                    <input
                      type="text"
                      value={expenseForm.expenseCode}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, expenseCode: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-[#F7CE5B] font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">កាលបរិច្ឆេទ</label>
                    <input
                      type="date"
                      value={expenseForm.date}
                      onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">កូដផ្ទះ (HSE) *</label>
                    <select
                      value={expenseForm.houseCode}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, houseCode: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    >
                      {houses.map((h) => (
                        <option key={h.id} value={h.houseCode}>
                          {h.houseCode} — {h.houseName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ប្រភេទចំណាយ</label>
                    <select
                      value={expenseForm.category}
                      onChange={(e) =>
                        setExpenseForm({
                          ...expenseForm,
                          category: e.target.value as ConstructionExpenseCat
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    >
                      {EXPENSE_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs text-slate-400 mb-1">បរិយាយចំណាយ *</label>
                    <input
                      type="text"
                      required
                      value={expenseForm.description}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, description: e.target.value })
                      }
                      placeholder="ឧ. ទិញស៊ីម៉ង់ត៍ ១០០ បាវ..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">បរិមាណ & ឯកតា</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={expenseForm.qty}
                        onChange={(e) =>
                          setExpenseForm({ ...expenseForm, qty: Number(e.target.value) })
                        }
                        className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                      />
                      <input
                        type="text"
                        value={expenseForm.unit}
                        onChange={(e) => setExpenseForm({ ...expenseForm, unit: e.target.value })}
                        placeholder="បាវ/ថ្ងៃ"
                        className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">
                      តម្លៃឯកតា ($) · សរុប Auto:{' '}
                      <strong className="text-emerald-300 font-mono">
                        {fmtUsd(Number(expenseForm.qty || 0) * Number(expenseForm.unitPriceUsd || 0))}
                      </strong>
                    </label>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={expenseForm.unitPriceUsd}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, unitPriceUsd: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-xs text-slate-400 mb-1">អ្នកផ្គត់ផ្គង់ / ក្រុមជាង</label>
                    <input
                      type="text"
                      value={expenseForm.vendorOrWorker}
                      onChange={(e) =>
                        setExpenseForm({ ...expenseForm, vendorOrWorker: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ស្ថានភាពទូទាត់</label>
                    <select
                      value={expenseForm.paidStatus}
                      onChange={(e) =>
                        setExpenseForm({
                          ...expenseForm,
                          paidStatus: e.target.value as 'បានទូទាត់' | 'ជំពាក់'
                        })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    >
                      <option value="បានទូទាត់">បានទូទាត់</option>
                      <option value="ជំពាក់">ជំពាក់</option>
                    </select>
                  </div>
                  <div className="flex items-end justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold cursor-pointer"
                    >
                      {editingExpenseId ? 'រក្សាទុក' : 'កត់ត្រាចំណាយ'}
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs whitespace-nowrap border-collapse">
                    <thead className="bg-[#3B66B0] text-white border-b border-blue-300/30">
                      <tr>
                        <th className="py-2.5 px-3 border-r border-white/15">កូដចំណាយ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">កាលបរិច្ឆេទ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">កូដផ្ទះ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">ប្រភេទ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">បរិយាយ</th>
                        <th className="py-2.5 px-3 text-right border-r border-white/15">បរិមាណ</th>
                        <th className="py-2.5 px-3 text-right border-r border-white/15">តម្លៃឯកតា</th>
                        <th className="py-2.5 px-3 text-right border-r border-white/15">សរុប (Auto)</th>
                        <th className="py-2.5 px-3 border-r border-white/15">អ្នកផ្គត់ផ្គង់/ជាង</th>
                        <th className="py-2.5 px-3 border-r border-white/15">ស្ថានភាព</th>
                        <th className="py-2.5 px-3 text-right">សកម្មភាព</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredExpenses.map((ex) => {
                        const rowTotal = Number(ex.qty || 0) * Number(ex.unitPriceUsd || 0);
                        return (
                          <tr key={ex.id} className="hover:bg-blue-950/35 transition-colors">
                            <td className="py-2.5 px-3 font-mono font-bold text-sky-300 border-r border-slate-800/70">
                              {ex.expenseCode}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-slate-300 border-r border-slate-800/70">
                              {ex.date}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[#F7CE5B] border-r border-slate-800/70">
                              {ex.houseCode}
                            </td>
                            <td className="py-2.5 px-3 text-slate-200 border-r border-slate-800/70">
                              {ex.category}
                            </td>
                            <td className="py-2.5 px-3 text-white border-r border-slate-800/70">
                              {ex.description}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-200 border-r border-slate-800/70">
                              {ex.qty} {ex.unit}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-300 border-r border-slate-800/70">
                              {fmtUsd(ex.unitPriceUsd)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono font-bold text-rose-300 border-r border-slate-800/70">
                              {fmtUsd(rowTotal)}
                            </td>
                            <td className="py-2.5 px-3 text-slate-300 border-r border-slate-800/70">
                              {ex.vendorOrWorker || '-'}
                            </td>
                            <td className="py-2.5 px-3 border-r border-slate-800/70">
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                  ex.paidStatus === 'បានទូទាត់'
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : 'bg-amber-500/15 text-amber-300'
                                }`}
                              >
                                {ex.paidStatus}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingExpenseId(ex.id);
                                    setExpenseForm({ ...ex });
                                    setShowExpenseForm(true);
                                  }}
                                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSaveExpenses(
                                      constructionExpenses.filter((item) => item.id !== ex.id)
                                    );
                                    showToast(`បានលុបចំណាយ ${ex.expenseCode}!`);
                                  }}
                                  className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {costSubTab === 'tasks' && (
            <>
              {showTaskForm && (
                <form
                  onSubmit={handleSaveTaskSubmit}
                  className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-5 grid grid-cols-4 gap-3.5"
                >
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">កូដការងារ</label>
                    <input
                      type="text"
                      value={taskForm.taskCode}
                      onChange={(e) => setTaskForm({ ...taskForm, taskCode: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-[#F7CE5B] font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">កូដផ្ទះ (HSE) *</label>
                    <select
                      value={taskForm.houseCode}
                      onChange={(e) => setTaskForm({ ...taskForm, houseCode: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    >
                      {houses.map((h) => (
                        <option key={h.id} value={h.houseCode}>
                          {h.houseCode} — {h.houseName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs text-slate-400 mb-1">ដំណាក់កាលការងារ *</label>
                    <input
                      type="text"
                      required
                      value={taskForm.phaseName}
                      onChange={(e) => setTaskForm({ ...taskForm, phaseName: e.target.value })}
                      placeholder="ឧ. ការងារគ្រឹះ និងបុកគ្រឹះ"
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ក្រុមជាងទទួលបន្ទុក</label>
                    <input
                      type="text"
                      value={taskForm.assignedTeam}
                      onChange={(e) => setTaskForm({ ...taskForm, assignedTeam: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ថវិកាប៉ាន់ស្មាន ($)</label>
                    <input
                      type="number"
                      value={taskForm.budgetUsd}
                      onChange={(e) =>
                        setTaskForm({ ...taskForm, budgetUsd: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ចំណាយជាក់ស្តែង ($)</label>
                    <input
                      type="number"
                      value={taskForm.actualCostUsd}
                      onChange={(e) =>
                        setTaskForm({ ...taskForm, actualCostUsd: Number(e.target.value) })
                      }
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">វឌ្ឍនភាព (%) & ស្ថានភាព</label>
                    <div className="grid grid-cols-2 gap-1.5">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={taskForm.completionPct}
                        onChange={(e) => {
                          const pct = Math.min(100, Math.max(0, Number(e.target.value)));
                          setTaskForm({
                            ...taskForm,
                            completionPct: pct,
                            status: pct === 100 ? 'រួចរាល់' : pct > 0 ? 'កំពុងធ្វើ' : 'មិនទាន់ធ្វើ'
                          });
                        }}
                        className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                      />
                      <select
                        value={taskForm.status}
                        onChange={(e) =>
                          setTaskForm({
                            ...taskForm,
                            status: e.target.value as ConstructionTaskStatus
                          })
                        }
                        className="px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      >
                        <option value="មិនទាន់ធ្វើ">មិនទាន់ធ្វើ</option>
                        <option value="កំពុងធ្វើ">កំពុងធ្វើ</option>
                        <option value="រួចរាល់">រួចរាល់</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-span-4 flex justify-end">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold cursor-pointer"
                    >
                      {editingTaskId ? 'រក្សាទុក' : 'បន្ថែមការងារ'}
                    </button>
                  </div>
                </form>
              )}

              <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs whitespace-nowrap border-collapse">
                    <thead className="bg-[#3B66B0] text-white border-b border-blue-300/30">
                      <tr>
                        <th className="py-2.5 px-3 border-r border-white/15">កូដការងារ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">កូដផ្ទះ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">ដំណាក់កាលការងារ</th>
                        <th className="py-2.5 px-3 border-r border-white/15">ក្រុមជាង</th>
                        <th className="py-2.5 px-3 text-right border-r border-white/15">ថវិកា</th>
                        <th className="py-2.5 px-3 text-right border-r border-white/15">ជាក់ស្តែង</th>
                        <th className="py-2.5 px-3 text-right border-r border-white/15">លម្អៀង (Auto)</th>
                        <th className="py-2.5 px-3 border-r border-white/15">វឌ្ឍនភាព</th>
                        <th className="py-2.5 px-3 border-r border-white/15">ស្ថានភាព</th>
                        <th className="py-2.5 px-3 text-right">សកម្មភាព</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {filteredTasks.map((t) => {
                        const variance = Number(t.budgetUsd || 0) - Number(t.actualCostUsd || 0);
                        return (
                          <tr key={t.id} className="hover:bg-blue-950/35 transition-colors">
                            <td className="py-2.5 px-3 font-mono font-bold text-sky-300 border-r border-slate-800/70">
                              {t.taskCode}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-[#F7CE5B] border-r border-slate-800/70">
                              {t.houseCode}
                            </td>
                            <td className="py-2.5 px-3 text-white font-medium border-r border-slate-800/70">
                              {t.phaseName}
                            </td>
                            <td className="py-2.5 px-3 text-slate-300 border-r border-slate-800/70">
                              {t.assignedTeam}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-200 border-r border-slate-800/70">
                              {fmtUsd(t.budgetUsd)}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono text-amber-300 border-r border-slate-800/70">
                              {fmtUsd(t.actualCostUsd)}
                            </td>
                            <td
                              className={`py-2.5 px-3 text-right font-mono font-bold border-r border-slate-800/70 ${
                                variance >= 0 ? 'text-emerald-400' : 'text-red-400'
                              }`}
                            >
                              {fmtUsd(variance)}
                            </td>
                            <td className="py-2.5 px-3 font-mono text-white border-r border-slate-800/70">
                              {t.completionPct}%
                            </td>
                            <td className="py-2.5 px-3 border-r border-slate-800/70">
                              <span
                                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                  t.status === 'រួចរាល់'
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : t.status === 'កំពុងធ្វើ'
                                    ? 'bg-amber-500/15 text-amber-300'
                                    : 'bg-slate-700/60 text-slate-300'
                                }`}
                              >
                                {t.status}
                              </span>
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingTaskId(t.id);
                                    setTaskForm({ ...t });
                                    setShowTaskForm(true);
                                  }}
                                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    onSaveTasks(
                                      constructionTasks.filter((item) => item.id !== t.id)
                                    );
                                    showToast(`បានលុបការងារ ${t.taskCode}!`);
                                  }}
                                  className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* ====================================================================
          IN-APP INSTALLMENT SCHEDULE & STATEMENT MODAL
         ==================================================================== */}
      {scheduleContract && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl rounded-2xl bg-[#091228] border border-[#D4A738]/70 shadow-2xl overflow-hidden">
            {(() => {
              const m = computeContractMetrics(
                scheduleContract,
                contractPayments,
                customers,
                houses
              );
              const ctrPayments = contractPayments.filter(
                (p) => p.contractCode === scheduleContract.contractCode
              );
              return (
                <>
                  <div className="px-5 py-4 bg-[#050A17] border-b border-[#D4A738]/30 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-mono text-[#F7CE5B]">
                        {scheduleContract.contractCode} · {scheduleContract.houseCode} ·{' '}
                        {scheduleContract.customerCode}
                      </div>
                      <h3 className="text-base font-bold text-white mt-0.5">
                        កាលវិភាគបង់ប្រាក់ & របាយការណ៍កិច្ចសន្យា
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setScheduleContract(null)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                    <div className="grid grid-cols-2 gap-3 bg-[#060C1D] border border-slate-800 rounded-xl p-3.5">
                      <div>
                        <div className="text-slate-400">អតិថិជន</div>
                        <div className="font-bold text-white text-sm mt-0.5">
                          {m.customer?.name || scheduleContract.customerCode}
                        </div>
                        <div className="text-slate-400 mt-0.5">{m.customer?.phone || '-'}</div>
                      </div>
                      <div>
                        <div className="text-slate-400">ផ្ទះ / ឡូត៍</div>
                        <div className="font-bold text-sky-300 text-sm mt-0.5">
                          {m.house?.houseName || scheduleContract.houseCode}
                        </div>
                        <div className="text-slate-400 mt-0.5">
                          {m.house?.zone} · {m.house?.lotNo}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2.5">
                      <div className="p-3 rounded-lg bg-[#060C1D] border border-slate-800">
                        <div className="text-slate-400">តម្លៃសុទ្ធ</div>
                        <div className="font-mono font-bold text-white text-sm mt-0.5">
                          {fmtUsd(m.netPriceUsd)}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#060C1D] border border-emerald-500/35">
                        <div className="text-emerald-300">បានបង់ ({m.paidPct}%)</div>
                        <div className="font-mono font-bold text-emerald-400 text-sm mt-0.5">
                          {fmtUsd(m.totalPaidUsd)}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#060C1D] border border-amber-500/35">
                        <div className="text-amber-300">នៅសល់</div>
                        <div className="font-mono font-bold text-amber-400 text-sm mt-0.5">
                          {fmtUsd(m.remainingUsd)}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-[#060C1D] border border-sky-500/35">
                        <div className="text-sky-300">
                          បង់/ខែ ({scheduleContract.installmentMonths}ខែ)
                        </div>
                        <div className="font-mono font-bold text-sky-300 text-sm mt-0.5">
                          {fmtUsd(m.monthlyInstallmentUsd)}
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="font-bold text-[#F7CE5B] mb-2">
                        ប្រវត្តិការបង់ប្រាក់ជាក់ស្តែង ({ctrPayments.length} វិក្កយបត្រ)
                      </div>
                      <table className="w-full text-left text-xs border border-slate-800 rounded-lg overflow-hidden">
                        <thead className="bg-slate-900 text-slate-300">
                          <tr>
                            <th className="py-2 px-3">វិក្កយបត្រ</th>
                            <th className="py-2 px-3">ថ្ងៃបង់</th>
                            <th className="py-2 px-3">ប្រភេទ</th>
                            <th className="py-2 px-3 text-right">ទឹកប្រាក់</th>
                            <th className="py-2 px-3">វិធី</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                          {ctrPayments.map((p) => (
                            <tr key={p.id}>
                              <td className="py-2 px-3 font-mono text-sky-300">{p.receiptNo}</td>
                              <td className="py-2 px-3 font-mono text-slate-300">{p.paymentDate}</td>
                              <td className="py-2 px-3 text-slate-200">{p.paymentType}</td>
                              <td className="py-2 px-3 text-right font-mono font-bold text-emerald-400">
                                {fmtUsd(p.amountUsd)}
                              </td>
                              <td className="py-2 px-3 text-slate-300">{p.method}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="px-5 py-3 bg-[#050A17] border-t border-slate-800 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white flex items-center gap-1.5 cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      <span>បោះពុម្ព</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const target = scheduleContract;
                        setScheduleContract(null);
                        handleQuickAddPaymentForContract(target);
                      }}
                      className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] text-xs font-bold cursor-pointer"
                    >
                      + កត់ត្រាការបង់ប្រាក់ថ្មី
                    </button>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
