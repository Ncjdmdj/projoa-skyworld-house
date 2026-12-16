import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  Receipt,
  Package,
  AlertTriangle,
  TrendingUp,
  Wallet,
  CheckCircle2,
  Printer,
  Download,
  ArrowDownCircle,
  ArrowUpCircle,
  ArrowLeft,
  History,
  X,
  Truck,
  Wrench,
  Users,
  Layers,
  Building2,
  Edit3,
  Phone,
  Calendar
} from 'lucide-react';
import { KhmerOrnateCard } from './KhmerTheme';
import {
  mergeLedgersWithProjects,
  type AccountRole,
  type MaterialInventoryItem,
  type ProjectExpenseCategory,
  type ProjectExpenseItem,
  type ProjectFinancialLedger,
  type ProjectItem,
  type ProjectPaymentItem
} from './types';

type SubTab = 'overview' | 'payments' | 'materials';

const EXPENSE_CATEGORIES: {
  id: ProjectExpenseCategory;
  label: string;
  enLabel: string;
  color: string;
  barColor: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'Labor',
    label: 'ប្រាក់ខែកម្មករ',
    enLabel: 'Labor & Workers',
    color: 'text-sky-400',
    barColor: 'bg-sky-500',
    icon: Users
  },
  {
    id: 'Transport',
    label: 'ថ្លៃដឹកជញ្ជូន',
    enLabel: 'Transportation',
    color: 'text-amber-400',
    barColor: 'bg-amber-500',
    icon: Truck
  },
  {
    id: 'Machinery',
    label: 'ថ្លៃម៉ាស៊ីន',
    enLabel: 'Machinery & Equipment',
    color: 'text-violet-400',
    barColor: 'bg-violet-500',
    icon: Wrench
  },
  {
    id: 'Other',
    label: 'ចំណាយផ្សេងៗ',
    enLabel: 'Other Expenses',
    color: 'text-slate-300',
    barColor: 'bg-slate-400',
    icon: Layers
  }
];

function fmtUsd(amount: number): string {
  const n = Number(amount || 0);
  const abs = Math.abs(n).toLocaleString(undefined, { maximumFractionDigits: 2 });
  return n < 0 ? `-$${abs}` : `$${abs}`;
}

function fmtQty(qty: number): string {
  const n = Number(qty || 0);
  return Number.isInteger(n) ? n.toLocaleString() : n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export function ProjectFinanceView({
  ledgers,
  materials,
  projects,
  companyName,
  companyPhone,
  companyAddress,
  currentUserName,
  currentRole,
  initialProjectId,
  initialSubTab,
  onBack,
  onSaveLedgers,
  onSaveMaterials,
  showToast,
  showError
}: {
  ledgers: ProjectFinancialLedger[];
  materials: MaterialInventoryItem[];
  projects: ProjectItem[];
  companyName: string;
  companyPhone: string;
  companyAddress: string;
  currentUserName: string;
  currentRole: AccountRole;
  initialProjectId?: number | null;
  initialSubTab?: SubTab;
  onBack?: () => void;
  onSaveLedgers: (next: ProjectFinancialLedger[]) => void;
  onSaveMaterials: (next: MaterialInventoryItem[]) => void;
  showToast: (msg: string) => void;
  showError: (msg: string) => void;
}) {
  const canEditFinance = currentRole === 'admin' || currentRole === 'manager';

  const effectiveLedgers = useMemo(
    () => mergeLedgersWithProjects(projects, ledgers),
    [projects, ledgers]
  );

  const [selectedProjectId, setSelectedProjectId] = useState<number>(() => {
    if (initialProjectId && effectiveLedgers.some((l) => l.id === initialProjectId)) return initialProjectId;
    return effectiveLedgers[0]?.id ?? 1;
  });

  useEffect(() => {
    if (initialProjectId && effectiveLedgers.some((l) => l.id === initialProjectId)) {
      setSelectedProjectId(initialProjectId);
    }
  }, [initialProjectId, effectiveLedgers]);

  const [subTab, setSubTab] = useState<SubTab>(() => {
    if (currentRole === 'staff') return 'materials';
    return initialSubTab || 'overview';
  });

  useEffect(() => {
    if (initialSubTab && currentRole !== 'staff') {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab, currentRole]);

  // New Project Ledger Modal
  const [showNewLedgerForm, setShowNewLedgerForm] = useState(false);
  const [newLedgerForm, setNewLedgerForm] = useState({
    projectCode: `Construction Project #00${ledgers.length + 1}`,
    projectName: '',
    customerName: '',
    customerPhone: '',
    location: 'Phnom Penh',
    contractPriceUsd: 80000,
    startDate: new Date().toISOString().slice(0, 10)
  });

  // Edit Contract Price inline
  const [editingContract, setEditingContract] = useState(false);
  const [contractPriceInput, setContractPriceInput] = useState('80000');

  // Add Payment form
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [paymentForm, setPaymentForm] = useState<{
    paymentType: ProjectPaymentItem['paymentType'];
    label: string;
    amountUsd: string;
    date: string;
    method: ProjectPaymentItem['method'];
    notes: string;
  }>({
    paymentType: 'Installment',
    label: 'បង់លើកទី 3',
    amountUsd: '15000',
    date: new Date().toISOString().slice(0, 10),
    method: 'ABA Bank',
    notes: ''
  });

  // Receipt Modal
  const [activeReceipt, setActiveReceipt] = useState<{
    payment: ProjectPaymentItem;
    paidBefore: number;
    paidAfter: number;
    remainingAfter: number;
  } | null>(null);

  // Add Construction Expense form (Labor / Transport / Machinery / Other)
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [expenseForm, setExpenseForm] = useState<{
    category: ProjectExpenseCategory;
    title: string;
    amountUsd: string;
    date: string;
    notes: string;
  }>({
    category: 'Labor',
    title: '',
    amountUsd: '',
    date: new Date().toISOString().slice(0, 10),
    notes: ''
  });

  // Add New Material form
  const [showAddMaterialForm, setShowAddMaterialForm] = useState(false);
  const [materialForm, setMaterialForm] = useState({
    name: '',
    unit: 'បាវ',
    purchasedQty: '',
    usedQty: '0',
    minAlertQty: '20',
    unitPriceUsd: '',
    supplierName: '',
    supplierPhone: '',
    lastPurchaseDate: new Date().toISOString().slice(0, 10)
  });

  // Stock In / Out Modal
  const [stockModal, setStockModal] = useState<{
    item: MaterialInventoryItem;
    mode: 'In' | 'Out';
  } | null>(null);
  const [stockQtyInput, setStockQtyInput] = useState('');
  const [stockPriceInput, setStockPriceInput] = useState('');
  const [stockSupplierInput, setStockSupplierInput] = useState('');
  const [stockDateInput, setStockDateInput] = useState(new Date().toISOString().slice(0, 10));
  const [stockNoteInput, setStockNoteInput] = useState('');

  // History Modal
  const [historyItem, setHistoryItem] = useState<MaterialInventoryItem | null>(null);

  const activeLedger = useMemo(
    () => effectiveLedgers.find((l) => l.id === selectedProjectId) || effectiveLedgers[0],
    [effectiveLedgers, selectedProjectId]
  );

  const linkedHouse = useMemo(
    () => (activeLedger ? projects.find((p) => p.id === activeLedger.id) || null : null),
    [projects, activeLedger]
  );

  const projectMaterials = useMemo(() => {
    if (!activeLedger) return [];
    return materials.filter((m) => m.projectId === activeLedger.id);
  }, [materials, activeLedger]);

  const lowStockItems = useMemo(() => {
    return projectMaterials.filter((m) => Number(m.purchasedQty) - Number(m.usedQty) <= Number(m.minAlertQty));
  }, [projectMaterials]);

  const allLowStockCount = useMemo(
    () => materials.filter((m) => Number(m.purchasedQty) - Number(m.usedQty) <= Number(m.minAlertQty)).length,
    [materials]
  );

  // Financial Calculations for Active Project
  const stats = useMemo(() => {
    if (!activeLedger) {
      return {
        contractPrice: 0,
        depositTotal: 0,
        installmentsTotal: 0,
        paidTotal: 0,
        remainingBalance: 0,
        paidPct: 0,
        remainingPct: 100,
        materialCost: 0,
        laborCost: 0,
        transportCost: 0,
        machineryCost: 0,
        otherCost: 0,
        totalConstructionCost: 0,
        totalProfit: 0,
        profitMarginPct: 0
      };
    }

    const contractPrice = Number(activeLedger.contractPriceUsd || 0);
    const depositTotal = activeLedger.payments
      .filter((p) => p.paymentType === 'Deposit')
      .reduce((s, p) => s + Number(p.amountUsd || 0), 0);
    const installmentsTotal = activeLedger.payments
      .filter((p) => p.paymentType !== 'Deposit')
      .reduce((s, p) => s + Number(p.amountUsd || 0), 0);
    const paidTotal = depositTotal + installmentsTotal;
    const remainingBalance = Math.max(0, contractPrice - paidTotal);
    const paidPct = contractPrice > 0 ? Math.min(100, Math.round((paidTotal / contractPrice) * 1000) / 10) : 0;
    const remainingPct = Math.max(0, Math.round((100 - paidPct) * 10) / 10);

    const materialCost = projectMaterials.reduce(
      (s, m) => s + Number(m.totalCostUsd ?? Number(m.purchasedQty) * Number(m.unitPriceUsd)),
      0
    );
    const sumCat = (cat: ProjectExpenseCategory) =>
      activeLedger.expenses
        .filter((e) => e.category === cat)
        .reduce((s, e) => s + Number(e.amountUsd || 0), 0);

    const laborCost = sumCat('Labor');
    const transportCost = sumCat('Transport');
    const machineryCost = sumCat('Machinery');
    const otherCost = sumCat('Other');
    const totalConstructionCost = materialCost + laborCost + transportCost + machineryCost + otherCost;
    const totalProfit = contractPrice - totalConstructionCost;
    const profitMarginPct = contractPrice > 0 ? Math.round((totalProfit / contractPrice) * 1000) / 10 : 0;

    return {
      contractPrice,
      depositTotal,
      installmentsTotal,
      paidTotal,
      remainingBalance,
      paidPct,
      remainingPct,
      materialCost,
      laborCost,
      transportCost,
      machineryCost,
      otherCost,
      totalConstructionCost,
      totalProfit,
      profitMarginPct
    };
  }, [activeLedger, projectMaterials]);

  // Payment running history
  const paymentRowsWithBalance = useMemo(() => {
    if (!activeLedger) return [];
    const sortedAsc = [...activeLedger.payments].sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.id - b.id;
    });
    let cumulative = 0;
    return sortedAsc.map((p) => {
      const paidBefore = cumulative;
      cumulative += Number(p.amountUsd || 0);
      const remainingAfter = Math.max(0, Number(activeLedger.contractPriceUsd || 0) - cumulative);
      return {
        payment: p,
        paidBefore,
        paidAfter: cumulative,
        remainingAfter
      };
    });
  }, [activeLedger]);

  // Handlers
  const handleCreateLedger = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLedgerForm.projectName.trim()) {
      showError('សូមបញ្ចូលឈ្មោះគម្រោង!');
      return;
    }
    const newId = Date.now();
    const created: ProjectFinancialLedger = {
      id: newId,
      projectCode: newLedgerForm.projectCode.trim() || `Construction Project #00${ledgers.length + 1}`,
      projectName: newLedgerForm.projectName.trim(),
      customerName: newLedgerForm.customerName.trim() || 'អតិថិជនថ្មី',
      customerPhone: newLedgerForm.customerPhone.trim() || '+855 12 000 000',
      location: newLedgerForm.location.trim() || 'Phnom Penh',
      contractPriceUsd: Number(newLedgerForm.contractPriceUsd) || 0,
      startDate: newLedgerForm.startDate,
      payments: [],
      expenses: []
    };
    onSaveLedgers([created, ...effectiveLedgers]);
    setSelectedProjectId(newId);
    setShowNewLedgerForm(false);
    setNewLedgerForm({
      projectCode: `Construction Project #00${effectiveLedgers.length + 2}`,
      projectName: '',
      customerName: '',
      customerPhone: '',
      location: 'Phnom Penh',
      contractPriceUsd: 80000,
      startDate: new Date().toISOString().slice(0, 10)
    });
    showToast('បានបង្កើតគម្រោងហិរញ្ញវត្ថុថ្មីដោយជោគជ័យ!');
  };

  const handleSaveContractPrice = () => {
    if (!activeLedger) return;
    const price = Number(contractPriceInput);
    if (isNaN(price) || price < 0) {
      showError('សូមបញ្ចូលតម្លៃកិច្ចសន្យាឱ្យបានត្រឹមត្រូវ!');
      return;
    }
    onSaveLedgers(
      effectiveLedgers.map((l) => (l.id === activeLedger.id ? { ...l, contractPriceUsd: price } : l))
    );
    setEditingContract(false);
    showToast('បានកែប្រែតម្លៃកិច្ចសន្យាសាងសង់!');
  };

  const handleAddPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLedger) return;
    const amt = Number(paymentForm.amountUsd);
    if (!amt || amt <= 0) {
      showError('សូមបញ្ចូលចំនួនទឹកប្រាក់ដែលបានបង់ (> 0)!');
      return;
    }
    const nextNum = activeLedger.payments.length + 1;
    const codeDigits = activeLedger.projectCode.replace(/\D/g, '').slice(-3) || '001';
    const receiptNo = `RCP-${codeDigits.padStart(3, '0')}-${String(nextNum).padStart(2, '0')}`;
    const newPayment: ProjectPaymentItem = {
      id: Date.now(),
      receiptNo,
      paymentType: paymentForm.paymentType,
      label:
        paymentForm.label.trim() ||
        (paymentForm.paymentType === 'Deposit'
          ? 'ប្រាក់កក់ (Deposit)'
          : paymentForm.paymentType === 'Final Payment'
          ? 'បង់ផ្តាច់ (Final Payment)'
          : `បង់លើកទី ${nextNum}`),
      amountUsd: amt,
      date: paymentForm.date || new Date().toISOString().slice(0, 10),
      method: paymentForm.method,
      receivedBy: currentUserName || 'Skyworld Admin',
      notes: paymentForm.notes.trim()
    };

    const updated = effectiveLedgers.map((l) =>
      l.id === activeLedger.id ? { ...l, payments: [...l.payments, newPayment] } : l
    );
    onSaveLedgers(updated);
    setShowPaymentForm(false);
    setPaymentForm({
      paymentType: 'Installment',
      label: `បង់លើកទី ${nextNum + 1}`,
      amountUsd: '',
      date: new Date().toISOString().slice(0, 10),
      method: 'ABA Bank',
      notes: ''
    });
    showToast(`បានកត់ត្រាការបង់ប្រាក់ (${receiptNo}) និងគណនាប្រាក់នៅសល់រួចរាល់!`);
  };

  const handleDeletePayment = (paymentId: number) => {
    if (!activeLedger) return;
    onSaveLedgers(
      effectiveLedgers.map((l) =>
        l.id === activeLedger.id
          ? { ...l, payments: l.payments.filter((p) => p.id !== paymentId) }
          : l
      )
    );
    showToast('បានលុបកំណត់ត្រាបង់ប្រាក់!');
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLedger) return;
    const amt = Number(expenseForm.amountUsd);
    if (!expenseForm.title.trim() || !amt || amt <= 0) {
      showError('សូមបញ្ចូលបរិយាយ និងទឹកប្រាក់ចំណាយ (> 0)!');
      return;
    }
    const newExp: ProjectExpenseItem = {
      id: Date.now(),
      category: expenseForm.category,
      title: expenseForm.title.trim(),
      amountUsd: amt,
      date: expenseForm.date || new Date().toISOString().slice(0, 10),
      notes: expenseForm.notes.trim()
    };
    onSaveLedgers(
      effectiveLedgers.map((l) =>
        l.id === activeLedger.id ? { ...l, expenses: [newExp, ...l.expenses] } : l
      )
    );
    setShowExpenseForm(false);
    setExpenseForm({
      category: 'Labor',
      title: '',
      amountUsd: '',
      date: new Date().toISOString().slice(0, 10),
      notes: ''
    });
    showToast('បានបន្ថែមចំណាយ និងគណនាចំណេញសរុបឡើងវិញដោយស្វ័យប្រវត្តិ!');
  };

  const handleDeleteExpense = (expenseId: number) => {
    if (!activeLedger) return;
    onSaveLedgers(
      effectiveLedgers.map((l) =>
        l.id === activeLedger.id
          ? { ...l, expenses: l.expenses.filter((ex) => ex.id !== expenseId) }
          : l
      )
    );
    showToast('បានលុបកំណត់ត្រាចំណាយ!');
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeLedger) return;
    const purchased = Number(materialForm.purchasedQty);
    const used = Math.max(0, Number(materialForm.usedQty || 0));
    const unitPrice = Number(materialForm.unitPriceUsd);
    if (!materialForm.name.trim() || purchased <= 0 || unitPrice < 0) {
      showError('សូមបញ្ចូលឈ្មោះសម្ភារៈ បរិមាណទិញចូល និងតម្លៃឱ្យបានត្រឹមត្រូវ!');
      return;
    }
    const totalCost = Math.round(purchased * unitPrice * 100) / 100;
    const newMat: MaterialInventoryItem = {
      id: Date.now(),
      projectId: activeLedger.id,
      name: materialForm.name.trim(),
      unit: materialForm.unit.trim() || 'ឯកតា',
      purchasedQty: purchased,
      usedQty: used,
      minAlertQty: Math.max(0, Number(materialForm.minAlertQty || 0)),
      unitPriceUsd: unitPrice,
      totalCostUsd: totalCost,
      supplierName: materialForm.supplierName.trim() || 'អ្នកផ្គត់ផ្គង់ទូទៅ',
      supplierPhone: materialForm.supplierPhone.trim(),
      lastPurchaseDate: materialForm.lastPurchaseDate || new Date().toISOString().slice(0, 10),
      movements: [
        {
          id: Date.now() + 1,
          type: 'In',
          qty: purchased,
          unitPriceUsd: unitPrice,
          totalCostUsd: totalCost,
          supplierName: materialForm.supplierName.trim() || 'អ្នកផ្គត់ផ្គង់ទូទៅ',
          date: materialForm.lastPurchaseDate || new Date().toISOString().slice(0, 10),
          notes: 'បញ្ចូលស្តុកដំបូង'
        }
      ]
    };
    onSaveMaterials([newMat, ...materials]);
    setShowAddMaterialForm(false);
    setMaterialForm({
      name: '',
      unit: 'បាវ',
      purchasedQty: '',
      usedQty: '0',
      minAlertQty: '20',
      unitPriceUsd: '',
      supplierName: '',
      supplierPhone: '',
      lastPurchaseDate: new Date().toISOString().slice(0, 10)
    });
    showToast('បានបន្ថែមសម្ភារៈចូលឃ្លាំង និងគណនាថ្លៃសម្ភារៈរួចរាល់!');
  };

  const openStockModal = (item: MaterialInventoryItem, mode: 'In' | 'Out') => {
    setStockModal({ item, mode });
    setStockQtyInput('');
    setStockPriceInput(String(item.unitPriceUsd));
    setStockSupplierInput(item.supplierName);
    setStockDateInput(new Date().toISOString().slice(0, 10));
    setStockNoteInput('');
  };

  const handleStockMovementSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!stockModal) return;
    const qty = Number(stockQtyInput);
    if (!qty || qty <= 0) {
      showError('សូមបញ្ចូលបរិមាណឱ្យធំជាង 0!');
      return;
    }

    const { item, mode } = stockModal;
    const currentRemaining = Math.max(0, Number(item.purchasedQty) - Number(item.usedQty));

    if (mode === 'Out' && qty > currentRemaining) {
      showError(`បរិមាណប្រើប្រាស់ (${qty}) លើសពីស្តុកនៅសល់ក្នុងឃ្លាំង (${currentRemaining} ${item.unit})!`);
      return;
    }

    const unitPrice = mode === 'In' ? Number(stockPriceInput || item.unitPriceUsd) : item.unitPriceUsd;
    const addedCost = mode === 'In' ? Math.round(qty * unitPrice * 100) / 100 : 0;

    const updated = materials.map((m) => {
      if (m.id !== item.id) return m;
      const nextPurchased = mode === 'In' ? Number(m.purchasedQty) + qty : Number(m.purchasedQty);
      const nextUsed = mode === 'Out' ? Number(m.usedQty) + qty : Number(m.usedQty);
      const prevCost = Number(m.totalCostUsd ?? Number(m.purchasedQty) * Number(m.unitPriceUsd));
      const nextCost = mode === 'In' ? Math.round((prevCost + addedCost) * 100) / 100 : prevCost;
      const movement = {
        id: Date.now(),
        type: mode,
        qty,
        unitPriceUsd: mode === 'In' ? unitPrice : undefined,
        totalCostUsd: mode === 'In' ? addedCost : undefined,
        supplierName: mode === 'In' ? stockSupplierInput.trim() || m.supplierName : undefined,
        date: stockDateInput || new Date().toISOString().slice(0, 10),
        notes: stockNoteInput.trim() || (mode === 'In' ? 'ទិញបន្ថែមចូលឃ្លាំង' : 'ដកប្រើប្រាស់នៅការដ្ឋាន')
      };
      return {
        ...m,
        purchasedQty: nextPurchased,
        usedQty: nextUsed,
        unitPriceUsd: mode === 'In' ? unitPrice : m.unitPriceUsd,
        totalCostUsd: nextCost,
        supplierName: mode === 'In' && stockSupplierInput.trim() ? stockSupplierInput.trim() : m.supplierName,
        lastPurchaseDate: mode === 'In' ? stockDateInput : m.lastPurchaseDate,
        movements: [movement, ...(m.movements || [])]
      };
    });

    onSaveMaterials(updated);
    setStockModal(null);
    showToast(
      mode === 'In'
        ? `បានបញ្ចូលស្តុក ${item.name} ចំនួន +${qty} ${item.unit}!`
        : `បានកត់ត្រាការប្រើប្រាស់ ${item.name} ចំនួន -${qty} ${item.unit}!`
    );
  };

  const handleDownloadReceipt = (receiptData: NonNullable<typeof activeReceipt>) => {
    if (!activeLedger) return;
    const { payment, paidAfter, remainingAfter } = receiptData;
    const html = `<!doctype html>
<html lang="km">
<head>
<meta charset="utf-8" />
<title>Receipt ${payment.receiptNo} - ${companyName}</title>
<style>
  body { font-family: 'Kantumruy Pro', Arial, sans-serif; background: #f8fafc; color: #0f172a; padding: 32px; }
  .card { max-width: 680px; margin: 0 auto; background: #ffffff; border: 2px solid #d4a738; border-radius: 14px; padding: 32px; box-shadow: 0 10px 30px rgba(0,0,0,0.08); }
  .header { display: flex; justify-content: space-between; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 20px; }
  .brand { font-size: 20px; font-weight: 800; color: #0b152e; }
  .sub { font-size: 12px; color: #475569; margin-top: 4px; }
  .badge { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; padding: 4px 12px; border-radius: 999px; font-weight: 700; font-size: 12px; height: fit-content; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; font-size: 13px; }
  .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 12px; }
  .label { font-size: 11px; color: #64748b; margin-bottom: 4px; }
  .val { font-weight: 700; color: #0f172a; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
  th, td { border-bottom: 1px solid #e2e8f0; padding: 10px 8px; text-align: left; }
  th { background: #f1f5f9; color: #334155; }
  .right { text-align: right; font-family: monospace; font-weight: 700; }
  .total-row td { font-size: 15px; font-weight: 800; background: #fffbeb; color: #92400e; }
  .footer { margin-top: 28px; display: flex; justify-content: space-between; font-size: 12px; color: #475569; }
</style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div>
        <div class="brand">${companyName}</div>
        <div class="sub">${companyAddress} · ${companyPhone}</div>
      </div>
      <div class="badge">វិក្កយបត្របង់ប្រាក់ / RECEIPT</div>
    </div>
    <div class="grid">
      <div class="box">
        <div class="label">លេខវិក្កយបត្រ (Receipt No.)</div>
        <div class="val">${payment.receiptNo}</div>
        <div class="label" style="margin-top:8px;">កាលបរិច្ឆេទ (Date)</div>
        <div class="val">${payment.date}</div>
      </div>
      <div class="box">
        <div class="label">អតិថិជន (Customer)</div>
        <div class="val">${activeLedger.customerName}</div>
        <div class="sub">${activeLedger.customerPhone}</div>
        <div class="label" style="margin-top:8px;">គម្រោង (Project)</div>
        <div class="val">${activeLedger.projectCode}</div>
      </div>
    </div>
    <table>
      <thead>
        <tr>
          <th>បរិយាយការបង់ប្រាក់</th>
          <th>វិធីសាស្ត្រទូទាត់</th>
          <th class="right">ទឹកប្រាក់ (USD)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>${payment.label} (${payment.paymentType})</td>
          <td>${payment.method}</td>
          <td class="right">${fmtUsd(payment.amountUsd)}</td>
        </tr>
        <tr>
          <td colspan="2">តម្លៃកិច្ចសន្យាសរុប (Contract Price)</td>
          <td class="right">${fmtUsd(activeLedger.contractPriceUsd)}</td>
        </tr>
        <tr>
          <td colspan="2">ប្រាក់បានបង់សរុបគិតត្រឹមថ្ងៃនេះ (Total Paid)</td>
          <td class="right">${fmtUsd(paidAfter)}</td>
        </tr>
        <tr class="total-row">
          <td colspan="2">ប្រាក់នៅសល់ត្រូវបង់បន្ត (Remaining Balance)</td>
          <td class="right">${fmtUsd(remainingAfter)}</td>
        </tr>
      </tbody>
    </table>
    <div class="footer">
      <div>អ្នកទទួលប្រាក់៖ <strong>${payment.receivedBy}</strong></div>
      <div>សូមអរគុណសម្រាប់ការទុកចិត្ត!</div>
    </div>
  </div>
</body>
</html>`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${payment.receiptNo}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`បានទាញយកវិក្កយបត្រ ${payment.receiptNo}!`);
  };

  if (!activeLedger) {
    return null;
  }

  return (
    <div className="space-y-6">
      {/* Top Header & Project Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-2 rounded-xl bg-[#091228] hover:bg-[#132142] border border-[#D4A738]/65 text-xs font-bold text-[#F9D66B] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>ផ្ទះទាំងអស់</span>
            </button>
          )}
          {linkedHouse && (
            <img
              src={linkedHouse.image}
              alt={linkedHouse.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/service-1.jpg';
              }}
              className="w-12 h-12 rounded-xl object-cover border border-[#D4A738]/70 shrink-0"
            />
          )}
          <div>
            <h2 className="text-xl font-bold text-white">
              {linkedHouse
                ? `${linkedHouse.title} (${linkedHouse.khTitle}) — ហិរញ្ញវត្ថុ & សម្ភារៈ`
                : 'ហិរញ្ញវត្ថុគម្រោង ការបង់ប្រាក់ សម្ភារៈ និងគណនាចំណេញ'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {linkedHouse
                ? `${linkedHouse.width} × ${linkedHouse.length} (${linkedHouse.area}) · ${linkedHouse.floors} ជាន់ · ${linkedHouse.location}`
                : 'តាមដានប្រាក់កក់ ប្រាក់បង់រាល់លើក ប្រាក់នៅសល់ សម្ភារៈឃ្លាំង និងគណនាចំណេញសរុបដោយស្វ័យប្រវត្តិ'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#091228] border border-[#D4A738]/65">
            <Building2 className="w-4 h-4 text-[#F6CC54] shrink-0" />
            <select
              value={activeLedger.id}
              onChange={(e) => {
                setSelectedProjectId(Number(e.target.value));
                setEditingContract(false);
              }}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              {effectiveLedgers.map((l) => (
                <option key={l.id} value={l.id} className="bg-[#0A1328]">
                  {l.projectCode} — {l.projectName}
                </option>
              ))}
            </select>
          </div>

          {canEditFinance && (
            <button
              type="button"
              onClick={() => setShowNewLedgerForm((p) => !p)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs flex items-center gap-1.5 cursor-pointer"
            >
              {showNewLedgerForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>{showNewLedgerForm ? 'បិទទម្រង់' : 'បង្កើតគម្រោងហិរញ្ញវត្ថុថ្មី'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Create New Project Financial Ledger Form */}
      {showNewLedgerForm && canEditFinance && (
        <form
          onSubmit={handleCreateLedger}
          className="rounded-xl bg-[#091228] border border-[#D4A738]/75 p-5 grid grid-cols-4 gap-4"
        >
          <div className="col-span-4 flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-sm font-bold text-[#F9D66B]">បង្កើតកំណត់ត្រាហិរញ្ញវត្ថុគម្រោងថ្មី</div>
            {projects.length > 0 && (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">ទាញពីគម្រោងស្រាប់៖</span>
                <select
                  onChange={(e) => {
                    const p = projects.find((pr) => pr.id === Number(e.target.value));
                    if (p) {
                      setNewLedgerForm((prev) => ({
                        ...prev,
                        projectName: `${p.title} (${p.khTitle})`,
                        location: p.location,
                        contractPriceUsd: Number(p.price) || 80000
                      }));
                    }
                  }}
                  className="px-2.5 py-1 rounded bg-[#0B1120] border border-slate-700 text-xs text-white"
                  defaultValue=""
                >
                  <option value="" disabled>
                    -- ជ្រើសរើសម៉ូដែល --
                  </option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} (${Number(p.price).toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">លេខកូដគម្រោង *</label>
            <input
              type="text"
              required
              value={newLedgerForm.projectCode}
              onChange={(e) => setNewLedgerForm({ ...newLedgerForm, projectCode: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ឈ្មោះគម្រោងសាងសង់ *</label>
            <input
              type="text"
              required
              value={newLedgerForm.projectName}
              onChange={(e) => setNewLedgerForm({ ...newLedgerForm, projectName: e.target.value })}
              placeholder="ឧ. វីឡាទំនើបគម្រោង #003"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ឈ្មោះអតិថិជន *</label>
            <input
              type="text"
              required
              value={newLedgerForm.customerName}
              onChange={(e) => setNewLedgerForm({ ...newLedgerForm, customerName: e.target.value })}
              placeholder="ឧ. លោក សុខ ដារ៉ា"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">លេខទូរស័ព្ទអតិថិជន</label>
            <input
              type="text"
              value={newLedgerForm.customerPhone}
              onChange={(e) => setNewLedgerForm({ ...newLedgerForm, customerPhone: e.target.value })}
              placeholder="+855 12 345 678"
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">តម្លៃកិច្ចសន្យាសាងសង់ ($ USD) *</label>
            <input
              type="number"
              required
              min={0}
              value={newLedgerForm.contractPriceUsd}
              onChange={(e) =>
                setNewLedgerForm({ ...newLedgerForm, contractPriceUsd: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ទីតាំងគម្រោង</label>
            <input
              type="text"
              value={newLedgerForm.location}
              onChange={(e) => setNewLedgerForm({ ...newLedgerForm, location: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-slate-400 mb-1.5">ថ្ងៃចាប់ផ្តើម</label>
            <input
              type="date"
              value={newLedgerForm.startDate}
              onChange={(e) => setNewLedgerForm({ ...newLedgerForm, startDate: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold text-xs cursor-pointer"
            >
              រក្សាទុកគម្រោងថ្មី
            </button>
          </div>
        </form>
      )}

      {/* Sub-Tabs Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#091228] border border-[#D4A738]/55">
          {canEditFinance && (
            <>
              <button
                type="button"
                onClick={() => setSubTab('overview')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  subTab === 'overview'
                    ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022]'
                    : 'text-slate-300 hover:text-[#F9D66B]'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5" />
                <span>ទិដ្ឋភាពគម្រោង &amp; ចំណេញ (Overview &amp; Profit)</span>
              </button>
              <button
                type="button"
                onClick={() => setSubTab('payments')}
                className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  subTab === 'payments'
                    ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022]'
                    : 'text-slate-300 hover:text-[#F9D66B]'
                }`}
              >
                <Wallet className="w-3.5 h-3.5" />
                <span>ការបង់ប្រាក់ &amp; វិក្កយបត្រ ({activeLedger.payments.length})</span>
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => setSubTab('materials')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
              subTab === 'materials'
                ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022]'
                : 'text-slate-300 hover:text-[#F9D66B]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>សម្ភារៈសាងសង់ &amp; ឃ្លាំង ({projectMaterials.length})</span>
            {lowStockItems.length > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-rose-600 text-white text-[10px] font-mono">
                {lowStockItems.length} ជិតអស់
              </span>
            )}
          </button>
        </div>

        <div className="text-xs text-slate-300 flex items-center gap-3">
          <span>
            អតិថិជន៖ <strong className="text-[#F9D66B]">{activeLedger.customerName}</strong>
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-slate-400">
            <Phone className="w-3 h-3" /> {activeLedger.customerPhone}
          </span>
        </div>
      </div>

      {/* Low Stock Global Alert Strip (always visible if any material in active project is low) */}
      {lowStockItems.length > 0 && (
        <div className="rounded-xl bg-amber-950/50 border border-amber-500/70 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-amber-200">
                ការជូនដំណឹងស្តុកសម្ភារៈជិតអស់ ({lowStockItems.length} មុខនៅក្នុង {activeLedger.projectCode})
              </div>
              <div className="text-[11px] text-amber-100/85 mt-0.5 flex flex-wrap gap-x-3 gap-y-1">
                {lowStockItems.map((m) => {
                  const rem = Math.max(0, Number(m.purchasedQty) - Number(m.usedQty));
                  return (
                    <span key={m.id}>
                      • <strong>{m.name}</strong>: នៅសល់{' '}
                      <span className="font-mono font-bold text-rose-300">
                        {fmtQty(rem)} {m.unit}
                      </span>{' '}
                      (កម្រិតប្រកាសអាសន្ន ≤ {fmtQty(m.minAlertQty)} {m.unit})
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSubTab('materials')}
            className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#091022] font-bold text-xs cursor-pointer shrink-0"
          >
            គ្រប់គ្រងឃ្លាំងសម្ភារៈ →
          </button>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 1: PROJECT FINANCIAL OVERVIEW & AUTOMATIC PROFIT CALCULATOR
         ===================================================================== */}
      {subTab === 'overview' && canEditFinance && (
        <div className="space-y-6">
          {/* Project Financial Overview Card */}
          <KhmerOrnateCard showFlower className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4A738]/25 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#F6CC54]">
                  3. PROJECT FINANCIAL OVERVIEW
                </div>
                <h3 className="text-xl font-extrabold text-white mt-0.5">
                  {activeLedger.projectCode} — <span className="text-[#F9D66B]">{activeLedger.projectName}</span>
                </h3>
                <div className="text-xs text-slate-400 mt-1 flex flex-wrap items-center gap-3">
                  <span>ទីតាំង៖ {activeLedger.location}</span>
                  <span>·</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" /> ចាប់ផ្តើម៖ {activeLedger.startDate}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {editingContract ? (
                  <div className="flex items-center gap-2 bg-[#050A17] border border-[#D4A738]/60 rounded-lg p-1.5">
                    <input
                      type="number"
                      value={contractPriceInput}
                      onChange={(e) => setContractPriceInput(e.target.value)}
                      className="w-28 px-2 py-1 rounded bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                    <button
                      type="button"
                      onClick={handleSaveContractPrice}
                      className="px-2.5 py-1 rounded bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                    >
                      រក្សាទុក
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingContract(false)}
                      className="px-2 py-1 rounded bg-slate-800 text-slate-300 text-xs cursor-pointer"
                    >
                      បិទ
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setContractPriceInput(String(activeLedger.contractPriceUsd));
                      setEditingContract(true);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#091228] hover:bg-[#132142] border border-[#D4A738]/55 text-xs text-[#F9D66B] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>កែប្រែតម្លៃកិច្ចសន្យា</span>
                  </button>
                )}
              </div>
            </div>

            {/* 4 Key Overview Cards */}
            <div className="grid grid-cols-4 gap-4">
              <div className="rounded-xl bg-[#060C1D]/90 border border-[#D4A738]/50 p-4">
                <div className="text-xs text-slate-400">តម្លៃកិច្ចសន្យា (Contract Price)</div>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1.5">
                  {fmtUsd(stats.contractPrice)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">តម្លៃសាងសង់ផ្ទះសរុប</div>
              </div>

              <div className="rounded-xl bg-[#060C1D]/90 border border-emerald-500/45 p-4">
                <div className="text-xs text-emerald-300">បានបង់សរុប (Paid)</div>
                <div className="text-2xl font-extrabold text-emerald-400 font-mono tabular-nums mt-1.5">
                  {fmtUsd(stats.paidTotal)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  កក់ {fmtUsd(stats.depositTotal)} · បង់បន្ត {fmtUsd(stats.installmentsTotal)}
                </div>
              </div>

              <div className="rounded-xl bg-[#060C1D]/90 border border-amber-500/45 p-4">
                <div className="text-xs text-amber-300">ប្រាក់នៅសល់ (Remaining)</div>
                <div className="text-2xl font-extrabold text-amber-400 font-mono tabular-nums mt-1.5">
                  {fmtUsd(stats.remainingBalance)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">គណនាដោយស្វ័យប្រវត្តិ (Contract − Paid)</div>
              </div>

              <div className="rounded-xl bg-[#060C1D]/90 border border-sky-500/45 p-4">
                <div className="text-xs text-sky-300">ចំណាយសម្ភារៈ (Material Cost)</div>
                <div className="text-2xl font-extrabold text-sky-400 font-mono tabular-nums mt-1.5">
                  {fmtUsd(stats.materialCost)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  សម្ភារៈ {projectMaterials.length} មុខក្នុងគម្រោង
                </div>
              </div>
            </div>

            {/* Payment Progress Bar */}
            <div className="rounded-xl bg-[#050A17]/80 border border-[#D4A738]/30 p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-white">វឌ្ឍនភាពការទូទាត់ (Payment Progress)</span>
                <div className="flex items-center gap-4 font-mono tabular-nums">
                  <span className="text-emerald-400">{stats.paidPct}% Paid</span>
                  <span className="text-amber-400">{stats.remainingPct}% Remaining</span>
                </div>
              </div>
              <div className="w-full h-3.5 rounded-full bg-slate-800/90 overflow-hidden border border-slate-700/80 flex">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-[#F9D66B] transition-all duration-500"
                  style={{ width: `${stats.paidPct}%` }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>បានបង់ {fmtUsd(stats.paidTotal)} នៃ {fmtUsd(stats.contractPrice)}</span>
                <span>នៅសល់ត្រូវបង់ {fmtUsd(stats.remainingBalance)}</span>
              </div>
            </div>
          </KhmerOrnateCard>

          {/* 4. AUTOMATIC PROFIT & TOTAL CONSTRUCTION COST CALCULATOR */}
          <KhmerOrnateCard className="p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D4A738]/25 pb-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#F6CC54]">
                  4. AUTOMATIC PROFIT &amp; CONSTRUCTION COST ANALYSIS
                </div>
                <h3 className="text-lg font-extrabold text-white mt-0.5">
                  គណនាចំណេញសរុប និងចំណាយសាងសង់សរុបដោយស្វ័យប្រវត្តិ
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  រូបមន្ត៖ <span className="text-[#F9D66B] font-semibold">ចំណេញសរុប = តម្លៃកិច្ចសន្យា − ចំណាយសាងសង់សរុប</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowExpenseForm((p) => !p)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {showExpenseForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showExpenseForm ? 'បិទទម្រង់' : 'កត់ត្រាចំណាយសាងសង់ថ្មី'}</span>
              </button>
            </div>

            {/* Formula Highlight Banner */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-xl bg-[#070E20] border border-slate-700/80 p-4">
                <div className="text-xs text-slate-400">តម្លៃកិច្ចសន្យា (Contract Price)</div>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                  {fmtUsd(stats.contractPrice)}
                </div>
              </div>
              <div className="rounded-xl bg-[#070E20] border border-rose-500/45 p-4">
                <div className="text-xs text-rose-300">ចំណាយសាងសង់សរុប (5 ផ្នែករួមបញ្ចូលគ្នា)</div>
                <div className="text-2xl font-extrabold text-rose-400 font-mono tabular-nums mt-1">
                  − {fmtUsd(stats.totalConstructionCost)}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  សម្ភារៈ + កម្មករ + ដឹកជញ្ជូន + ម៉ាស៊ីន + ផ្សេងៗ
                </div>
              </div>
              <div
                className={`rounded-xl border p-4 ${
                  stats.totalProfit >= 0
                    ? 'bg-emerald-950/40 border-emerald-500/60'
                    : 'bg-rose-950/40 border-rose-500/60'
                }`}
              >
                <div className="text-xs text-[#F9D66B] font-bold">ចំណេញសរុប (Total Net Profit)</div>
                <div
                  className={`text-2xl font-extrabold font-mono tabular-nums mt-1 ${
                    stats.totalProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {fmtUsd(stats.totalProfit)}
                </div>
                <div className="text-[11px] text-slate-300 mt-1">
                  អត្រាចំណេញ (Profit Margin):{' '}
                  <strong className="font-mono text-[#F9D66B]">{stats.profitMarginPct}%</strong>
                </div>
              </div>
            </div>

            {/* 5 Cost Categories Breakdown */}
            <div className="rounded-xl bg-[#050A17]/80 border border-[#D4A738]/30 p-4 space-y-3">
              <div className="text-xs font-bold text-[#E9C97B]">
                ការបំបែកចំណាយសាងសង់សរុបទាំង ៥ ប្រភេទ (Construction Cost Breakdown)
              </div>
              <div className="grid grid-cols-5 gap-3">
                {/* 1. Materials (auto-synced) */}
                <div className="rounded-lg bg-[#091228] border border-sky-500/35 p-3 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-sky-300 font-semibold">
                    <span className="flex items-center gap-1">
                      <Package className="w-3.5 h-3.5" /> សម្ភារៈ
                    </span>
                    <span className="font-mono">
                      {stats.totalConstructionCost > 0
                        ? Math.round((stats.materialCost / stats.totalConstructionCost) * 100)
                        : 0}
                      %
                    </span>
                  </div>
                  <div className="text-base font-extrabold text-white font-mono tabular-nums">
                    {fmtUsd(stats.materialCost)}
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 rounded-full"
                      style={{
                        width: `${
                          stats.totalConstructionCost > 0
                            ? Math.min(100, (stats.materialCost / stats.totalConstructionCost) * 100)
                            : 0
                        }%`
                      }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubTab('materials')}
                    className="text-[10px] text-sky-400 hover:underline cursor-pointer"
                  >
                    មើលសម្ភារៈ {projectMaterials.length} មុខ →
                  </button>
                </div>

                {/* 2-5. Labor, Transport, Machinery, Other */}
                {EXPENSE_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const val =
                    cat.id === 'Labor'
                      ? stats.laborCost
                      : cat.id === 'Transport'
                      ? stats.transportCost
                      : cat.id === 'Machinery'
                      ? stats.machineryCost
                      : stats.otherCost;
                  const pct =
                    stats.totalConstructionCost > 0
                      ? Math.round((val / stats.totalConstructionCost) * 100)
                      : 0;
                  return (
                    <div
                      key={cat.id}
                      className="rounded-lg bg-[#091228] border border-slate-700/70 p-3 space-y-1.5"
                    >
                      <div className={`flex items-center justify-between text-[11px] font-semibold ${cat.color}`}>
                        <span className="flex items-center gap-1">
                          <Icon className="w-3.5 h-3.5" /> {cat.label}
                        </span>
                        <span className="font-mono">{pct}%</span>
                      </div>
                      <div className="text-base font-extrabold text-white font-mono tabular-nums">
                        {fmtUsd(val)}
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className={`h-full ${cat.barColor} rounded-full`} style={{ width: `${pct}%` }} />
                      </div>
                      <div className="text-[10px] text-slate-400">{cat.enLabel}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Add Expense Form */}
            {showExpenseForm && (
              <form
                onSubmit={handleAddExpense}
                className="rounded-xl bg-[#091228] border border-[#D4A738]/70 p-4 grid grid-cols-5 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ប្រភេទចំណាយ *</label>
                  <select
                    value={expenseForm.category}
                    onChange={(e) =>
                      setExpenseForm({ ...expenseForm, category: e.target.value as ProjectExpenseCategory })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="Labor">ប្រាក់ខែកម្មករ (Labor)</option>
                    <option value="Transport">ថ្លៃដឹកជញ្ជូន (Transport)</option>
                    <option value="Machinery">ថ្លៃម៉ាស៊ីន (Machinery)</option>
                    <option value="Other">ចំណាយផ្សេងៗ (Other)</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] text-slate-400 mb-1">បរិយាយចំណាយ *</label>
                  <input
                    type="text"
                    required
                    value={expenseForm.title}
                    onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })}
                    placeholder="ឧ. ប្រាក់ខែជាងសំណង់សប្តាហ៍ទី ២ ឬ ថ្លៃជួលឡានដឹកដី"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ទឹកប្រាក់ ($ USD) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    step="any"
                    value={expenseForm.amountUsd}
                    onChange={(e) => setExpenseForm({ ...expenseForm, amountUsd: e.target.value })}
                    placeholder="1500"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">កាលបរិច្ឆេទ</label>
                  <input
                    type="date"
                    value={expenseForm.date}
                    onChange={(e) => setExpenseForm({ ...expenseForm, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div className="col-span-4">
                  <input
                    type="text"
                    value={expenseForm.notes}
                    onChange={(e) => setExpenseForm({ ...expenseForm, notes: e.target.value })}
                    placeholder="កំណត់ចំណាំបន្ថែម (ស្រេចចិត្ត)..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="py-2 px-4 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold text-xs cursor-pointer"
                >
                  រក្សាទុកចំណាយ
                </button>
              </form>
            )}

            {/* Construction Expenses Table */}
            <div className="rounded-xl border border-slate-800 overflow-hidden">
              <div className="px-4 py-2.5 bg-[#050A17] border-b border-slate-800 flex items-center justify-between text-xs">
                <span className="font-bold text-slate-200">
                  បញ្ជីចំណាយក្រៅពីសម្ភារៈ (កម្មករ ដឹកជញ្ជូន ម៉ាស៊ីន និងផ្សេងៗ)
                </span>
                <span className="text-slate-400 font-mono">
                  ចំណាយសម្ភារៈ {fmtUsd(stats.materialCost)} ត្រូវបានបូកបញ្ចូលដោយស្វ័យប្រវត្តិ
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#050A17]/80 text-[#E9C97B] border-b border-[#D4A738]/20">
                    <tr>
                      <th className="py-2.5 px-4 font-semibold">ប្រភេទ</th>
                      <th className="py-2.5 px-4 font-semibold">បរិយាយ</th>
                      <th className="py-2.5 px-4 font-semibold">កាលបរិច្ឆេទ</th>
                      <th className="py-2.5 px-4 font-semibold text-right">ទឹកប្រាក់</th>
                      <th className="py-2.5 px-4 font-semibold text-right">សកម្មភាព</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {activeLedger.expenses.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-6 text-center text-slate-400">
                          មិនទាន់មានកំណត់ត្រាចំណាយបន្ថែមទេ
                        </td>
                      </tr>
                    ) : (
                      activeLedger.expenses.map((ex) => {
                        const meta = EXPENSE_CATEGORIES.find((c) => c.id === ex.category);
                        return (
                          <tr key={ex.id} className="hover:bg-slate-800/30">
                            <td className="py-2.5 px-4">
                              <span className={`font-semibold ${meta?.color || 'text-slate-200'}`}>
                                {meta?.label || ex.category}
                              </span>
                            </td>
                            <td className="py-2.5 px-4">
                              <div className="font-semibold text-white">{ex.title}</div>
                              {ex.notes && <div className="text-[11px] text-slate-400">{ex.notes}</div>}
                            </td>
                            <td className="py-2.5 px-4 font-mono text-slate-400 tabular-nums">{ex.date}</td>
                            <td className="py-2.5 px-4 text-right font-mono font-bold text-rose-400 tabular-nums">
                              {fmtUsd(ex.amountUsd)}
                            </td>
                            <td className="py-2.5 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleDeleteExpense(ex.id)}
                                className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                title="លុប"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </KhmerOrnateCard>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 2: CUSTOMER PAYMENTS, DEPOSIT, REMAINING & RECEIPTS
         ===================================================================== */}
      {subTab === 'payments' && canEditFinance && (
        <div className="space-y-6">
          {/* Summary Table matching user's exact layout */}
          <KhmerOrnateCard className="p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#F9D66B]">
                  សង្ខេបការបង់ប្រាក់របស់អតិថិជន — {activeLedger.projectCode}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  កត់ត្រាប្រាក់កក់ ការបង់ប្រាក់រាល់លើក កាលបរិច្ឆេទ វិក្កយបត្រ (Receipt) និងគណនាប្រាក់នៅសល់ដោយស្វ័យប្រវត្តិ
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPaymentForm((p) => !p)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {showPaymentForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showPaymentForm ? 'បិទទម្រង់' : 'កត់ត្រាការបង់ប្រាក់ថ្មី'}</span>
              </button>
            </div>

            {/* 5-Card Customer Payment Summary */}
            <div className="grid grid-cols-5 gap-3">
              <div className="rounded-xl bg-[#060C1D] border border-[#D4A738]/40 p-3.5">
                <div className="text-[11px] text-slate-400">តម្លៃសាងសង់ផ្ទះ</div>
                <div className="text-xl font-extrabold text-white font-mono tabular-nums mt-1">
                  {fmtUsd(stats.contractPrice)}
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-sky-500/40 p-3.5">
                <div className="text-[11px] text-sky-300">ប្រាក់កក់ (Deposit)</div>
                <div className="text-xl font-extrabold text-sky-400 font-mono tabular-nums mt-1">
                  {fmtUsd(stats.depositTotal)}
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-indigo-500/40 p-3.5">
                <div className="text-[11px] text-indigo-300">បង់បន្ត (Installments)</div>
                <div className="text-xl font-extrabold text-indigo-300 font-mono tabular-nums mt-1">
                  {fmtUsd(stats.installmentsTotal)}
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-emerald-500/50 p-3.5">
                <div className="text-[11px] text-emerald-300">បង់សរុប (Total Paid)</div>
                <div className="text-xl font-extrabold text-emerald-400 font-mono tabular-nums mt-1">
                  {fmtUsd(stats.paidTotal)}
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-amber-500/50 p-3.5">
                <div className="text-[11px] text-amber-300">ប្រាក់នៅសល់ (Remaining)</div>
                <div className="text-xl font-extrabold text-amber-400 font-mono tabular-nums mt-1">
                  {fmtUsd(stats.remainingBalance)}
                </div>
              </div>
            </div>

            {/* Record Payment Form */}
            {showPaymentForm && (
              <form
                onSubmit={handleAddPayment}
                className="rounded-xl bg-[#091228] border border-[#D4A738]/75 p-4 grid grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ប្រភេទការបង់ប្រាក់</label>
                  <select
                    value={paymentForm.paymentType}
                    onChange={(e) => {
                      const val = e.target.value as ProjectPaymentItem['paymentType'];
                      const nextIdx = activeLedger.payments.length + 1;
                      setPaymentForm({
                        ...paymentForm,
                        paymentType: val,
                        label:
                          val === 'Deposit'
                            ? 'ប្រាក់កក់ (Deposit)'
                            : val === 'Final Payment'
                            ? 'បង់ផ្តាច់ (Final Payment)'
                            : `បង់លើកទី ${nextIdx}`
                      });
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="Deposit">ប្រាក់កក់ (Deposit)</option>
                    <option value="Installment">បង់តាមដំណាក់កាល (Installment)</option>
                    <option value="Final Payment">បង់ផ្តាច់ (Final Payment)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ឈ្មោះដំណាក់កាលបង់ *</label>
                  <input
                    type="text"
                    required
                    value={paymentForm.label}
                    onChange={(e) => setPaymentForm({ ...paymentForm, label: e.target.value })}
                    placeholder="ឧ. បង់លើកទី 2"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ចំនួនទឹកប្រាក់ ($ USD) *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    step="any"
                    value={paymentForm.amountUsd}
                    onChange={(e) => setPaymentForm({ ...paymentForm, amountUsd: e.target.value })}
                    placeholder="20000"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">កាលបរិច្ឆេទបង់ប្រាក់ *</label>
                  <input
                    type="date"
                    required
                    value={paymentForm.date}
                    onChange={(e) => setPaymentForm({ ...paymentForm, date: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">វិធីសាស្ត្រទូទាត់</label>
                  <select
                    value={paymentForm.method}
                    onChange={(e) =>
                      setPaymentForm({
                        ...paymentForm,
                        method: e.target.value as ProjectPaymentItem['method']
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  >
                    <option value="ABA Bank">ABA Bank</option>
                    <option value="ACLEDA">ACLEDA Bank</option>
                    <option value="Wing">Wing</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">សាច់ប្រាក់ (Cash)</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] text-slate-400 mb-1">កំណត់ចំណាំ</label>
                  <input
                    type="text"
                    value={paymentForm.notes}
                    onChange={(e) => setPaymentForm({ ...paymentForm, notes: e.target.value })}
                    placeholder="ឧ. ទូទាត់តាមដំណាក់កាលរៀបឥដ្ឋ..."
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="py-2 px-4 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold text-xs cursor-pointer"
                >
                  រក្សាទុក &amp; ចេញវិក្កយបត្រ
                </button>
              </form>
            )}

            {/* Payment History Table */}
            <div className="rounded-xl border border-[#D4A738]/40 overflow-hidden">
              <div className="px-4 py-3 bg-[#050A17] border-b border-[#D4A738]/25 flex items-center justify-between">
                <span className="text-xs font-bold text-[#E9C97B]">
                  ប្រវត្តិការទូទាត់ និងវិក្កយបត្រ (Payment History &amp; Receipts)
                </span>
                <span className="text-[11px] text-slate-400 font-mono">
                  {stats.paidPct}% Paid · {stats.remainingPct}% Remaining
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#050A17]/80 text-[#E9C97B] border-b border-[#D4A738]/20">
                    <tr>
                      <th className="py-3 px-4 font-semibold">លេខវិក្កយបត្រ</th>
                      <th className="py-3 px-4 font-semibold">ការបង់ប្រាក់</th>
                      <th className="py-3 px-4 font-semibold">កាលបរិច្ឆេទ</th>
                      <th className="py-3 px-4 font-semibold">វិធីទូទាត់</th>
                      <th className="py-3 px-4 font-semibold text-right">ចំនួនបង់លើកនេះ</th>
                      <th className="py-3 px-4 font-semibold text-right">បង់សរុបត្រឹមថ្ងៃនោះ</th>
                      <th className="py-3 px-4 font-semibold text-right">ប្រាក់នៅសល់</th>
                      <th className="py-3 px-4 font-semibold text-right">វិក្កយបត្រ &amp; សកម្មភាព</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {paymentRowsWithBalance.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="py-8 text-center text-slate-400">
                          មិនទាន់មានប្រវត្តិការបង់ប្រាក់សម្រាប់គម្រោងនេះនៅឡើយទេ
                        </td>
                      </tr>
                    ) : (
                      paymentRowsWithBalance.map((row) => (
                        <tr key={row.payment.id} className="hover:bg-slate-800/35">
                          <td className="py-3 px-4 font-mono font-bold text-[#F9D66B]">
                            {row.payment.receiptNo}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-semibold text-white">{row.payment.label}</div>
                            {row.payment.notes && (
                              <div className="text-[11px] text-slate-400">{row.payment.notes}</div>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono text-slate-300 tabular-nums">
                            {row.payment.date}
                          </td>
                          <td className="py-3 px-4 text-slate-300">{row.payment.method}</td>
                          <td className="py-3 px-4 text-right font-mono font-bold text-emerald-400 tabular-nums">
                            +{fmtUsd(row.payment.amountUsd)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-200 tabular-nums">
                            {fmtUsd(row.paidAfter)}
                          </td>
                          <td className="py-3 px-4 text-right font-mono font-bold text-amber-400 tabular-nums">
                            {fmtUsd(row.remainingAfter)}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setActiveReceipt(row)}
                                className="px-2.5 py-1.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-[#F9D66B] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Receipt className="w-3.5 h-3.5" />
                                <span>វិក្កយបត្រ</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeletePayment(row.payment.id)}
                                className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                title="លុប"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                  {paymentRowsWithBalance.length > 0 && (
                    <tfoot className="bg-[#050A17] border-t border-[#D4A738]/40 text-xs font-bold">
                      <tr>
                        <td colSpan={4} className="py-3 px-4 text-[#E9C97B]">
                          សរុប (តម្លៃសាងសង់ {fmtUsd(stats.contractPrice)})
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-emerald-400 tabular-nums">
                          {fmtUsd(stats.paidTotal)}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-white tabular-nums">
                          {stats.paidPct}% Paid
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-amber-400 tabular-nums">
                          {fmtUsd(stats.remainingBalance)}
                        </td>
                        <td />
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          </KhmerOrnateCard>
        </div>
      )}

      {/* =====================================================================
          SUB-TAB 3: CONSTRUCTION MATERIALS COST & WAREHOUSE INVENTORY
         ===================================================================== */}
      {subTab === 'materials' && (
        <div className="space-y-6">
          <KhmerOrnateCard className="p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#F9D66B]">
                  សម្ភារៈសាងសង់ និងឃ្លាំងស្តុក — {activeLedger.projectCode}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  គ្រប់គ្រងសម្ភារៈទិញចូល សម្ភារៈប្រើប្រាស់ នៅសល់ក្នុងឃ្លាំង តម្លៃទិញ អ្នកផ្គត់ផ្គង់ និងការជូនដំណឹងពេលជិតអស់
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddMaterialForm((p) => !p)}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
              >
                {showAddMaterialForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                <span>{showAddMaterialForm ? 'បិទទម្រង់' : 'បន្ថែមសម្ភារៈទិញចូលថ្មី'}</span>
              </button>
            </div>

            {/* Materials Summary Cards */}
            <div className="grid grid-cols-4 gap-4">
              <div className="rounded-xl bg-[#060C1D] border border-sky-500/45 p-4">
                <div className="text-xs text-sky-300">ចំណាយសម្ភារៈសរុប (Material Cost)</div>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                  {fmtUsd(stats.materialCost)}
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-[#D4A738]/45 p-4">
                <div className="text-xs text-[#E9C97B]">មុខសម្ភារៈក្នុងឃ្លាំង</div>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                  {projectMaterials.length} មុខ
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-amber-500/45 p-4">
                <div className="text-xs text-amber-300">សម្ភារៈជិតអស់ស្តុក (Low Stock)</div>
                <div
                  className={`text-2xl font-extrabold font-mono tabular-nums mt-1 ${
                    lowStockItems.length > 0 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {lowStockItems.length} មុខ
                </div>
              </div>
              <div className="rounded-xl bg-[#060C1D] border border-emerald-500/45 p-4">
                <div className="text-xs text-emerald-300">អ្នកផ្គត់ផ្គង់ (Suppliers)</div>
                <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                  {new Set(projectMaterials.map((m) => m.supplierName)).size} ក្រុមហ៊ុន
                </div>
              </div>
            </div>

            {/* Add New Material Form */}
            {showAddMaterialForm && (
              <form
                onSubmit={handleAddMaterial}
                className="rounded-xl bg-[#091228] border border-[#D4A738]/75 p-4 grid grid-cols-4 gap-3 items-end"
              >
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ឈ្មោះសម្ភារៈ *</label>
                  <input
                    type="text"
                    required
                    value={materialForm.name}
                    onChange={(e) => setMaterialForm({ ...materialForm, name: e.target.value })}
                    placeholder="ឧ. ស៊ីម៉ង់ត៍ / ដែក / ឥដ្ឋ"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">ឯកតា (Unit) *</label>
                  <input
                    type="text"
                    required
                    value={materialForm.unit}
                    onChange={(e) => setMaterialForm({ ...materialForm, unit: e.target.value })}
                    placeholder="បាវ, តោន, ដុំ, ឡាន"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">បរិមាណទិញចូល *</label>
                  <input
                    type="number"
                    required
                    min={0.01}
                    step="any"
                    value={materialForm.purchasedQty}
                    onChange={(e) => setMaterialForm({ ...materialForm, purchasedQty: e.target.value })}
                    placeholder="500"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">តម្លៃទិញ / ១ឯកតា ($ USD) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    step="any"
                    value={materialForm.unitPriceUsd}
                    onChange={(e) => setMaterialForm({ ...materialForm, unitPriceUsd: e.target.value })}
                    placeholder="7"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">បានប្រើប្រាស់រួច</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={materialForm.usedQty}
                    onChange={(e) => setMaterialForm({ ...materialForm, usedQty: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">កម្រិតប្រកាសអាសន្ន (Low Stock Alert)</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={materialForm.minAlertQty}
                    onChange={(e) => setMaterialForm({ ...materialForm, minAlertQty: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">អ្នកផ្គត់ផ្គង់ (Supplier) *</label>
                  <input
                    type="text"
                    required
                    value={materialForm.supplierName}
                    onChange={(e) => setMaterialForm({ ...materialForm, supplierName: e.target.value })}
                    placeholder="ឧ. SCG Cambodia Supply"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">លេខទូរស័ព្ទអ្នកផ្គត់ផ្គង់</label>
                  <input
                    type="text"
                    value={materialForm.supplierPhone}
                    onChange={(e) => setMaterialForm({ ...materialForm, supplierPhone: e.target.value })}
                    placeholder="+855 12 345 678"
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
                <div className="col-span-3 text-xs text-slate-300 font-mono">
                  ចំណាយសរុបប៉ាន់ស្មាន៖{' '}
                  <strong className="text-[#F9D66B]">
                    {fmtUsd(Number(materialForm.purchasedQty || 0) * Number(materialForm.unitPriceUsd || 0))}
                  </strong>
                </div>
                <button
                  type="submit"
                  className="py-2 px-4 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold text-xs cursor-pointer"
                >
                  រក្សាទុកសម្ភារៈ
                </button>
              </form>
            )}

            {/* Materials Inventory Table */}
            <div className="rounded-xl border border-[#D4A738]/40 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#050A17]/90 text-[#E9C97B] border-b border-[#D4A738]/25">
                    <tr>
                      <th className="py-3 px-4 font-semibold">សម្ភារៈ &amp; អ្នកផ្គត់ផ្គង់</th>
                      <th className="py-3 px-4 font-semibold text-right">ទិញចូល (Purchased)</th>
                      <th className="py-3 px-4 font-semibold text-right">ប្រើប្រាស់ (Used)</th>
                      <th className="py-3 px-4 font-semibold">នៅសល់ក្នុងឃ្លាំង (Stock)</th>
                      <th className="py-3 px-4 font-semibold text-right">តម្លៃទិញ/ឯកតា</th>
                      <th className="py-3 px-4 font-semibold text-right">ចំណាយសរុប</th>
                      <th className="py-3 px-4 font-semibold text-right">គ្រប់គ្រងស្តុក</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {projectMaterials.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-slate-400">
                          មិនទាន់មានទិន្នន័យសម្ភារៈសម្រាប់គម្រោងនេះទេ
                        </td>
                      </tr>
                    ) : (
                      projectMaterials.map((m) => {
                        const remaining = Math.max(0, Number(m.purchasedQty) - Number(m.usedQty));
                        const isOut = remaining <= 0;
                        const isLow = remaining <= Number(m.minAlertQty);
                        const stockPct =
                          m.purchasedQty > 0
                            ? Math.min(100, Math.round((remaining / Number(m.purchasedQty)) * 100))
                            : 0;
                        const totalCost = Number(m.totalCostUsd ?? Number(m.purchasedQty) * Number(m.unitPriceUsd));

                        return (
                          <tr
                            key={m.id}
                            className={`hover:bg-slate-800/35 ${isLow ? 'bg-amber-950/15' : ''}`}
                          >
                            <td className="py-3 px-4">
                              <div className="font-bold text-white flex items-center gap-2">
                                <span>{m.name}</span>
                                {isOut ? (
                                  <span className="px-2 py-0.5 rounded-full bg-rose-500/20 border border-rose-500/50 text-rose-300 text-[10px] font-bold">
                                    អស់ស្តុក!
                                  </span>
                                ) : isLow ? (
                                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-500/50 text-amber-300 text-[10px] font-bold inline-flex items-center gap-1">
                                    <AlertTriangle className="w-3 h-3" /> ជិតអស់
                                  </span>
                                ) : (
                                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-[10px] font-semibold">
                                    គ្រប់គ្រាន់
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-400 mt-0.5">
                                អ្នកផ្គត់ផ្គង់៖ <span className="text-slate-300">{m.supplierName}</span>
                                {m.supplierPhone ? ` · ${m.supplierPhone}` : ''}
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-bold text-white tabular-nums">
                              {fmtQty(m.purchasedQty)} {m.unit}
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-slate-300 tabular-nums">
                              {fmtQty(m.usedQty)} {m.unit}
                            </td>
                            <td className="py-3 px-4">
                              <div className="min-w-[135px] space-y-1">
                                <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                                  <span className={isLow ? 'font-extrabold text-amber-300' : 'font-bold text-emerald-400'}>
                                    {fmtQty(remaining)} {m.unit}
                                  </span>
                                  <span className="text-[10px] text-slate-400">{stockPct}%</span>
                                </div>
                                <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${
                                      isOut ? 'bg-rose-500' : isLow ? 'bg-amber-400' : 'bg-emerald-400'
                                    }`}
                                    style={{ width: `${stockPct}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono text-slate-300 tabular-nums">
                              {fmtUsd(m.unitPriceUsd)} / {m.unit}
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-extrabold text-[#F9D66B] tabular-nums">
                              {fmtUsd(totalCost)}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => openStockModal(m, 'In')}
                                  className="px-2 py-1 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                  title="ទិញចូលបន្ថែម"
                                >
                                  <ArrowDownCircle className="w-3 h-3" />
                                  <span>ទិញចូល</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => openStockModal(m, 'Out')}
                                  className="px-2 py-1 rounded bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-300 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                  title="កត់ត្រាការប្រើប្រាស់"
                                >
                                  <ArrowUpCircle className="w-3 h-3" />
                                  <span>ប្រើប្រាស់</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setHistoryItem(m)}
                                  className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                                  title="ប្រវត្តិចេញ-ចូល"
                                >
                                  <History className="w-3.5 h-3.5" />
                                </button>
                                {canEditFinance && (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      onSaveMaterials(materials.filter((x) => x.id !== m.id));
                                      showToast(`បានលុប ${m.name} ពីឃ្លាំង!`);
                                    }}
                                    className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                    title="លុប"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                  {projectMaterials.length > 0 && (
                    <tfoot className="bg-[#050A17] border-t border-[#D4A738]/40 text-xs font-bold">
                      <tr>
                        <td colSpan={5} className="py-3 px-4 text-[#E9C97B]">
                          សរុបចំណាយសម្ភារៈទាំងអស់ (Total Material Cost)
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-base text-[#F9D66B] tabular-nums">
                          {fmtUsd(stats.materialCost)}
                        </td>
                        <td className="py-3 px-4 text-right text-[11px] text-slate-400">
                          {allLowStockCount > 0 ? `${allLowStockCount} មុខជិតអស់សរុប` : 'ស្តុកគ្រប់គ្រាន់'}
                        </td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          </KhmerOrnateCard>
        </div>
      )}

      {/* =====================================================================
          RECEIPT MODAL (វិក្កយបត្រ)
         ===================================================================== */}
      {activeReceipt && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white text-slate-900 border-2 border-[#D4A738] shadow-2xl overflow-hidden">
            <div className="bg-[#0B152E] text-white px-6 py-4 flex items-center justify-between border-b border-[#D4A738]/60">
              <div>
                <div className="text-sm font-extrabold text-[#F9D66B]">{companyName}</div>
                <div className="text-[11px] text-slate-300">
                  {companyAddress} · {companyPhone}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveReceipt(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <div className="text-[11px] text-slate-500">វិក្កយបត្រទូទាត់ប្រាក់ / OFFICIAL RECEIPT</div>
                  <div className="text-lg font-extrabold font-mono text-[#0B152E]">
                    {activeReceipt.payment.receiptNo}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold border border-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />
                  PAID
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <div className="text-[10px] text-slate-500">អតិថិជន (Customer)</div>
                  <div className="font-bold text-slate-900">{activeLedger.customerName}</div>
                  <div className="text-[11px] text-slate-600 font-mono">{activeLedger.customerPhone}</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500">គម្រោង (Project)</div>
                  <div className="font-bold text-slate-900">{activeLedger.projectCode}</div>
                  <div className="text-[11px] text-slate-600">{activeReceipt.payment.date}</div>
                </div>
              </div>

              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                <div className="flex justify-between px-4 py-2.5 bg-slate-50">
                  <span className="text-slate-600">ដំណាក់កាលបង់ប្រាក់</span>
                  <span className="font-bold text-slate-900">{activeReceipt.payment.label}</span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-slate-600">វិធីសាស្ត្រទូទាត់</span>
                  <span className="font-semibold text-slate-900">{activeReceipt.payment.method}</span>
                </div>
                <div className="flex justify-between px-4 py-2.5 bg-emerald-50">
                  <span className="font-bold text-emerald-900">ទឹកប្រាក់បង់លើកនេះ (Amount Paid)</span>
                  <span className="font-mono font-extrabold text-emerald-700 text-sm">
                    {fmtUsd(activeReceipt.payment.amountUsd)}
                  </span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-slate-600">តម្លៃកិច្ចសន្យាសរុប</span>
                  <span className="font-mono font-bold">{fmtUsd(activeLedger.contractPriceUsd)}</span>
                </div>
                <div className="flex justify-between px-4 py-2.5">
                  <span className="text-slate-600">បង់សរុបត្រឹមវិក្កយបត្រនេះ</span>
                  <span className="font-mono font-bold text-slate-900">{fmtUsd(activeReceipt.paidAfter)}</span>
                </div>
                <div className="flex justify-between px-4 py-2.5 bg-amber-50">
                  <span className="font-bold text-amber-900">ប្រាក់នៅសល់ (Remaining Balance)</span>
                  <span className="font-mono font-extrabold text-amber-700 text-sm">
                    {fmtUsd(activeReceipt.remainingAfter)}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-[11px] text-slate-500">
                  ទទួលប្រាក់ដោយ៖ <strong className="text-slate-800">{activeReceipt.payment.receivedBy}</strong>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>បោះពុម្ព</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadReceipt(activeReceipt)}
                    className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>ទាញយកវិក្កយបត្រ</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          STOCK IN / STOCK OUT MODAL
         ===================================================================== */}
      {stockModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleStockMovementSubmit}
            className="w-full max-w-md rounded-2xl bg-[#091228] border border-[#D4A738]/75 p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="text-sm font-bold text-[#F9D66B]">
                {stockModal.mode === 'In'
                  ? `ទិញចូលបន្ថែម (Stock In) — ${stockModal.item.name}`
                  : `កត់ត្រាការប្រើប្រាស់ (Stock Out) — ${stockModal.item.name}`}
              </div>
              <button
                type="button"
                onClick={() => setStockModal(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-slate-300 bg-[#050A17] border border-slate-800 rounded-lg px-3 py-2 flex justify-between">
              <span>ស្តុកនៅសល់បច្ចុប្បន្ន៖</span>
              <strong className="font-mono text-[#F9D66B]">
                {fmtQty(Math.max(0, Number(stockModal.item.purchasedQty) - Number(stockModal.item.usedQty)))}{' '}
                {stockModal.item.unit}
              </strong>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  បរិមាណ ({stockModal.item.unit}) *
                </label>
                <input
                  type="number"
                  required
                  min={0.01}
                  step="any"
                  autoFocus
                  value={stockQtyInput}
                  onChange={(e) => setStockQtyInput(e.target.value)}
                  placeholder="ឧ. 50"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">កាលបរិច្ឆេទ</label>
                <input
                  type="date"
                  value={stockDateInput}
                  onChange={(e) => setStockDateInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                />
              </div>
            </div>

            {stockModal.mode === 'In' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">តម្លៃទិញ / ១{stockModal.item.unit} ($)</label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    value={stockPriceInput}
                    onChange={(e) => setStockPriceInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">អ្នកផ្គត់ផ្គង់ (Supplier)</label>
                  <input
                    type="text"
                    value={stockSupplierInput}
                    onChange={(e) => setStockSupplierInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] text-slate-400 mb-1">កំណត់ចំណាំ</label>
              <input
                type="text"
                value={stockNoteInput}
                onChange={(e) => setStockNoteInput(e.target.value)}
                placeholder={
                  stockModal.mode === 'In'
                    ? 'ឧ. ទិញបន្ថែមសម្រាប់ចាក់ប្លង់សេជាន់ទី ២'
                    : 'ឧ. ដកប្រើប្រាស់បូកជញ្ជាំង'
                }
                className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setStockModal(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 text-xs text-slate-300 cursor-pointer"
              >
                បោះបង់
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold text-xs cursor-pointer"
              >
                រក្សាទុក
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =====================================================================
          MATERIAL MOVEMENT HISTORY MODAL
         ===================================================================== */}
      {historyItem && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[#091228] border border-[#D4A738]/75 p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="text-sm font-bold text-[#F9D66B]">
                  ប្រវត្តិទិញចូល និងប្រើប្រាស់ — {historyItem.name}
                </div>
                <div className="text-[11px] text-slate-400">អ្នកផ្គត់ផ្គង់៖ {historyItem.supplierName}</div>
              </div>
              <button
                type="button"
                onClick={() => setHistoryItem(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-slate-800">
              {(!historyItem.movements || historyItem.movements.length === 0) ? (
                <div className="py-6 text-center text-xs text-slate-400">
                  មិនទាន់មានប្រវត្តិចលនាស្តុកលម្អិតទេ
                </div>
              ) : (
                historyItem.movements.map((mv) => (
                  <div key={mv.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            mv.type === 'In'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-sky-500/20 text-sky-300'
                          }`}
                        >
                          {mv.type === 'In' ? 'ទិញចូល (+)' : 'ប្រើប្រាស់ (−)'}
                        </span>
                        <span className="font-mono text-slate-400">{mv.date}</span>
                      </div>
                      <div className="text-slate-200 mt-1">{mv.notes}</div>
                      {mv.supplierName && (
                        <div className="text-[11px] text-slate-400">អ្នកផ្គត់ផ្គង់៖ {mv.supplierName}</div>
                      )}
                    </div>
                    <div className="text-right font-mono shrink-0">
                      <div
                        className={`font-bold ${mv.type === 'In' ? 'text-emerald-400' : 'text-sky-400'}`}
                      >
                        {mv.type === 'In' ? '+' : '−'}
                        {fmtQty(mv.qty)} {historyItem.unit}
                      </div>
                      {mv.totalCostUsd !== undefined && (
                        <div className="text-[11px] text-[#F9D66B]">{fmtUsd(mv.totalCostUsd)}</div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
