import React, { useState, useEffect, useRef } from 'react';
import {
  Lock,
  LayoutDashboard,
  Building2,
  FileText,
  DollarSign,
  Settings,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  LogOut,
  Save,
  Image as ImageIcon,
  Layers,
  KeyRound,
  Upload,
  RotateCcw,
  ExternalLink,
  Compass,
  BookOpen,
  Info,
  Users,
  Briefcase,
  Wallet,
  FolderOpen,
  Bell,
  Menu,
  Calendar,
  MapPin,
  TrendingUp,
  TrendingDown,
  Search,
  Globe,
  HardDrive,
  X,
  UserCheck,
  ChevronDown,
  ClipboardList,
  ArrowRight,
  Shield,
  Eye,
  EyeOff,
  Monitor,
  Maximize2,
  Calculator,
  Package,
  AlertTriangle,
  FileSpreadsheet,
  Sun,
  Moon,
  Copy,
  Check,
  Wrench
} from 'lucide-react';
import {
  api,
  ApiError,
  login,
  logout,
  push,
  hydrate,
  getAuthUser,
  setOnUnauthorized,
  fetchUsers,
  createUser,
  updateUser,
  deleteUser
} from '../api';
import { PROJECT_DETAILS, type Gal, type Ext, type Room } from '../projectDetails';
import {
  DEFAULT_MATERIALS,
  normalizeMaterialsMap,
  getMaterialsFor,
  type Material,
  type MaterialsMap
} from '../materials';
import {
  STORAGE_KEYS,
  DEFAULT_PROJECTS,
  DEFAULT_QUOTES,
  DEFAULT_RATES,
  DEFAULT_HERO_SLIDES,
  DEFAULT_SERVICES,
  DEFAULT_BLOG_POSTS,
  DEFAULT_ABOUT_DATA,
  DEFAULT_SITE_INFO,
  DEFAULT_CUSTOMERS,
  DEFAULT_EMPLOYEES,
  DEFAULT_FINANCE,
  DEFAULT_DOCUMENTS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PROJECT_LEDGERS,
  DEFAULT_MATERIAL_INVENTORY,
  DEFAULT_HOUSES,
  DEFAULT_CONTRACTS,
  DEFAULT_CONTRACT_PAYMENTS,
  DEFAULT_CONSTRUCTION_EXPENSES,
  DEFAULT_CONSTRUCTION_TASKS,
  DEFAULT_CONTRACT_REPORTS,
  DEFAULT_REPORT_RECEIPTS,
  getEmployeeLevel,
  buildDefaultLedgerForProject,
  mergeLedgersWithProjects,
  buildDefaultQuoteStages,
  type ProjectItem,
  type QuoteItem,
  type QuoteProgressStage,
  type QuoteStageStatus,
  type CustomerRecord,
  type EmployeeRecord,
  type FinanceRecord,
  type DocumentRecord,
  type NotificationItem,
  type ProjectFinancialLedger,
  type MaterialInventoryItem,
  type HouseUnitRecord,
  type ContractRecord,
  type ContractReportRecord,
  type ReportReceiptRecord,
  type ContractPaymentRecord,
  type ConstructionExpenseRecord,
  type ConstructionTaskRecord,
  type AuthUser,
  type SystemUser
} from './types';
import {
  Sparkline,
  MonthlyCostBarChart,
  BudgetDonutChart,
  ProjectProgressLineChart
} from './DashboardCharts';
import {
  CustomersView,
  EmployeesView,
  FinanceView,
  DocumentsView,
  NotificationsView
} from './ManagementViews';
import { ProjectFinanceView } from './ProjectFinanceView';
import { ConstructionWorkbookView } from './ConstructionWorkbookView';
import { ContractReportSheetView } from './ContractReportSheetView';
import { ReportReceiptsSheetView } from './ReportReceiptsSheetView';
import {
  ChampaFlowerClusterSVG,
  KhmerOrnateCard,
  KhmerTitlePlaque
} from './KhmerTheme';

export {
  STORAGE_KEYS,
  DEFAULT_PROJECTS,
  DEFAULT_QUOTES,
  DEFAULT_RATES,
  DEFAULT_HERO_SLIDES,
  DEFAULT_SERVICES,
  DEFAULT_BLOG_POSTS,
  DEFAULT_ABOUT_DATA,
  DEFAULT_SITE_INFO
};

type ProjectFormState = {
  tag: string;
  title: string;
  khTitle: string;
  price: string;
  width: string;
  length: string;
  area: string;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  location: string;
  image: string;
  manager: string;
  status: 'In Progress' | 'Completed' | 'Planning' | 'On Hold';
  progress: number;
  endDate: string;
  description: string;
  specs: string[];
  interiorGallery: Gal[];
  exteriorViews: Ext[];
  roomSpecs: Room[];
};

const EMPTY_PROJECT_FORM: ProjectFormState = {
  tag: 'Luxury Villa',
  title: '',
  khTitle: '',
  price: '',
  width: '10m',
  length: '16m',
  area: '320 m²',
  floors: 2,
  bedrooms: 4,
  bathrooms: 4,
  location: 'Phnom Penh',
  image: '/service-1.jpg',
  manager: 'Sokha Chan',
  status: 'In Progress',
  progress: 25,
  endDate: '2027-06-30',
  description: '',
  specs: [],
  interiorGallery: [],
  exteriorViews: [],
  roomSpecs: []
};

const EMPTY_BLOG_FORM = {
  category: 'Construction Guide',
  date: 'Dec 08, 2026',
  title: '',
  khTitle: '',
  excerpt: '',
  image: '/service-3.jpg'
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T | null;
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T, onErrorMsg?: (msg: string) => void): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    push(key, value, onErrorMsg);
    window.dispatchEvent(new Event('skyworld_data_updated'));
    return true;
  } catch (err) {
    console.error('Failed saving to localStorage:', err);
    if (onErrorMsg) {
      onErrorMsg('ទំហំទិន្នន័យលើសកម្រិត localStorage! សូមប្រើរូបភាពតូចជាងមុន ឬលុបទិន្នន័យចាស់ខ្លះ។');
    }
    return false;
  }
}

function handleImageFileUpload(
  file: File,
  onSuccess: (dataUrl: string) => void,
  onError?: (msg: string) => void,
  maxWidth = 850
) {
  if (!file.type.startsWith('image/')) {
    if (onError) onError('សូមជ្រើសរើសឯកសាររូបភាព (JPG, PNG, WEBP)។');
    return;
  }

  const reader = new FileReader();
  reader.onerror = () => {
    if (onError) onError('មិនអាចអានឯកសាររូបភាពនេះបានទេ។');
  };
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        onSuccess(canvas.toDataURL('image/jpeg', 0.78));
      } else if (typeof reader.result === 'string') {
        onSuccess(reader.result);
      }
    };
    img.onerror = () => {
      if (typeof reader.result === 'string') {
        onSuccess(reader.result);
      } else if (onError) {
        onError('ទម្រង់រូបភាពមិនត្រូវបានគាំទ្រទេ។');
      }
    };
    if (typeof reader.result === 'string') {
      img.src = reader.result;
    }
  };
  reader.readAsDataURL(file);
}

function computeStorageUsageKb() {
  try {
    let bytes = 0;
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      if (k.startsWith('skyworld_')) {
        bytes += (k.length + (localStorage.getItem(k) || '').length) * 2;
      }
    }
    return Math.max(12, Math.round(bytes / 1024));
  } catch {
    return 48;
  }
}

export default function AdminPanel() {
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => getAuthUser());
  const isAuthenticated = Boolean(authUser);
  const [loginRoleTab, setLoginRoleTab] = useState<'admin' | 'manager' | 'staff'>('admin');
  const [loginUsername, setLoginUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [users, setUsers] = useState<SystemUser[]>([]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [cmsSubTab, setCmsSubTab] = useState<'hero' | 'services' | 'materials' | 'blog' | 'about' | 'pricing'>('hero');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const DESKTOP_WIDTH = 1160;
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : DESKTOP_WIDTH
  );
  const [mobileScaleMode, setMobileScaleMode] = useState<'fit' | 'actual'>('fit');
  const desktopShellRef = useRef<HTMLDivElement | null>(null);
  const [shellHeight, setShellHeight] = useState(0);
  const [timeframe, setTimeframe] = useState<'all' | 'month' | 'quarter' | 'year'>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [saveToast, setSaveToast] = useState('');
  const [errorToast, setErrorToast] = useState('');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('skyworld_admin_theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const toggleThemeMode = () => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('skyworld_admin_theme', next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    readStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [quotes, setQuotes] = useState<QuoteItem[]>(() =>
    readStorage(STORAGE_KEYS.quotes, DEFAULT_QUOTES)
  );
  const [customers, setCustomers] = useState<CustomerRecord[]>(() =>
    readStorage(STORAGE_KEYS.customers, DEFAULT_CUSTOMERS)
  );
  const [employees, setEmployees] = useState<EmployeeRecord[]>(() =>
    readStorage(STORAGE_KEYS.employees, DEFAULT_EMPLOYEES)
  );
  const [finance, setFinance] = useState<FinanceRecord[]>(() =>
    readStorage(STORAGE_KEYS.finance, DEFAULT_FINANCE)
  );
  const [documents, setDocuments] = useState<DocumentRecord[]>(() =>
    readStorage(STORAGE_KEYS.documents, DEFAULT_DOCUMENTS)
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    readStorage(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS)
  );
  const [projectLedgers, setProjectLedgers] = useState<ProjectFinancialLedger[]>(() =>
    readStorage(STORAGE_KEYS.projectLedgers, DEFAULT_PROJECT_LEDGERS)
  );
  const [materialInventory, setMaterialInventory] = useState<MaterialInventoryItem[]>(() =>
    readStorage(STORAGE_KEYS.materialInventory, DEFAULT_MATERIAL_INVENTORY)
  );
  const [houses, setHouses] = useState<HouseUnitRecord[]>(() =>
    readStorage(STORAGE_KEYS.houses, DEFAULT_HOUSES)
  );
  const [contracts, setContracts] = useState<ContractRecord[]>(() =>
    readStorage(STORAGE_KEYS.contracts, DEFAULT_CONTRACTS)
  );
  const [contractPayments, setContractPayments] = useState<ContractPaymentRecord[]>(() =>
    readStorage(STORAGE_KEYS.contractPayments, DEFAULT_CONTRACT_PAYMENTS)
  );
  const [constructionExpenses, setConstructionExpenses] = useState<ConstructionExpenseRecord[]>(() =>
    readStorage(STORAGE_KEYS.constructionExpenses, DEFAULT_CONSTRUCTION_EXPENSES)
  );
  const [constructionTasks, setConstructionTasks] = useState<ConstructionTaskRecord[]>(() =>
    readStorage(STORAGE_KEYS.constructionTasks, DEFAULT_CONSTRUCTION_TASKS)
  );
  const [contractReports, setContractReports] = useState<ContractReportRecord[]>(() =>
    readStorage(STORAGE_KEYS.contractReports, DEFAULT_CONTRACT_REPORTS)
  );
  const [reportReceipts, setReportReceipts] = useState<ReportReceiptRecord[]>(() =>
    readStorage(STORAGE_KEYS.reportReceipts, DEFAULT_REPORT_RECEIPTS)
  );

  const [rates, setRates] = useState(() => readStorage(STORAGE_KEYS.rates, DEFAULT_RATES));
  const [heroSlides, setHeroSlides] = useState(() => readStorage(STORAGE_KEYS.hero, DEFAULT_HERO_SLIDES));
  const [services, setServices] = useState(() => readStorage(STORAGE_KEYS.services, DEFAULT_SERVICES));
  const [materialsMap, setMaterialsMap] = useState<MaterialsMap>(() =>
    normalizeMaterialsMap(readStorage(STORAGE_KEYS.materials, null))
  );
  const [matTarget, setMatTarget] = useState<string>('default');
  const materials: Material[] = getMaterialsFor(materialsMap, matTarget);
  const setMaterials = (next: Material[] | ((prev: Material[]) => Material[])) =>
    setMaterialsMap((prev) => {
      const cur = getMaterialsFor(prev, matTarget);
      return { ...prev, [matTarget]: typeof next === 'function' ? next(cur) : next };
    });
  const [blogPosts, setBlogPosts] = useState(() => readStorage(STORAGE_KEYS.blog, DEFAULT_BLOG_POSTS));
  const [aboutData, setAboutData] = useState(() => readStorage(STORAGE_KEYS.about, DEFAULT_ABOUT_DATA));
  const [siteInfo, setSiteInfo] = useState(() => readStorage(STORAGE_KEYS.site, DEFAULT_SITE_INFO));
  const [newAdminPassword, setNewAdminPassword] = useState('');

  // Project form & filter
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectFormState>(EMPTY_PROJECT_FORM);
  const [selectedHouseLedgerId, setSelectedHouseLedgerId] = useState<number | null>(null);
  const [selectedHouseSubTab, setSelectedHouseSubTab] = useState<'overview' | 'payments' | 'materials'>('overview');

  // Quotes filter & tracking progress modal
  const [quoteSearch, setQuoteSearch] = useState('');
  const [quoteStatusFilter, setQuoteStatusFilter] = useState('All');
  const [editingProgressQuoteId, setEditingProgressQuoteId] = useState<number | null>(null);
  const [progressStagesDraft, setProgressStagesDraft] = useState<QuoteProgressStage[]>([]);
  const [progressNoteDraft, setProgressNoteDraft] = useState('');
  const [progressLinkedHouseDraft, setProgressLinkedHouseDraft] = useState('');
  const [newStageNameDraft, setNewStageNameDraft] = useState('');
  const [copiedQuoteCodeId, setCopiedQuoteCodeId] = useState<number | null>(null);

  // Service form
  const [serviceForm, setServiceForm] = useState({ en: '', km: '' });

  // Blog form
  const [editingBlogId, setEditingBlogId] = useState<number | null>(null);
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG_FORM);

  const [storageKb, setStorageKb] = useState(computeStorageUsageKb);

  useEffect(() => {
    const syncAll = () => {
      setQuotes(readStorage(STORAGE_KEYS.quotes, DEFAULT_QUOTES));
      setStorageKb(computeStorageUsageKb());
    };
    window.addEventListener('skyworld_data_updated', syncAll);
    window.addEventListener('storage', syncAll);
    return () => {
      window.removeEventListener('skyworld_data_updated', syncAll);
      window.removeEventListener('storage', syncAll);
    };
  }, []);

  useEffect(() => {
    setOnUnauthorized(() => {
      setAuthUser(null);
      setUsers([]);
    });
    return () => setOnUnauthorized(null);
  }, []);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const el = desktopShellRef.current;
    if (!el) return;
    const updateHeight = () => setShellHeight(el.offsetHeight);
    updateHeight();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isAuthenticated, activeTab, cmsSubTab, mobileScaleMode, viewportWidth]);

  useEffect(() => {
    if (authUser && (authUser.role === 'admin' || authUser.role === 'manager')) {
      fetchUsers()
        .then(setUsers)
        .catch(() => {});
    }
  }, [authUser]);

  const showToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 3000);
  };

  const showError = (msg: string) => {
    setErrorToast(msg);
    setTimeout(() => setErrorToast(''), 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const uname = loginRoleTab === 'admin' ? 'admin' : loginUsername.trim();
      const user = await login(password, uname);
      if (loginRoleTab !== 'admin' && user.role !== loginRoleTab) {
        await logout();
        setLoginError(
          loginRoleTab === 'manager'
            ? 'គណនីនេះមិនមែនជាគណនីអ្នកគ្រប់គ្រង (Manager) ទេ!'
            : 'គណនីនេះមិនមែនជាគណនីបុគ្គលិក (Staff) ទេ!'
        );
        return;
      }
      await hydrate(true, true);
      setQuotes(readStorage(STORAGE_KEYS.quotes, DEFAULT_QUOTES));
      setProjects(readStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS));
      setCustomers(readStorage(STORAGE_KEYS.customers, DEFAULT_CUSTOMERS));
      setEmployees(readStorage(STORAGE_KEYS.employees, DEFAULT_EMPLOYEES));
      setFinance(readStorage(STORAGE_KEYS.finance, DEFAULT_FINANCE));
      setDocuments(readStorage(STORAGE_KEYS.documents, DEFAULT_DOCUMENTS));
      setNotifications(readStorage(STORAGE_KEYS.notifications, DEFAULT_NOTIFICATIONS));
      setProjectLedgers(readStorage(STORAGE_KEYS.projectLedgers, DEFAULT_PROJECT_LEDGERS));
      setMaterialInventory(readStorage(STORAGE_KEYS.materialInventory, DEFAULT_MATERIAL_INVENTORY));
      setHouses(readStorage(STORAGE_KEYS.houses, DEFAULT_HOUSES));
      setContracts(readStorage(STORAGE_KEYS.contracts, DEFAULT_CONTRACTS));
      setContractPayments(readStorage(STORAGE_KEYS.contractPayments, DEFAULT_CONTRACT_PAYMENTS));
      setConstructionExpenses(
        readStorage(STORAGE_KEYS.constructionExpenses, DEFAULT_CONSTRUCTION_EXPENSES)
      );
      setConstructionTasks(readStorage(STORAGE_KEYS.constructionTasks, DEFAULT_CONSTRUCTION_TASKS));
      setContractReports(readStorage(STORAGE_KEYS.contractReports, DEFAULT_CONTRACT_REPORTS));
      setReportReceipts(readStorage(STORAGE_KEYS.reportReceipts, DEFAULT_REPORT_RECEIPTS));
      setRates(readStorage(STORAGE_KEYS.rates, DEFAULT_RATES));
      setHeroSlides(readStorage(STORAGE_KEYS.hero, DEFAULT_HERO_SLIDES));
      setServices(readStorage(STORAGE_KEYS.services, DEFAULT_SERVICES));
      setMaterialsMap(normalizeMaterialsMap(readStorage(STORAGE_KEYS.materials, null)));
      setBlogPosts(readStorage(STORAGE_KEYS.blog, DEFAULT_BLOG_POSTS));
      setAboutData(readStorage(STORAGE_KEYS.about, DEFAULT_ABOUT_DATA));
      setSiteInfo(readStorage(STORAGE_KEYS.site, DEFAULT_SITE_INFO));
      setAuthUser(user);
      setPassword('');
      setActiveTab('dashboard');
    } catch (err) {
      const isAuthFail = err instanceof ApiError && err.status === 401;
      setLoginError(
        isAuthFail
          ? loginRoleTab === 'admin'
            ? 'លេខសម្ងាត់មិនត្រឹមត្រូវទេ!'
            : 'ឈ្មោះគណនី ឬលេខសម្ងាត់មិនត្រឹមត្រូវទេ!'
          : (err as Error).message || 'មានបញ្ហាក្នុងការតភ្ជាប់ទៅម៉ាស៊ីនមេ!'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setAuthUser(null);
    setUsers([]);
  };

  const handleCreateUser = async (payload: {
    username: string;
    name: string;
    password: string;
    role: 'manager' | 'staff';
    department?: string;
  }) => {
    const created = await createUser(payload);
    setUsers((prev) => [created, ...prev]);
    return created;
  };

  const handleUpdateUser = async (
    id: string,
    payload: Partial<{
      name: string;
      role: 'manager' | 'staff';
      department: string;
      active: boolean;
      password: string;
    }>
  ) => {
    const updated = await updateUser(id, payload);
    setUsers((prev) => prev.map((u) => (u.id === id ? updated : u)));
    return updated;
  };

  const handleDeleteUser = async (id: string) => {
    await deleteUser(id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleGoHome = (e: React.MouseEvent) => {
    e.preventDefault();
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  // Projects handlers
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(projectForm.price) || 95000;
    const cleaned = {
      ...projectForm,
      specs: projectForm.specs.map((x) => x.trim()).filter(Boolean),
      roomSpecs: projectForm.roomSpecs.map((r, i) => ({ ...r, id: r.id || `room-${i + 1}` }))
    };
    let updatedList: ProjectItem[];

    if (editingId !== null) {
      updatedList = projects.map((p) =>
        p.id === editingId
          ? {
              ...cleaned,
              id: editingId,
              price: priceNum,
              floors: Number(projectForm.floors) || 2,
              bedrooms: Number(projectForm.bedrooms) || 3,
              bathrooms: Number(projectForm.bathrooms) || 3,
              progress: Number(projectForm.progress) || 0
            }
          : p
      );
      if (writeStorage(STORAGE_KEYS.projects, updatedList, showError)) {
        setProjects(updatedList);
        setEditingId(null);
        setShowProjectForm(false);
        setProjectForm(EMPTY_PROJECT_FORM);
        showToast('បានកែប្រែគម្រោងសាងសង់ និង Sync ទៅទំព័រមុខ!');
      }
    } else {
      const newProj: ProjectItem = {
        ...cleaned,
        id: Date.now(),
        price: priceNum,
        floors: Number(projectForm.floors) || 2,
        bedrooms: Number(projectForm.bedrooms) || 3,
        bathrooms: Number(projectForm.bathrooms) || 3,
        progress: Number(projectForm.progress) || 0
      };
      updatedList = [newProj, ...projects];
      if (writeStorage(STORAGE_KEYS.projects, updatedList, showError)) {
        setProjects(updatedList);
        const merged = mergeLedgersWithProjects(updatedList, [
          buildDefaultLedgerForProject(newProj, updatedList.length - 1),
          ...projectLedgers
        ]);
        if (writeStorage(STORAGE_KEYS.projectLedgers, merged, showError)) {
          setProjectLedgers(merged);
        }
        setShowProjectForm(false);
        setProjectForm(EMPTY_PROJECT_FORM);
        showToast('បានបន្ថែមគម្រោងសាងសង់ថ្មី!');
      }
    }
  };

  const handleEditClick = (proj: ProjectItem) => {
    setEditingId(proj.id);
    const idx = projects.findIndex((p) => p.id === proj.id);
    const d = PROJECT_DETAILS[(idx < 0 ? 0 : idx) % PROJECT_DETAILS.length];
    const copy = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
    setProjectForm({
      tag: proj.tag,
      title: proj.title,
      khTitle: proj.khTitle,
      price: String(proj.price),
      width: proj.width,
      length: proj.length,
      area: proj.area,
      floors: proj.floors,
      bedrooms: proj.bedrooms ?? 4,
      bathrooms: proj.bathrooms ?? 4,
      location: proj.location,
      image: proj.image,
      manager: proj.manager || 'Sokha Chan',
      status: proj.status || 'In Progress',
      progress: proj.progress ?? 65,
      endDate: proj.endDate || '2027-04-30',
      description: proj.description || d.description,
      specs: copy(proj.specs?.length ? proj.specs : d.specs),
      interiorGallery: copy(proj.interiorGallery?.length ? proj.interiorGallery : d.interiorGallery),
      exteriorViews: copy(proj.exteriorViews?.length ? proj.exteriorViews : d.exteriorViews),
      roomSpecs: copy(proj.roomSpecs?.length ? proj.roomSpecs : d.roomSpecs)
    });
    setShowProjectForm(true);
    setActiveTab('projects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const patchForm = (patch: Partial<ProjectFormState>) => setProjectForm((f) => ({ ...f, ...patch }));
  const patchRow = <K extends 'interiorGallery' | 'exteriorViews' | 'roomSpecs'>(
    key: K,
    i: number,
    patch: Record<string, string>
  ) =>
    setProjectForm((f) => ({
      ...f,
      [key]: (f[key] as any[]).map((r, k) => (k === i ? { ...r, ...patch } : r))
    }));
  const addRow = (key: 'interiorGallery' | 'exteriorViews' | 'roomSpecs', row: any) =>
    setProjectForm((f) => ({ ...f, [key]: [...(f[key] as any[]), row] }));
  const delRow = (key: 'interiorGallery' | 'exteriorViews' | 'roomSpecs', i: number) =>
    setProjectForm((f) => ({ ...f, [key]: (f[key] as any[]).filter((_, k) => k !== i) }));

  const handleDeleteProject = (id: number) => {
    const updated = projects.filter((p) => p.id !== id);
    if (writeStorage(STORAGE_KEYS.projects, updated, showError)) {
      setProjects(updated);
      if (selectedHouseLedgerId === id) {
        setSelectedHouseLedgerId(null);
      }
      showToast('បានលុបគម្រោងផ្ទះរួចរាល់!');
    }
  };

  // Services handlers
  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceForm.en.trim() || !serviceForm.km.trim()) return;
    const updated = [
      ...services,
      { id: Date.now(), en: serviceForm.en.trim(), km: serviceForm.km.trim() }
    ];
    if (writeStorage(STORAGE_KEYS.services, updated, showError)) {
      setServices(updated);
      setServiceForm({ en: '', km: '' });
      showToast('បានបន្ថែមសេវាកម្មថ្មី!');
    }
  };

  const handleSaveServicesList = () => {
    if (writeStorage(STORAGE_KEYS.services, services, showError)) {
      showToast('បានរក្សាទុកបញ្ជីសេវាកម្មទៅទំព័រមុខ!');
    }
  };

  const handleDeleteService = (id: number) => {
    const updated = services.filter((s) => s.id !== id);
    if (writeStorage(STORAGE_KEYS.services, updated, showError)) {
      setServices(updated);
      showToast('បានលុបសេវាកម្ម!');
    }
  };

  // Blog handlers
  const handleSaveBlog = (e: React.FormEvent) => {
    e.preventDefault();
    let updated;
    if (editingBlogId !== null) {
      updated = blogPosts.map((b) =>
        b.id === editingBlogId ? { ...blogForm, id: editingBlogId } : b
      );
      if (writeStorage(STORAGE_KEYS.blog, updated, showError)) {
        setBlogPosts(updated);
        setEditingBlogId(null);
        setBlogForm(EMPTY_BLOG_FORM);
        showToast('បានកែប្រែអត្ថបទ Blog!');
      }
    } else {
      updated = [{ ...blogForm, id: Date.now() }, ...blogPosts];
      if (writeStorage(STORAGE_KEYS.blog, updated, showError)) {
        setBlogPosts(updated);
        setBlogForm(EMPTY_BLOG_FORM);
        showToast('បានបន្ថែមអត្ថបទ Blog ថ្មី!');
      }
    }
  };

  const handleDeleteBlog = (id: number) => {
    const updated = blogPosts.filter((b) => b.id !== id);
    if (writeStorage(STORAGE_KEYS.blog, updated, showError)) {
      setBlogPosts(updated);
      showToast('បានលុបអត្ថបទ Blog!');
    }
  };

  // Quotes handlers
  const handleStatusChange = (id: number, newStatus: string) => {
    const updated = quotes.map((q) => (q.id === id ? { ...q, status: newStatus } : q));
    if (writeStorage(STORAGE_KEYS.quotes, updated, showError)) {
      setQuotes(updated);
      showToast('បានប្តូរស្ថានភាពសំណើ!');
    }
  };

  const handleDeleteQuote = (id: number) => {
    const updated = quotes.filter((q) => q.id !== id);
    if (writeStorage(STORAGE_KEYS.quotes, updated, showError)) {
      setQuotes(updated);
      showToast('បានលុបសំណើ!');
    }
  };

  const handleConvertQuoteToCustomer = (q: QuoteItem) => {
    const exists = customers.some((c) => c.phone === q.phone && c.name.includes(q.client_name));
    if (exists) {
      showToast('អតិថិជននេះមាននៅក្នុងបញ្ជី Customers រួចហើយ!');
      return;
    }
    let maxNum = 0;
    for (const c of customers) {
      const m = String(c.customerCode || '').match(/CUS-(\d+)/i);
      if (m) maxNum = Math.max(maxNum, Number(m[1]) || 0);
    }
    const nextCode = `CUS-${String(Math.max(maxNum + 1, customers.length + 1)).padStart(4, '0')}`;
    const reportStatus = q.status === 'Approved' ? 'សកម្ម' : 'ផ្ទៃក្នុង';
    const newCustomer: CustomerRecord = {
      id: Date.now(),
      customerCode: nextCode,
      name: q.client_name,
      khName: q.client_name,
      enName: q.client_name,
      phone: q.phone,
      email: '',
      location: q.location || 'Phnom Penh',
      province: q.location || 'ភ្នំពេញ',
      projectName: q.project_type || 'Modern Villa',
      totalBudget: Number(q.budget_usd) || 0,
      customerType: 'អ្នកទិញ',
      reportStatus,
      contractCount: 1,
      status: q.status === 'Approved' ? 'Active' : 'Lead',
      joinedDate: q.date || new Date().toISOString().slice(0, 10),
      notes: 'បម្លែងចេញពីសំណើគម្រោង (Project Request)'
    };
    const nextCustomers = [newCustomer, ...customers];
    if (writeStorage(STORAGE_KEYS.customers, nextCustomers, showError)) {
      setCustomers(nextCustomers);
      handleStatusChange(q.id, 'Approved');
      showToast(`បានបញ្ចូល ${q.client_name} (${nextCode}) ទៅក្នុង Customers!`);
    }
  };

  const generateQuoteTrackingCode = (existing: QuoteItem[]) => {
    const year = new Date().getFullYear();
    const used = new Set(existing.map((item) => String(item.trackingCode || '').toUpperCase()));
    for (let i = 0; i < 40; i++) {
      const code = `SW-${year}-${Math.floor(1000 + Math.random() * 9000)}`;
      if (!used.has(code)) return code;
    }
    return `SW-${year}-${String(Date.now()).slice(-4)}`;
  };

  const openQuoteProgressModal = (q: QuoteItem) => {
    setEditingProgressQuoteId(q.id);
    setProgressStagesDraft(
      Array.isArray(q.stages) && q.stages.length > 0
        ? q.stages.map((s) => ({ ...s }))
        : buildDefaultQuoteStages()
    );
    setProgressNoteDraft(q.progressNote || '');
    setProgressLinkedHouseDraft(q.linkedHouseCode || '');
    setNewStageNameDraft('');
  };

  const handleSaveQuoteProgress = () => {
    if (editingProgressQuoteId === null) return;
    const updated = quotes.map((q) => {
      if (q.id !== editingProgressQuoteId) return q;
      return {
        ...q,
        trackingCode: q.trackingCode || generateQuoteTrackingCode(quotes),
        linkedHouseCode: progressLinkedHouseDraft.trim(),
        progressNote: progressNoteDraft.trim(),
        stages: progressStagesDraft.map((s) => ({ ...s }))
      };
    });
    if (writeStorage(STORAGE_KEYS.quotes, updated, showError)) {
      setQuotes(updated);
      setEditingProgressQuoteId(null);
      showToast('បានរក្សាទុកវឌ្ឍនភាពផ្ទះសម្រាប់អតិថិជនរួចរាល់!');
    }
  };

  const handleCopyQuoteCode = (q: QuoteItem) => {
    if (!q.trackingCode) return;
    navigator.clipboard?.writeText(q.trackingCode).catch(() => {});
    setCopiedQuoteCodeId(q.id);
    setTimeout(() => setCopiedQuoteCodeId((prev) => (prev === q.id ? null : prev)), 1600);
  };

  // Hero & Materials adders
  const handleAddHeroSlide = () => {
    setHeroSlides((prev) => [
      ...prev,
      {
        id: Date.now(),
        eyebrow: 'NEW ARCHITECTURAL SERIES',
        khEyebrow: 'ម៉ូដែលស្ថាបត្យកម្មថ្មី',
        titleMain: 'Modern Luxury',
        khTitleMain: 'វីឡាទំនើប',
        titleHighlight: 'Living',
        khTitleHighlight: 'ប្រណីត',
        khmerSub: 'សាងសង់ផ្ទះក្នុងក្តីស្រមៃរបស់អ្នកប្រកបដោយគុណភាព',
        tagline: 'Modern Design • Premium Quality • Phnom Penh',
        khTagline: 'រចនាបថទំនើប • គុណភាពខ្ពស់ • ទំនុកចិត្ត និងស្តង់ដារ',
        image: '/service-2.jpg'
      }
    ]);
  };

  const handleAddMaterial = () => {
    setMaterials((prev) => [
      ...prev,
      {
        id: Date.now(),
        category: 'New Category',
        khCategory: 'ប្រភេទសម្ភារៈថ្មី',
        item: 'Premium Construction Material',
        khItem: 'សម្ភារៈសំណង់ស្តង់ដារអន្តរជាតិ',
        origin: 'Imported Standard',
        khOrigin: 'នាំចូលស្តង់ដារ',
        warranty: 'ធានាគុណភាពរយៈពេល ១០ ឆ្នាំ',
        image: '',
        subItems: []
      }
    ]);
  };

  const patchMaterial = (idx: number, patch: Partial<Material>) =>
    setMaterials((prev) => prev.map((m, i) => (i === idx ? { ...m, ...patch } : m)));

  const patchSub = (idx: number, sIdx: number, patch: Record<string, string>) =>
    setMaterials((prev) =>
      prev.map((m, i) =>
        i === idx
          ? { ...m, subItems: m.subItems.map((s, k) => (k === sIdx ? { ...s, ...patch } : s)) }
          : m
      )
    );

  const handleResetAllDefaults = () => {
    Object.values(STORAGE_KEYS).forEach((k) => {
      if (k !== STORAGE_KEYS.password) localStorage.removeItem(k);
    });
    api('/data', 'DELETE').catch((e) => showError(e.message));
    setProjects(DEFAULT_PROJECTS);
    setQuotes(DEFAULT_QUOTES);
    setCustomers(DEFAULT_CUSTOMERS);
    setEmployees(DEFAULT_EMPLOYEES);
    setFinance(DEFAULT_FINANCE);
    setDocuments(DEFAULT_DOCUMENTS);
    setNotifications(DEFAULT_NOTIFICATIONS);
    setProjectLedgers(DEFAULT_PROJECT_LEDGERS);
    setMaterialInventory(DEFAULT_MATERIAL_INVENTORY);
    setHouses(DEFAULT_HOUSES);
    setContracts(DEFAULT_CONTRACTS);
    setContractPayments(DEFAULT_CONTRACT_PAYMENTS);
    setConstructionExpenses(DEFAULT_CONSTRUCTION_EXPENSES);
    setConstructionTasks(DEFAULT_CONSTRUCTION_TASKS);
    setContractReports(DEFAULT_CONTRACT_REPORTS);
    setReportReceipts(DEFAULT_REPORT_RECEIPTS);
    setRates(DEFAULT_RATES);
    setHeroSlides(DEFAULT_HERO_SLIDES);
    setServices(DEFAULT_SERVICES);
    setMaterialsMap({ default: DEFAULT_MATERIALS });
    setMatTarget('default');
    setBlogPosts(DEFAULT_BLOG_POSTS);
    setAboutData(DEFAULT_ABOUT_DATA);
    setSiteInfo(DEFAULT_SITE_INFO);
    window.dispatchEvent(new Event('skyworld_data_updated'));
    showToast('បានស្ដារទិន្នន័យដើមទាំងអស់ឡើងវិញដោយជោគជ័យ!');
  };

  if (!isAuthenticated || !authUser) {
    return (
      <div
        data-admin-theme={themeMode}
        className="min-h-screen bg-[#040814] text-white flex items-center justify-center p-4 relative"
      >
        <button
          type="button"
          onClick={toggleThemeMode}
          title={themeMode === 'light' ? 'ប្ដូរទៅពណ៌ដើម' : 'ប្ដូរទៅពណ៌ស'}
          className="fixed top-4 right-4 z-40 px-3.5 py-2 rounded-full bg-[#091228] border border-[#D4A738]/75 hover:bg-[#132142] text-xs font-semibold text-[#F6CC54] flex items-center gap-1.5 shadow-[0_4px_16px_rgba(0,0,0,0.4)] transition-colors cursor-pointer whitespace-nowrap"
        >
          {themeMode === 'light' ? (
            <>
              <Moon className="w-3.5 h-3.5" />
              <span>ពណ៌ដើម</span>
            </>
          ) : (
            <>
              <Sun className="w-3.5 h-3.5" />
              <span>ពណ៌ស</span>
            </>
          )}
        </button>
        <KhmerOrnateCard showFlower className="w-full max-w-md p-8">
          <div className="flex flex-col items-center mb-5">
            <div className="w-full h-28 rounded-xl overflow-hidden border border-[#D4A738]/75 shadow-[0_6px_20px_rgba(212,167,56,0.22)] mb-3 relative bg-[#081024]">
              <img
                src="/assets/aistudio/image_15f6c25e.png"
                alt="Angkor Wat Cambodia"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040814]/65 via-transparent to-transparent" />
            </div>
            <h1 className="text-2xl font-extrabold text-center text-[#F9D66B] tracking-tight">
              SKYWORLD PRO
            </h1>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D8B257] mt-0.5">
              Constructing Cambodia
            </p>
            <p className="text-xs text-slate-300 text-center mt-2">
              ប្រព័ន្ធគ្រប់គ្រងគម្រោងសាងសង់ SKYWORLD CAMBODIA
            </p>
          </div>

          {/* Role Selector Tabs: Admin / Manager / Staff */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[#040814]/90 border border-[#D4A738]/40 mb-4">
            {([
              { id: 'admin', label: 'Admin', kh: 'អភិបាល' },
              { id: 'manager', label: 'Manager', kh: 'អ្នកគ្រប់គ្រង' },
              { id: 'staff', label: 'Staff', kh: 'បុគ្គលិក' }
            ] as const).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setLoginRoleTab(tab.id);
                  setLoginError('');
                }}
                className={`py-2 px-2 rounded-lg text-center transition-all cursor-pointer ${
                  loginRoleTab === tab.id
                    ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-extrabold shadow-sm'
                    : 'text-slate-300 hover:text-[#F6CC54]'
                }`}
              >
                <div className="text-xs leading-tight">{tab.label}</div>
                <div className="text-[10px] opacity-85">{tab.kh}</div>
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginRoleTab !== 'admin' && (
              <div>
                <label className="block text-xs font-semibold text-[#F6CC54] mb-1.5">
                  {loginRoleTab === 'manager'
                    ? 'ឈ្មោះគណនីអ្នកគ្រប់គ្រង (Manager Username)'
                    : 'ឈ្មោះគណនីបុគ្គលិក (Staff Username)'}
                </label>
                <input
                  type="text"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder={loginRoleTab === 'manager' ? 'ឧ. sokha.mgr' : 'ឧ. dara.staff'}
                  className="w-full px-4 py-3 rounded-xl bg-[#040814]/90 border border-[#D4A738]/55 text-sm text-white placeholder-slate-500 focus:border-[#F6D365] focus:outline-none font-mono"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#F6CC54] mb-1.5">
                {loginRoleTab === 'admin'
                  ? 'លេខសម្ងាត់អភិបាល (Admin Password)'
                  : loginRoleTab === 'manager'
                  ? 'លេខសម្ងាត់អ្នកគ្រប់គ្រង (Manager Password)'
                  : 'លេខសម្ងាត់បុគ្គលិក (Staff Password)'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="វាយបញ្ចូលលេខសម្ងាត់..."
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-[#040814]/90 border border-[#D4A738]/55 text-sm text-white placeholder-slate-500 focus:border-[#F6D365] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#F6CC54] p-1 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="text-xs text-rose-300 bg-rose-950/60 border border-rose-500/40 px-3 py-2 rounded-lg">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#0A1020] font-extrabold text-sm shadow-[0_6px_20px_rgba(245,184,46,0.3)] transition-all cursor-pointer disabled:opacity-60"
            >
              {loginLoading ? 'កំពុងផ្ទៀងផ្ទាត់...' : 'ចូលគ្រប់គ្រងប្រព័ន្ធ (Login)'}
            </button>

            <div className="text-center pt-1">
              <a
                href="/"
                onClick={handleGoHome}
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#F6CC54] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>ត្រឡប់ទៅទំព័រមុខវេបសាយ</span>
              </a>
            </div>
          </form>
        </KhmerOrnateCard>
      </div>
    );
  }

  // Computed KPI Metrics
  const pendingQuotesCount = quotes.filter((q) => q.status === 'Pending').length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  const lowStockMaterialsCount = materialInventory.filter(
    (m) => Number(m.purchasedQty) - Number(m.usedQty) <= Number(m.minAlertQty)
  ).length;
  const pendingInvoicesCount = finance.filter((f) => f.status === 'Pending' || f.status === 'Overdue').length;
  const totalProjectsBudget = projects.reduce((sum, p) => sum + Number(p.price || 0), 0);
  const avgCompletion =
    projects.length > 0
      ? Math.round(
          projects.reduce((sum, p, idx) => sum + Number(p.progress ?? (85 - idx * 15)), 0) / projects.length
        )
      : 0;
  const timeframeFactor = timeframe === 'month' ? 0.35 : timeframe === 'quarter' ? 0.68 : 1;
  const displayedTotalBudget = Math.round(totalProjectsBudget * timeframeFactor);

  const primaryLedger = projectLedgers[0];
  const primaryLedgerPaid = primaryLedger
    ? primaryLedger.payments.reduce((s, p) => s + Number(p.amountUsd || 0), 0)
    : 0;
  const primaryLedgerRemaining = primaryLedger
    ? Math.max(0, Number(primaryLedger.contractPriceUsd || 0) - primaryLedgerPaid)
    : 0;
  const primaryLedgerMaterialCost = primaryLedger
    ? materialInventory
        .filter((m) => m.projectId === primaryLedger.id)
        .reduce((s, m) => s + Number(m.totalCostUsd ?? Number(m.purchasedQty) * Number(m.unitPriceUsd)), 0)
    : 0;
  const primaryLedgerOtherCosts = primaryLedger
    ? primaryLedger.expenses.reduce((s, ex) => s + Number(ex.amountUsd || 0), 0)
    : 0;
  const primaryLedgerTotalCost = primaryLedgerMaterialCost + primaryLedgerOtherCosts;
  const primaryLedgerProfit = primaryLedger
    ? Number(primaryLedger.contractPriceUsd || 0) - primaryLedgerTotalCost
    : 0;
  const primaryLedgerPaidPct =
    primaryLedger && primaryLedger.contractPriceUsd > 0
      ? Math.min(100, Math.round((primaryLedgerPaid / primaryLedger.contractPriceUsd) * 1000) / 10)
      : 0;

  const allNavItems = [
    { id: 'dashboard', label: 'Dashboard', khSub: 'ផ្ទាំងគ្រប់គ្រង', icon: LayoutDashboard },
    {
      id: 'construction-system',
      label: 'Construction System',
      khSub: 'ប្រព័ន្ធផ្ទះ & កិច្ចសន្យា (.xlsx)',
      icon: FileSpreadsheet,
      badge: houses.length
    },
    {
      id: 'contract-report',
      label: 'Construction Report',
      khSub: 'បញ្ជីកិច្ចសន្យា (27 Columns)',
      icon: ClipboardList,
      badge: contractReports.length
    },
    {
      id: 'report-receipts',
      label: 'Payment Receipts',
      khSub: 'បញ្ជីទទួលប្រាក់ (11 Columns)',
      icon: Wallet,
      badge: reportReceipts.length
    },
    { id: 'customers', label: 'Customers', khSub: 'គ្រប់គ្រងអតិថិជន', icon: Users },
    {
      id: 'quotes',
      label: 'Project Requests',
      khSub: 'ទទួល និងពិនិត្យសំណើ',
      icon: FileText,
      badge: pendingQuotesCount
    },
    { id: 'projects', label: 'Projects', khSub: 'គ្រប់គ្រងគម្រោងសាងសង់', icon: Building2 },
    {
      id: 'project-finance',
      label: 'Payments & Materials',
      khSub: 'ការបង់ប្រាក់ សម្ភារៈ និងចំណេញ',
      icon: Calculator,
      badge: lowStockMaterialsCount
    },
    { id: 'employees', label: 'Managers & Staff', khSub: 'អ្នកគ្រប់គ្រង និងបុគ្គលិក', icon: Briefcase },
    { id: 'finance', label: 'Finance', khSub: 'ចំណូល ចំណាយ និងទូទាត់', icon: DollarSign },
    { id: 'documents', label: 'Documents', khSub: 'ប្លង់ កិច្ចសន្យា និង PDF', icon: FolderOpen },
    {
      id: 'notifications',
      label: 'Notifications',
      khSub: 'ការជូនដំណឹង',
      icon: Bell,
      badge: unreadNotificationsCount + lowStockMaterialsCount
    },
    { id: 'settings', label: 'Settings', khSub: 'កំណត់ប្រព័ន្ធ', icon: Settings },
    { id: 'cms', label: 'Website CMS', khSub: 'គ្រប់គ្រងមាតិកាវេបសាយ', icon: Globe }
  ];

  const navItems = allNavItems.filter((item) => {
    if (authUser.role === 'admin') return true;
    if (authUser.role === 'manager') return item.id !== 'settings' && item.id !== 'cms';
    return item.id !== 'finance' && item.id !== 'settings' && item.id !== 'cms';
  });

  const activeMeta =
    navItems.find((n) => n.id === activeTab) || {
      id: 'dashboard',
      label: 'Dashboard',
      khSub: 'ផ្ទាំងគ្រប់គ្រង'
    };

  const filteredQuotes = quotes.filter((q) => {
    const matchStatus = quoteStatusFilter === 'All' || q.status === quoteStatusFilter;
    const term = quoteSearch.trim().toLowerCase();
    const matchSearch =
      !term ||
      q.client_name.toLowerCase().includes(term) ||
      q.phone.toLowerCase().includes(term) ||
      q.project_type.toLowerCase().includes(term) ||
      q.location.toLowerCase().includes(term);
    return matchStatus && matchSearch;
  });

  const qTerm = globalSearch.trim().toLowerCase();
  const quickMatches = qTerm
    ? [
        ...projects
          .filter((p) => p.title.toLowerCase().includes(qTerm) || p.khTitle.toLowerCase().includes(qTerm) || p.location.toLowerCase().includes(qTerm))
          .slice(0, 3)
          .map((p) => ({ kind: 'Project', title: p.title, sub: `${p.location} · $${Number(p.price).toLocaleString()}`, tab: 'projects' })),
        ...customers
          .filter((c) => c.name.toLowerCase().includes(qTerm) || c.phone.toLowerCase().includes(qTerm))
          .slice(0, 3)
          .map((c) => ({ kind: 'Customer', title: c.name, sub: `${c.phone} · ${c.projectName}`, tab: 'customers' })),
        ...quotes
          .filter((q) => q.client_name.toLowerCase().includes(qTerm) || q.phone.toLowerCase().includes(qTerm))
          .slice(0, 3)
          .map((q) => ({ kind: 'Request', title: q.client_name, sub: `${q.project_type} · ${q.status}`, tab: 'quotes' }))
      ]
    : [];

  const storagePercent = Math.min(100, Math.max(4, Math.round((storageKb / 5120) * 100)));
  const isNarrowScreen = viewportWidth < DESKTOP_WIDTH;
  const scaleFactor =
    isNarrowScreen && mobileScaleMode === 'fit'
      ? Math.max(0.25, Math.min(1, viewportWidth / DESKTOP_WIDTH))
      : 1;

  return (
    <div
      data-admin-theme={themeMode}
      className={`min-h-screen w-full bg-[#040814] text-slate-100 relative ${
        isNarrowScreen && mobileScaleMode === 'fit'
          ? 'overflow-x-hidden'
          : isNarrowScreen
          ? 'overflow-x-auto'
          : ''
      }`}
    >
      {saveToast && (
        <div className="fixed top-4 right-4 z-50 px-4 py-2.5 rounded-lg bg-emerald-950/95 border border-emerald-500/70 text-xs font-semibold text-emerald-200 flex items-center gap-2 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {errorToast && (
        <div className="fixed top-16 right-4 z-50 max-w-sm px-4 py-2.5 rounded-lg bg-rose-950/95 border border-rose-500/70 text-xs font-semibold text-rose-200 shadow-2xl">
          {errorToast}
        </div>
      )}

      {isNarrowScreen && (
        <div className="fixed bottom-3 right-3 z-50 flex items-center gap-1 p-1 rounded-full bg-[#091228]/95 border border-[#D4A738]/85 shadow-[0_8px_24px_rgba(0,0,0,0.8)] backdrop-blur-md">
          <button
            type="button"
            onClick={() => setMobileScaleMode('fit')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              mobileScaleMode === 'fit'
                ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022]'
                : 'text-slate-300 hover:text-[#F6CC54]'
            }`}
          >
            <Monitor className="w-3 h-3" />
            <span>ដូចកុំព្យូទ័រ</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileScaleMode('actual')}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors ${
              mobileScaleMode === 'actual'
                ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022]'
                : 'text-slate-300 hover:text-[#F6CC54]'
            }`}
          >
            <Maximize2 className="w-3 h-3" />
            <span>100%</span>
          </button>
        </div>
      )}

      <div
        style={
          isNarrowScreen && mobileScaleMode === 'fit' && shellHeight > 0
            ? { height: `${Math.ceil(shellHeight * scaleFactor)}px` }
            : undefined
        }
      >
        <div
          ref={desktopShellRef}
          style={
            isNarrowScreen
              ? {
                  width: `${DESKTOP_WIDTH}px`,
                  transform: mobileScaleMode === 'fit' ? `scale(${scaleFactor})` : undefined,
                  transformOrigin: 'top left'
                }
              : undefined
          }
          className="min-h-screen bg-[#040814] bg-[radial-gradient(ellipse_at_top_right,rgba(212,167,56,0.08),transparent_45%),radial-gradient(ellipse_at_bottom_left,rgba(29,78,216,0.12),transparent_50%)] text-slate-100 flex p-3 gap-3"
        >
      {/* ====================================================================
          LEFT SIDEBAR NAVIGATION (KHMER ROYAL GOLD & ANGKOR WAT THEME)
         ==================================================================== */}
      <aside className="static translate-x-0 w-[252px] rounded-2xl bg-gradient-to-b from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/75 shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(212,167,56,0.10)] flex flex-col justify-between shrink-0 overflow-hidden">
        {/* Top Golden Angkor Crown + Brand Header */}
        <div className="relative px-4 pt-3 pb-2 flex-1 overflow-y-auto">

          <div className="flex flex-col items-center text-center pb-3 mb-3 border-b border-[#D4A738]/30">
            <div className="text-base font-extrabold tracking-wide text-[#F9D66B] leading-tight mt-0.5">
              SKYWORLD PRO
            </div>
            <div className="text-[10px] font-semibold text-[#D8B257] tracking-[0.16em] uppercase mt-0.5">
              Constructing Cambodia
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'projects') {
                      setSelectedHouseLedgerId(null);
                    }
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full px-3.5 py-2.5 rounded-full text-xs font-semibold flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-extrabold shadow-[0_4px_16px_rgba(245,184,46,0.38)] border border-[#FFF1B8]/70'
                      : 'text-slate-100 hover:text-[#FDE07B] hover:bg-[#D4A738]/10'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#091022]' : 'text-[#F5C443]'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-mono font-bold flex items-center justify-center tabular-nums ${
                        isActive ? 'bg-[#091022] text-[#F9D66B]' : 'bg-red-600 text-white shadow-[0_0_8px_rgba(220,38,38,0.6)]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Lotus Pond Artwork + Storage & Quick Website / Logout */}
        <div className="relative pt-3 border-t border-[#D4A738]/25">
          <div className="px-3.5 pb-2.5">
            <div className="relative w-full h-28 rounded-xl overflow-hidden border border-[#D4A738]/65 shadow-[0_4px_16px_rgba(0,0,0,0.45)] bg-[#081024]">
              <img
                src="/assets/aistudio/image_97fda11a.png"
                alt="Khmer Lotus Pond Nature"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040814]/65 via-transparent to-transparent" />
            </div>
          </div>

          <div className="relative z-10 px-3.5 pb-3.5 space-y-2.5 bg-gradient-to-t from-[#040814] via-[#040814]/90 to-transparent">
            <div className="rounded-xl bg-[#081024]/90 border border-[#D4A738]/40 px-3 py-2 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-semibold text-[#F6CC54]">
                  <HardDrive className="w-3.5 h-3.5" />
                  <span>Storage</span>
                </span>
                <span className="font-mono text-[10px] text-slate-300 tabular-nums">{storagePercent}%</span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-slate-800/90 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#D97706] to-[#FDE047] rounded-full transition-all"
                  style={{ width: `${storagePercent}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <a
                href="/"
                onClick={handleGoHome}
                className="px-2.5 py-2 rounded-lg bg-[#0A1328] hover:bg-[#132142] border border-[#D4A738]/55 text-[11px] font-semibold text-[#F9D66B] flex items-center justify-center gap-1 whitespace-nowrap transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                <span>ទំព័រមុខ</span>
              </a>
              <button
                type="button"
                onClick={handleLogout}
                className="px-2.5 py-2 rounded-lg bg-rose-950/50 hover:bg-rose-900/60 border border-rose-500/40 text-[11px] font-semibold text-rose-200 flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
              >
                <LogOut className="w-3 h-3" />
                <span>ចាកចេញ</span>
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* ====================================================================
          MAIN WORKSPACE (TOP BAR + CONTENT VIEWPORT)
         ==================================================================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 px-4 sm:px-6 pt-3 pb-2 bg-[#040814]/90 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <KhmerTitlePlaque title={activeMeta.label} subtitle={activeMeta.khSub} />
            </div>

            <div className="flex items-center gap-2.5 shrink-0 relative">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#091228] border border-[#D4A738]/75 text-xs text-slate-100 shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                <Calendar className="w-3.5 h-3.5 text-[#F6CC54]" />
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value as typeof timeframe)}
                  aria-label="Timeframe filter"
                  className="bg-transparent text-xs font-semibold text-slate-100 focus:outline-none cursor-pointer"
                >
                  <option value="all" className="bg-[#0A1328]">Dec 2026 • All Time</option>
                  <option value="month" className="bg-[#0A1328]">This Month</option>
                  <option value="quarter" className="bg-[#0A1328]">This Quarter</option>
                  <option value="year" className="bg-[#0A1328]">Full Year 2026</option>
                </select>
              </div>

              <button
                type="button"
                onClick={toggleThemeMode}
                aria-label={themeMode === 'light' ? 'ប្ដូរទៅពណ៌ដើម' : 'ប្ដូរទៅពណ៌ស'}
                title={themeMode === 'light' ? 'ប្ដូរទៅពណ៌ដើម' : 'ប្ដូរទៅពណ៌ស'}
                className="h-10 px-3.5 rounded-full border bg-[#091228] border-[#D4A738]/75 text-[#F6CC54] hover:bg-[#132142] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.4)]"
              >
                {themeMode === 'light' ? (
                  <>
                    <Moon className="w-3.5 h-3.5 shrink-0" />
                    <span>ពណ៌ដើម</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5 shrink-0" />
                    <span>ពណ៌ស</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Quick search"
                className={`w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  searchOpen
                    ? 'bg-[#F5C443] border-[#FFF1B8] text-[#091022]'
                    : 'bg-[#091228] border-[#D4A738]/75 text-[#F6CC54] hover:bg-[#132142]'
                }`}
              >
                <Search className="w-4 h-4" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    if (authUser.role === 'admin') setActiveTab('settings');
                  }}
                  className="flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#091228] border border-[#D4A738]/75 hover:border-[#F9D66B] transition-colors cursor-pointer shadow-[0_4px_18px_rgba(0,0,0,0.45)]"
                >
                  <div
                    className={`w-8 h-8 rounded-full border text-white font-bold text-xs flex items-center justify-center shrink-0 ${
                      authUser.role === 'admin'
                        ? 'bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] border-sky-300/40'
                        : authUser.role === 'manager'
                        ? 'bg-gradient-to-br from-[#D97706] to-[#B45309] border-amber-300/40'
                        : 'bg-gradient-to-br from-[#0284C7] to-[#0369A1] border-sky-300/40'
                    }`}
                  >
                    {authUser.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="block text-left leading-tight">
                    <div className="text-xs font-bold text-white whitespace-nowrap">{authUser.name}</div>
                    <div className="text-[10px] text-[#F6CC54] whitespace-nowrap">
                      {authUser.role === 'admin'
                        ? 'Administrator'
                        : authUser.role === 'manager'
                        ? 'Manager (អ្នកគ្រប់គ្រង)'
                        : 'Staff (បុគ្គលិក)'}
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#F6CC54] block" />
                </button>
                {/* Champa Flower Cluster Ornament on Top-Right Profile */}
                <ChampaFlowerClusterSVG
                  variant="large"
                  className="block w-14 h-12 absolute -top-3 -right-4 pointer-events-none select-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
          </div>

          {searchOpen && (
            <div className="mt-3 rounded-xl bg-[#091228] border border-[#D4A738]/70 p-3 shadow-2xl">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#F6CC54] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="ស្វែងរកគម្រោង អតិថិជន ឬសំណើ (Search projects, customers, requests)..."
                  className="flex-1 bg-transparent text-xs text-white placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setGlobalSearch('');
                  }}
                  className="text-slate-400 hover:text-white p-1 cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {qTerm && (
                <div className="mt-2 pt-2 border-t border-[#D4A738]/20 grid sm:grid-cols-3 gap-2">
                  {quickMatches.length === 0 ? (
                    <div className="text-xs text-slate-400 py-1 col-span-3">រកមិនឃើញលទ្ធផលសម្រាប់ "{globalSearch}"</div>
                  ) : (
                    quickMatches.map((m, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setActiveTab(m.tab);
                          setSearchOpen(false);
                        }}
                        className="text-left px-3 py-2 rounded-lg bg-[#050A17] hover:bg-[#122042] border border-[#D4A738]/30 transition-colors cursor-pointer"
                      >
                        <div className="text-[10px] font-semibold text-[#F6CC54] uppercase">{m.kind}</div>
                        <div className="text-xs font-bold text-white truncate">{m.title}</div>
                        <div className="text-[11px] text-slate-400 truncate">{m.sub}</div>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>
          )}
        </header>

        <main className="flex-1 px-4 sm:px-6 pb-6 pt-2 space-y-5 overflow-y-auto">
          {/* ================================================================
              1. DASHBOARD OVERVIEW
             ================================================================ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-5">
              {/* 4 Ornate Khmer Gold KPI Cards Row */}
              <div className="grid grid-cols-4 gap-4">
                <KhmerOrnateCard showFlower className="p-5">
                  <div className="flex items-center justify-between gap-3 h-full">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] border border-sky-300/40 text-white shadow-[0_0_18px_rgba(37,99,235,0.45)] flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5 text-[#FDE07B]" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white leading-snug">
                          គម្រោងសកម្ម
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
                          (ACTIVE PROJECTS)
                        </div>
                        <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                          {projects.length}
                        </div>
                        <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>16% vs last month</span>
                        </div>
                      </div>
                    </div>
                    <Sparkline points={[4, 6, 5, 8, 7, 10, 12]} color="#F5B82E" />
                  </div>
                </KhmerOrnateCard>

                <KhmerOrnateCard showFlower className="p-5">
                  <div className="flex items-center justify-between gap-3 h-full">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] border border-violet-300/40 text-white shadow-[0_0_18px_rgba(124,58,237,0.45)] flex items-center justify-center shrink-0">
                        <Wallet className="w-5 h-5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white leading-snug">
                          ថវិកាគម្រោងសរុប
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
                          (TOTAL BUDGET)
                        </div>
                        <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                          ${displayedTotalBudget.toLocaleString()}
                        </div>
                        <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>16% vs last month</span>
                        </div>
                      </div>
                    </div>
                    <Sparkline points={[12, 15, 14, 19, 18, 22, 27]} color="#D946EF" />
                  </div>
                </KhmerOrnateCard>

                <KhmerOrnateCard showFlower className="p-5">
                  <div className="flex items-center justify-between gap-3 h-full">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#16A34A] to-[#15803D] border border-emerald-300/40 text-white shadow-[0_0_18px_rgba(22,163,74,0.45)] flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white leading-snug">
                          អត្រាបញ្ចប់គម្រោង
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
                          (COMPLETION)
                        </div>
                        <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                          {avgCompletion}%
                        </div>
                        <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>12% vs last month</span>
                        </div>
                      </div>
                    </div>
                    <Sparkline points={[45, 50, 54, 59, 63, 68, avgCompletion]} color="#22C55E" />
                  </div>
                </KhmerOrnateCard>

                <KhmerOrnateCard showFlower className="p-5">
                  <div className="flex items-center justify-between gap-3 h-full">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D97706] to-[#B45309] border border-amber-300/40 text-white shadow-[0_0_18px_rgba(217,119,6,0.45)] flex items-center justify-center shrink-0">
                        <ClipboardList className="w-5 h-5 text-white" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white leading-snug">
                          កំពុងរង់ចាំ
                        </div>
                        <div className="text-[10px] font-semibold tracking-wider text-slate-300 uppercase">
                          (PENDING)
                        </div>
                        <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-1">
                          {pendingQuotesCount + pendingInvoicesCount}
                        </div>
                        <div className="text-[11px] text-[#F7CE5B] font-semibold flex items-center gap-1 mt-1">
                          <TrendingDown className="w-3 h-3" />
                          <span>
                            {pendingQuotesCount} requests · {pendingInvoicesCount} invoices
                          </span>
                        </div>
                      </div>
                    </div>
                    <Sparkline points={[8, 7, 9, 6, 5, 4, pendingQuotesCount + pendingInvoicesCount]} color="#F59E0B" />
                  </div>
                </KhmerOrnateCard>
              </div>

              {/* 3 Analytics Charts Row */}
              <div className="grid grid-cols-3 gap-4">
                <MonthlyCostBarChart totalBudget={displayedTotalBudget} timeframe={timeframe} />
                <BudgetDonutChart projects={projects} finance={finance} />
                <ProjectProgressLineChart projects={projects} />
              </div>
            </div>
          )}

          {/* ================================================================
              1B. CONSTRUCTION WORKBOOK SYSTEM (ប្រព័ន្ធគ្រប់គ្រងផ្ទះ និងសំណង់ .xlsx)
             ================================================================ */}
          {activeTab === 'construction-system' && (
            <ConstructionWorkbookView
              houses={houses}
              customers={customers}
              contracts={contracts}
              contractReports={contractReports}
              reportReceipts={reportReceipts}
              contractPayments={contractPayments}
              constructionExpenses={constructionExpenses}
              constructionTasks={constructionTasks}
              projects={projects}
              employees={employees}
              currentUserName={authUser.name}
              currentRole={authUser.role}
              onSaveHouses={(next) => {
                if (writeStorage(STORAGE_KEYS.houses, next, showError)) setHouses(next);
              }}
              onSaveCustomers={(next) => {
                if (writeStorage(STORAGE_KEYS.customers, next, showError)) setCustomers(next);
              }}
              onSaveContracts={(next) => {
                if (writeStorage(STORAGE_KEYS.contracts, next, showError)) setContracts(next);
              }}
              onSaveContractReports={(next) => {
                if (writeStorage(STORAGE_KEYS.contractReports, next, showError))
                  setContractReports(next);
              }}
              onSaveReportReceipts={(next) => {
                if (writeStorage(STORAGE_KEYS.reportReceipts, next, showError))
                  setReportReceipts(next);
              }}
              onSavePayments={(next) => {
                if (writeStorage(STORAGE_KEYS.contractPayments, next, showError))
                  setContractPayments(next);
              }}
              onSaveExpenses={(next) => {
                if (writeStorage(STORAGE_KEYS.constructionExpenses, next, showError))
                  setConstructionExpenses(next);
              }}
              onSaveTasks={(next) => {
                if (writeStorage(STORAGE_KEYS.constructionTasks, next, showError))
                  setConstructionTasks(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              1C. CONSTRUCTION REPORT (បញ្ជីកិច្ចសន្យា · 27 Columns)
             ================================================================ */}
          {activeTab === 'contract-report' && (
            <ContractReportSheetView
              records={contractReports}
              receipts={reportReceipts}
              currentRole={authUser.role}
              onSaveRecords={(next) => {
                if (writeStorage(STORAGE_KEYS.contractReports, next, showError))
                  setContractReports(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              1D. PAYMENT RECEIPTS (បញ្ជីទទួលប្រាក់ · 11 Columns)
             ================================================================ */}
          {activeTab === 'report-receipts' && (
            <ReportReceiptsSheetView
              receipts={reportReceipts}
              contracts={contractReports}
              currentRole={authUser.role}
              onSaveReceipts={(next) => {
                if (writeStorage(STORAGE_KEYS.reportReceipts, next, showError))
                  setReportReceipts(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              2. CUSTOMERS MANAGEMENT
             ================================================================ */}
          {activeTab === 'customers' && (
            <CustomersView
              customers={customers}
              projects={projects}
              contracts={contracts}
              contractPayments={contractPayments}
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.customers, next, showError)) setCustomers(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              3. PROJECT REQUESTS (ទទួល និងពិនិត្យសំណើ)
             ================================================================ */}
          {activeTab === 'quotes' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    ទទួល និងពិនិត្យសំណើគម្រោង (Project Requests)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    សំណើសុំសម្រង់តម្លៃពីអតិថិជនលើវេបសាយ · រង់ចាំពិនិត្យ:{' '}
                    <span className="font-mono font-bold text-amber-400">{pendingQuotesCount}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[220px] max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={quoteSearch}
                    onChange={(e) => setQuoteSearch(e.target.value)}
                    placeholder="ស្វែងរកឈ្មោះ លេខទូរស័ព្ទ ឬទីតាំង..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg">
                  {['All', 'Pending', 'Contacted', 'Approved'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setQuoteStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        quoteStatusFilter === st ? 'bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold' : 'text-slate-300 hover:text-[#F7CE5B]'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#050A17]/80 text-[#E9C97B] border-b border-[#D4A738]/25">
                      <tr>
                        <th className="py-3 px-4 font-semibold">ឈ្មោះអតិថិជន</th>
                        <th className="py-3 px-4 font-semibold">លេខទូរស័ព្ទ</th>
                        <th className="py-3 px-4 font-semibold">ម៉ូដែល & ទីតាំង</th>
                        <th className="py-3 px-4 font-semibold text-right">ថវិកាប៉ាន់ស្មាន</th>
                        <th className="py-3 px-4 font-semibold">ស្ថានភាព</th>
                        <th className="py-3 px-4 font-semibold text-right">សកម្មភាព</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {filteredQuotes.map((q) => {
                        const stageList =
                          Array.isArray(q.stages) && q.stages.length > 0
                            ? q.stages
                            : [];
                        const doneCount = stageList.filter((s) => s.status === 'រួចរាល់').length;
                        return (
                          <tr key={q.id} className="hover:bg-slate-800/35 transition-colors">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-white">{q.client_name}</div>
                              <div className="flex flex-wrap items-center gap-1.5 mt-1">
                                {q.trackingCode ? (
                                  <button
                                    type="button"
                                    onClick={() => handleCopyQuoteCode(q)}
                                    className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-amber-300 font-mono text-[10px] font-bold inline-flex items-center gap-1 hover:bg-amber-500/25 cursor-pointer"
                                    title="ចម្លងលេខកូដតាមដាន"
                                  >
                                    <span>{q.trackingCode}</span>
                                    {copiedQuoteCodeId === q.id ? (
                                      <Check className="w-2.5 h-2.5 text-emerald-400" />
                                    ) : (
                                      <Copy className="w-2.5 h-2.5" />
                                    )}
                                  </button>
                                ) : (
                                  <span className="text-[10px] text-slate-500">គ្មានលេខកូដ</span>
                                )}
                                {q.linkedHouseCode ? (
                                  <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 font-mono text-[10px]">
                                    {q.linkedHouseCode}
                                  </span>
                                ) : stageList.length > 0 ? (
                                  <span className="text-[10px] text-slate-400 font-mono">
                                    {doneCount}/{stageList.length} រួចរាល់
                                  </span>
                                ) : null}
                              </div>
                            </td>
                            <td className="py-3 px-4 font-mono tabular-nums text-slate-300">{q.phone}</td>
                            <td className="py-3 px-4">
                              <div className="font-medium text-blue-300">{q.project_type}</div>
                              <div className="text-[11px] text-slate-400">{q.location}</div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-bold text-white tabular-nums">
                              ${Number(q.budget_usd).toLocaleString()}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                value={q.status}
                                onChange={(e) => handleStatusChange(q.id, e.target.value)}
                                className="px-2.5 py-1.5 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white focus:border-blue-500 focus:outline-none"
                              >
                                <option value="Pending">Pending (រង់ចាំពិនិត្យ)</option>
                                <option value="Contacted">Contacted (បានទាក់ទងរួច)</option>
                                <option value="Approved">Approved (អនុម័តសាងសង់)</option>
                              </select>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => openQuoteProgressModal(q)}
                                  className="px-2.5 py-1.5 rounded-md bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                  title="កែប្រែវឌ្ឍនភាពផ្ទះ"
                                >
                                  <Wrench className="w-3.5 h-3.5" />
                                  <span>វឌ្ឍនភាពផ្ទះ</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleConvertQuoteToCustomer(q)}
                                  className="px-2.5 py-1.5 rounded-md bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                                  title="បញ្ចូលទៅក្នុង Customers"
                                >
                                  <UserCheck className="w-3.5 h-3.5" />
                                  <span>បង្កើតអតិថិជន</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteQuote(q.id)}
                                  className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                  title="លុប"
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

              {editingProgressQuoteId !== null && (() => {
                const targetQuote = quotes.find((item) => item.id === editingProgressQuoteId);
                if (!targetQuote) return null;
                return (
                  <div
                    className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
                    onClick={() => setEditingProgressQuoteId(null)}
                  >
                    <div
                      className="w-full max-w-2xl rounded-2xl bg-[#0B152E] border border-[#D4A738]/70 shadow-2xl overflow-hidden my-auto"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="px-5 py-4 border-b border-[#D4A738]/30 flex items-center justify-between gap-3">
                        <div>
                          <h3 className="text-base font-bold text-white">
                            គ្រប់គ្រងវឌ្ឍនភាពផ្ទះ — {targetQuote.client_name}
                          </h3>
                          <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
                            {targetQuote.trackingCode || 'នឹងបង្កើតលេខកូដស្វ័យប្រវត្តិពេលរក្សាទុក'} ·{' '}
                            {targetQuote.project_type}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingProgressQuoteId(null)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto text-xs">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                              ភ្ជាប់ទៅផ្ទះជាក់ស្តែង (ទាញការងារស្វ័យប្រវត្តិ)
                            </label>
                            <select
                              value={progressLinkedHouseDraft}
                              onChange={(e) => setProgressLinkedHouseDraft(e.target.value)}
                              className="w-full px-3 py-2 rounded-lg bg-[#050A17] border border-slate-700 text-xs text-white focus:border-[#D4A738] focus:outline-none"
                            >
                              <option value="">-- មិនភ្ជាប់ (ប្រើបញ្ជីខាងក្រោម) --</option>
                              {houses.map((h) => (
                                <option key={h.id} value={h.houseCode}>
                                  {h.houseCode} — {h.houseName}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                              កំណត់ចំណាំពីវិស្វករ (បង្ហាញដល់ភ្ញៀវ)
                            </label>
                            <input
                              type="text"
                              value={progressNoteDraft}
                              onChange={(e) => setProgressNoteDraft(e.target.value)}
                              placeholder="ឧ. ចាក់គ្រឹះរួចរាល់ កំពុងចាប់ផ្តើមសសរជាន់ទី១..."
                              className="w-full px-3 py-2 rounded-lg bg-[#050A17] border border-slate-700 text-xs text-white focus:border-[#D4A738] focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#F9D769]">
                              ដំណាក់កាលសាងសង់ (រួចរាល់ vs នៅខ្វះ)
                            </span>
                            {progressLinkedHouseDraft && (
                              <span className="text-[11px] text-sky-300">
                                * ពេលភ្ជាប់ផ្ទះ អតិថិជននឹងឃើញកិច្ចការសាងសង់ផ្ទាល់ពី Construction Tasks
                              </span>
                            )}
                          </div>

                          <div className="space-y-2">
                            {progressStagesDraft.map((stage, idx) => (
                              <div
                                key={stage.id}
                                className="flex flex-wrap sm:flex-nowrap items-center gap-2 p-2.5 rounded-lg bg-[#050A17]/90 border border-slate-800"
                              >
                                <input
                                  type="text"
                                  value={stage.name}
                                  onChange={(e) =>
                                    setProgressStagesDraft((prev) =>
                                      prev.map((item, i) =>
                                        i === idx ? { ...item, name: e.target.value } : item
                                      )
                                    )
                                  }
                                  className="flex-1 min-w-[160px] px-2.5 py-1.5 rounded bg-[#0B152E] border border-slate-700 text-xs text-white focus:border-[#D4A738] focus:outline-none"
                                />
                                <select
                                  value={stage.status}
                                  onChange={(e) =>
                                    setProgressStagesDraft((prev) =>
                                      prev.map((item, i) =>
                                        i === idx
                                          ? { ...item, status: e.target.value as QuoteStageStatus }
                                          : item
                                      )
                                    )
                                  }
                                  className={`px-2.5 py-1.5 rounded border text-xs font-semibold focus:outline-none ${
                                    stage.status === 'រួចរាល់'
                                      ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300'
                                      : stage.status === 'កំពុងធ្វើ'
                                      ? 'bg-amber-950/60 border-amber-500/50 text-amber-300'
                                      : 'bg-slate-900 border-slate-700 text-slate-300'
                                  }`}
                                >
                                  <option value="មិនទាន់ធ្វើ">មិនទាន់ធ្វើ</option>
                                  <option value="កំពុងធ្វើ">កំពុងធ្វើ</option>
                                  <option value="រួចរាល់">រួចរាល់</option>
                                </select>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProgressStagesDraft((prev) =>
                                      prev.filter((_, i) => i !== idx)
                                    )
                                  }
                                  className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
                                  title="លុបដំណាក់កាល"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center gap-2 pt-1">
                            <input
                              type="text"
                              value={newStageNameDraft}
                              onChange={(e) => setNewStageNameDraft(e.target.value)}
                              placeholder="បន្ថែមដំណាក់កាលថ្មី ឧ. របងជុំវិញផ្ទះ..."
                              className="flex-1 px-3 py-2 rounded-lg bg-[#050A17] border border-slate-700 text-xs text-white focus:border-[#D4A738] focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const trimmed = newStageNameDraft.trim();
                                if (!trimmed) return;
                                setProgressStagesDraft((prev) => [
                                  ...prev,
                                  {
                                    id: `custom-${Date.now()}`,
                                    name: trimmed,
                                    status: 'មិនទាន់ធ្វើ'
                                  }
                                ]);
                                setNewStageNameDraft('');
                              }}
                              className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>បន្ថែម</span>
                            </button>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                          <button
                            type="button"
                            onClick={() => setEditingProgressQuoteId(null)}
                            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold cursor-pointer"
                          >
                            បោះបង់
                          </button>
                          <button
                            type="button"
                            onClick={handleSaveQuoteProgress}
                            className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] text-[#091022] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Save className="w-3.5 h-3.5" />
                            <span>រក្សាទុកវឌ្ឍនភាព</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {/* ================================================================
              4. PROJECTS MANAGEMENT (គ្រប់គ្រងគម្រោងសាងសង់)
             ================================================================ */}
          {activeTab === 'projects' && selectedHouseLedgerId !== null && (
            <ProjectFinanceView
              ledgers={projectLedgers}
              materials={materialInventory}
              projects={projects}
              companyName={siteInfo.companyName}
              companyPhone={siteInfo.phone}
              companyAddress={siteInfo.address}
              currentUserName={authUser.name}
              currentRole={authUser.role}
              initialProjectId={selectedHouseLedgerId}
              initialSubTab={selectedHouseSubTab}
              onBack={() => setSelectedHouseLedgerId(null)}
              onSaveLedgers={(next) => {
                if (writeStorage(STORAGE_KEYS.projectLedgers, next, showError)) {
                  setProjectLedgers(next);
                }
              }}
              onSaveMaterials={(next) => {
                if (writeStorage(STORAGE_KEYS.materialInventory, next, showError)) {
                  setMaterialInventory(next);
                }
              }}
              showToast={showToast}
              showError={showError}
            />
          )}

          {activeTab === 'projects' && selectedHouseLedgerId === null && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    គ្រប់គ្រងគម្រោងសាងសង់ & ម៉ូដែលផ្ទះ (Projects)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    តាមដានការបង់ប្រាក់ ប្រាក់កក់ សម្ភារៈឃ្លាំង និងចំណេញសរុបសម្រាប់ផ្ទះនីមួយៗ
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (showProjectForm) {
                      setShowProjectForm(false);
                      setEditingId(null);
                      setProjectForm(EMPTY_PROJECT_FORM);
                    } else {
                      setEditingId(null);
                      setProjectForm(EMPTY_PROJECT_FORM);
                      setShowProjectForm(true);
                    }
                  }}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  {showProjectForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{showProjectForm ? 'បិទទម្រង់' : 'បន្ថែមគម្រោងថ្មី'}</span>
                </button>
              </div>

              {showProjectForm && (
                <form
                  onSubmit={handleSaveProject}
                  className="p-5 rounded-xl bg-[#091228] border border-[#D4A738]/70 grid grid-cols-3 gap-4"
                >
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ប្រភេទ (Tag)</label>
                    <input
                      type="text"
                      value={projectForm.tag}
                      onChange={(e) => setProjectForm({ ...projectForm, tag: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ឈ្មោះគម្រោង / ផ្ទះ (English) *</label>
                    <input
                      type="text"
                      required
                      value={projectForm.title}
                      onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                      placeholder="e.g. Royal Modern Villa"
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ឈ្មោះគម្រោង / ផ្ទះ (ខ្មែរ) *</label>
                    <input
                      type="text"
                      required
                      value={projectForm.khTitle}
                      onChange={(e) => setProjectForm({ ...projectForm, khTitle: e.target.value })}
                      placeholder="ឧ. វីឡាទំនើបប្រណីត"
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">តម្លៃសាងសង់ ($ USD) *</label>
                    <input
                      type="number"
                      required
                      value={projectForm.price}
                      onChange={(e) => setProjectForm({ ...projectForm, price: e.target.value })}
                      placeholder="120000"
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ប្រធានគម្រោង (Manager)</label>
                    <input
                      type="text"
                      list="skyworld-managers-list"
                      value={projectForm.manager}
                      onChange={(e) => setProjectForm({ ...projectForm, manager: e.target.value })}
                      placeholder="ជ្រើសរើស ឬវាយឈ្មោះអ្នកគ្រប់គ្រង..."
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <datalist id="skyworld-managers-list">
                      {employees
                        .slice()
                        .sort((a, b) => (getEmployeeLevel(a) === 'Manager' ? -1 : 1) - (getEmployeeLevel(b) === 'Manager' ? -1 : 1))
                        .map((emp) => (
                          <option key={emp.id} value={emp.name}>
                            {getEmployeeLevel(emp)} · {emp.role}
                          </option>
                        ))}
                    </datalist>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ស្ថានភាព & វឌ្ឍនភាព (%)</label>
                    <div className="flex gap-2">
                      <select
                        value={projectForm.status}
                        onChange={(e) =>
                          setProjectForm({
                            ...projectForm,
                            status: e.target.value as ProjectFormState['status']
                          })
                        }
                        className="w-1/2 px-2.5 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      >
                        <option value="In Progress">In Progress</option>
                        <option value="Planning">Planning</option>
                        <option value="Completed">Completed</option>
                        <option value="On Hold">On Hold</option>
                      </select>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={projectForm.progress}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, progress: Number(e.target.value) })
                        }
                        className="w-1/2 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ទទឹង × បណ្តោយ</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={projectForm.width}
                        onChange={(e) => setProjectForm({ ...projectForm, width: e.target.value })}
                        className="w-1/2 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={projectForm.length}
                        onChange={(e) => setProjectForm({ ...projectForm, length: e.target.value })}
                        className="w-1/2 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">ផ្ទៃក្រឡា / ជាន់ / ទីតាំង</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={projectForm.area}
                        onChange={(e) => setProjectForm({ ...projectForm, area: e.target.value })}
                        className="w-1/3 px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <input
                        type="number"
                        value={projectForm.floors}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, floors: Number(e.target.value) })
                        }
                        className="w-1/4 px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <input
                        type="text"
                        value={projectForm.location}
                        onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                        className="w-5/12 px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">កាលបរិច្ឆេទបញ្ចប់ & បន្ទប់</label>
                    <div className="flex gap-2">
                      <input
                        type="date"
                        value={projectForm.endDate}
                        onChange={(e) => setProjectForm({ ...projectForm, endDate: e.target.value })}
                        className="w-1/2 px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white font-mono"
                      />
                      <input
                        type="number"
                        min={1}
                        value={projectForm.bedrooms}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, bedrooms: Number(e.target.value) })
                        }
                        title="Bedrooms"
                        className="w-1/4 px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <input
                        type="number"
                        min={1}
                        value={projectForm.bathrooms}
                        onChange={(e) =>
                          setProjectForm({ ...projectForm, bathrooms: Number(e.target.value) })
                        }
                        title="Bathrooms"
                        className="w-1/4 px-2 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>
                  </div>

                  <div className="col-span-3 space-y-1.5">
                    <label className="flex items-center gap-1.5 text-xs text-slate-300">
                      <Upload className="w-3.5 h-3.5 text-blue-400" />
                      <span>Upload រូបភាពម៉ូដែលផ្ទះ</span>
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleImageFileUpload(
                            file,
                            (dataUrl) => setProjectForm({ ...projectForm, image: dataUrl }),
                            showError
                          );
                        }
                      }}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-slate-300 file:mr-2.5 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-blue-600 file:text-white cursor-pointer"
                    />
                  </div>

                  <div className="col-span-3 space-y-4 pt-4 border-t border-slate-800">
                    <h3 className="text-sm font-bold text-blue-400">
                      ព័ត៌មានលម្អិតរបស់ផ្ទះនេះ (បង្ហាញក្នុងផ្ទាំងលម្អិតរបស់ភ្ញៀវ)
                    </h3>

                    <div className="space-y-1.5">
                      <label className="block text-xs text-slate-400">ការពិពណ៌នា</label>
                      <textarea
                        rows={3}
                        value={projectForm.description}
                        onChange={(e) => patchForm({ description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs text-slate-400">
                        លក្ខណៈបច្ចេកទេសដែលរួមបញ្ចូល (មួយបន្ទាត់មួយមុខ)
                      </label>
                      <textarea
                        rows={3}
                        value={projectForm.specs.join('\n')}
                        onChange={(e) => patchForm({ specs: e.target.value.split('\n') })}
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">
                          រូបខាងក្នុង + 360° ({projectForm.interiorGallery.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addRow('interiorGallery', { room: '', url: '' })}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> បន្ថែមរូប
                        </button>
                      </div>
                      {projectForm.interiorGallery.map((row, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-[#0B1120] border border-slate-800 flex gap-3">
                          {row.url ? (
                            <img src={row.url} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                          ) : (
                            <div className="w-16 h-16 rounded-lg bg-slate-800 shrink-0" />
                          )}
                          <div className="flex-1 min-w-0 space-y-2">
                            <input
                              type="text"
                              value={row.room}
                              placeholder="ឈ្មោះបន្ទប់ ឧ. Living Room"
                              onChange={(e) => patchRow('interiorGallery', i, { room: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                            <div className="flex items-center gap-2">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) handleImageFileUpload(f, (d) => patchRow('interiorGallery', i, { url: d }), showError, 700);
                                }}
                                className="flex-1 min-w-0 text-[11px] text-slate-300 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-blue-600 file:text-white cursor-pointer"
                              />
                              <button
                                type="button"
                                onClick={() => delRow('interiorGallery', i)}
                                className="text-rose-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3 h-3" /> លុប
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">
                          រូបខាងក្រៅ ({projectForm.exteriorViews.length})
                        </span>
                        <button
                          type="button"
                          onClick={() => addRow('exteriorViews', { angle: '', url: '' })}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> បន្ថែមរូប
                        </button>
                      </div>
                      {projectForm.exteriorViews.map((row, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-[#0B1120] border border-slate-800 flex gap-3">
                          {row.url ? (
                            <img src={row.url} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" />
                          ) : (
                            <div className="w-16 h-16 rounded-lg bg-slate-800 shrink-0" />
                          )}
                          <div className="flex-1 min-w-0 space-y-2">
                            <input
                              type="text"
                              value={row.angle}
                              placeholder="ឈ្មោះមុំ ឧ. Front Facade"
                              onChange={(e) => patchRow('exteriorViews', i, { angle: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                            <div className="flex items-center gap-2">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) handleImageFileUpload(f, (d) => patchRow('exteriorViews', i, { url: d }), showError, 700);
                                }}
                                className="flex-1 min-w-0 text-[11px] text-slate-300 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-[11px] file:font-semibold file:bg-blue-600 file:text-white cursor-pointer"
                              />
                              <button
                                type="button"
                                onClick={() => delRow('exteriorViews', i)}
                                className="text-rose-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                <Trash2 className="w-3 h-3" /> លុប
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">
                          បន្ទប់ និងទំហំ — Floor Plan ({projectForm.roomSpecs.length})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            addRow('roomSpecs', {
                              id: '',
                              name: '',
                              khName: '',
                              dimensions: '',
                              area: '',
                              floor: '',
                              details: ''
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" /> បន្ថែមបន្ទប់
                        </button>
                      </div>
                      {projectForm.roomSpecs.map((rm, i) => (
                        <div key={i} className="p-2.5 rounded-lg bg-[#0B1120] border border-slate-800 space-y-2">
                          <div className="grid sm:grid-cols-2 gap-2">
                            <input
                              type="text"
                              value={rm.khName}
                              placeholder="ឈ្មោះបន្ទប់ (ខ្មែរ)"
                              onChange={(e) => patchRow('roomSpecs', i, { khName: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                            <input
                              type="text"
                              value={rm.name}
                              placeholder="Room name (English)"
                              onChange={(e) => patchRow('roomSpecs', i, { name: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                            <input
                              type="text"
                              value={rm.dimensions}
                              placeholder="ទំហំ ឧ. 7.5m × 5.8m"
                              onChange={(e) => patchRow('roomSpecs', i, { dimensions: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                            <input
                              type="text"
                              value={rm.area}
                              placeholder="ផ្ទៃក្រឡា ឧ. 43.5 m²"
                              onChange={(e) => patchRow('roomSpecs', i, { area: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                            <input
                              type="text"
                              value={rm.floor}
                              placeholder="ជាន់ ឧ. Ground Floor (E0)"
                              onChange={(e) => patchRow('roomSpecs', i, { floor: e.target.value })}
                              className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={rm.details}
                            placeholder="ការពិពណ៌នាបន្ទប់"
                            onChange={(e) => patchRow('roomSpecs', i, { details: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-slate-700 text-xs text-white"
                          />
                          <button
                            type="button"
                            onClick={() => delRow('roomSpecs', i)}
                            className="text-rose-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> លុបបន្ទប់នេះ
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-3 flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>{editingId ? 'រក្សាទុកការកែប្រែ' : 'បន្ថែមគម្រោងថ្មី'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowProjectForm(false);
                        setEditingId(null);
                        setProjectForm(EMPTY_PROJECT_FORM);
                      }}
                      className="px-4 py-2.5 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 cursor-pointer"
                    >
                      បោះបង់
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-3 gap-4">
                {projects.map((p, idx) => {
                  const progress = Number(p.progress ?? (85 - idx * 18));
                  const houseLedger =
                    projectLedgers.find((l) => l.id === p.id) || buildDefaultLedgerForProject(p, idx);
                  const contractPrice = Number(houseLedger.contractPriceUsd || p.price || 0);
                  const paidTotal = houseLedger.payments.reduce((s, pay) => s + Number(pay.amountUsd || 0), 0);
                  const remainingBalance = Math.max(0, contractPrice - paidTotal);
                  const paidPct =
                    contractPrice > 0 ? Math.min(100, Math.round((paidTotal / contractPrice) * 1000) / 10) : 0;
                  const houseMaterials = materialInventory.filter((m) => m.projectId === p.id);
                  const materialCost = houseMaterials.reduce(
                    (s, m) => s + Number(m.totalCostUsd ?? Number(m.purchasedQty) * Number(m.unitPriceUsd)),
                    0
                  );
                  const lowStockCount = houseMaterials.filter(
                    (m) => Number(m.purchasedQty) - Number(m.usedQty) <= Number(m.minAlertQty)
                  ).length;
                  const otherCosts = houseLedger.expenses.reduce((s, ex) => s + Number(ex.amountUsd || 0), 0);
                  const netProfit = contractPrice - (materialCost + otherCosts);

                  return (
                    <div
                      key={p.id}
                      className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative">
                          <img
                            src={p.image}
                            alt={p.title}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = '/service-1.jpg';
                            }}
                            className="w-full h-40 object-cover"
                          />
                          {lowStockCount > 0 && (
                            <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-amber-950/90 border border-amber-400/80 text-amber-300 text-[10px] font-bold inline-flex items-center gap-1 shadow-lg">
                              <AlertTriangle className="w-3 h-3 text-amber-400" />
                              <span>សម្ភារៈជិតអស់ ({lowStockCount})</span>
                            </span>
                          )}
                        </div>
                        <div className="p-4 space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <div className="text-[11px] font-medium text-blue-400">{p.tag}</div>
                              <h3 className="font-bold text-white text-sm mt-0.5">{p.title}</h3>
                              <p className="text-xs text-slate-400">{p.khTitle}</p>
                            </div>
                            <span className="font-mono font-bold text-emerald-400 text-sm tabular-nums">
                              ${contractPrice.toLocaleString()}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {p.width} × {p.length} ({p.area}) · {p.floors} ជាន់ · {p.location}
                          </div>

                          {/* Construction Progress */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-400">{p.status || 'In Progress'}</span>
                              <span className="font-mono font-bold text-white tabular-nums">{progress}%</span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className="h-full bg-blue-500 rounded-full"
                                style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                              />
                            </div>
                          </div>

                          {/* Per-House Payment, Materials & Profit Overview */}
                          <div className="rounded-lg bg-[#050A17]/90 border border-[#D4A738]/35 p-3 space-y-2">
                            <div className="flex items-center justify-between text-[10px] font-bold">
                              <span className="text-[#F6CC54]">ស្ថានភាពហិរញ្ញវត្ថុ &amp; សម្ភារៈផ្ទះនេះ</span>
                              <span className="font-mono text-emerald-400">{paidPct}% Paid</span>
                            </div>

                            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-emerald-500 to-[#F9D66B] rounded-full"
                                style={{ width: `${paidPct}%` }}
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] pt-0.5">
                              <div className="flex justify-between">
                                <span className="text-slate-400">បង់សរុប:</span>
                                <span className="font-mono font-bold text-emerald-400">
                                  ${paidTotal.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">នៅសល់:</span>
                                <span className="font-mono font-bold text-amber-400">
                                  ${remainingBalance.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">សម្ភារៈ:</span>
                                <span className="font-mono font-bold text-sky-400">
                                  ${materialCost.toLocaleString()}
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-slate-400">ចំណេញ:</span>
                                <span
                                  className={`font-mono font-bold ${
                                    netProfit >= 0 ? 'text-emerald-300' : 'text-rose-400'
                                  }`}
                                >
                                  ${netProfit.toLocaleString()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="px-4 pb-4 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          {authUser.role !== 'staff' && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedHouseSubTab('payments');
                                setSelectedHouseLedgerId(p.id);
                              }}
                              className="py-2 px-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] text-[11px] font-extrabold flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Wallet className="w-3.5 h-3.5" />
                              <span>បង់ប្រាក់ &amp; ចំណេញ</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedHouseSubTab('materials');
                              setSelectedHouseLedgerId(p.id);
                            }}
                            className={`py-2 px-2 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/40 text-sky-300 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer ${
                              authUser.role === 'staff' ? 'col-span-2' : ''
                            }`}
                          >
                            <Package className="w-3.5 h-3.5" />
                            <span>សម្ភារៈ ({houseMaterials.length})</span>
                          </button>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => handleEditClick(p)}
                            className="flex-1 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> កែប្រែ
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(p.id)}
                            className="px-3 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center justify-center cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              4B. PROJECT PAYMENTS, MATERIALS INVENTORY & PROFIT
             ================================================================ */}
          {activeTab === 'project-finance' && (
            <ProjectFinanceView
              ledgers={projectLedgers}
              materials={materialInventory}
              projects={projects}
              companyName={siteInfo.companyName}
              companyPhone={siteInfo.phone}
              companyAddress={siteInfo.address}
              currentUserName={authUser.name}
              currentRole={authUser.role}
              initialProjectId={selectedHouseLedgerId}
              onSaveLedgers={(next) => {
                if (writeStorage(STORAGE_KEYS.projectLedgers, next, showError)) {
                  setProjectLedgers(next);
                }
              }}
              onSaveMaterials={(next) => {
                if (writeStorage(STORAGE_KEYS.materialInventory, next, showError)) {
                  setMaterialInventory(next);
                }
              }}
              showToast={showToast}
              showError={showError}
            />
          )}

          {/* ================================================================
              5. MANAGERS & STAFF MANAGEMENT
             ================================================================ */}
          {activeTab === 'employees' && (
            <EmployeesView
              employees={employees}
              projects={projects}
              users={users}
              currentRole={authUser.role}
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.employees, next, showError)) setEmployees(next);
              }}
              onCreateUser={handleCreateUser}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
              showToast={showToast}
              showError={showError}
            />
          )}

          {/* ================================================================
              6. FINANCE MANAGEMENT
             ================================================================ */}
          {activeTab === 'finance' && authUser.role !== 'staff' && (
            <FinanceView
              finance={finance}
              projects={projects}
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.finance, next, showError)) setFinance(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              7. DOCUMENTS MANAGEMENT
             ================================================================ */}
          {activeTab === 'documents' && (
            <DocumentsView
              documents={documents}
              projects={projects}
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.documents, next, showError)) setDocuments(next);
              }}
              showToast={showToast}
              showError={showError}
            />
          )}

          {/* ================================================================
              8. NOTIFICATIONS CENTER
             ================================================================ */}
          {activeTab === 'notifications' && (
            <NotificationsView
              notifications={notifications}
              lowStockAlerts={materialInventory
                .filter((m) => Number(m.purchasedQty) - Number(m.usedQty) <= Number(m.minAlertQty))
                .map((m) => ({
                  id: m.id,
                  name: m.name,
                  remaining: Math.max(0, Number(m.purchasedQty) - Number(m.usedQty)),
                  unit: m.unit,
                  minAlertQty: Number(m.minAlertQty),
                  projectCode:
                    projectLedgers.find((l) => l.id === m.projectId)?.projectCode || `Project #${m.projectId}`
                }))}
              onOpenMaterials={() => setActiveTab('project-finance')}
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.notifications, next, showError)) setNotifications(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              9. SYSTEM SETTINGS (កំណត់ប្រព័ន្ធ)
             ================================================================ */}
          {activeTab === 'settings' && authUser.role === 'admin' && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">កំណត់ប្រព័ន្ធ និងព័ត៌មានក្រុមហ៊ុន (Settings)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  គ្រប់គ្រងព័ត៌មានទំនាក់ទំនង អត្រាតម្លៃគណនា សុវត្ថិភាពគណនី និងការស្ដារទិន្នន័យ
                </p>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-5 space-y-3">
                <h3 className="text-sm font-bold text-white mb-2">ព័ត៌មានទំនាក់ទំនងក្រុមហ៊ុន</h3>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(siteInfo).map(([key, val]) => (
                    <div key={key}>
                      <label className="block text-[11px] uppercase text-slate-400 mb-1">{key}</label>
                      <input
                        type="text"
                        value={val}
                        onChange={(e) => setSiteInfo({ ...siteInfo, [key]: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (writeStorage(STORAGE_KEYS.site, siteInfo, showError)) {
                      showToast('បានរក្សាទុកព័ត៌មានក្រុមហ៊ុនទៅទំព័រមុខ!');
                    }
                  }}
                  className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> រក្សាទុកព័ត៌មានក្រុមហ៊ុន
                </button>
              </div>

              <div className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <KeyRound className="w-4 h-4 text-blue-400" />
                  <span>ប្តូរលេខសម្ងាត់ Admin</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="password"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="វាយលេខសម្ងាត់ថ្មី (យ៉ាងតិច ៨ តួ)..."
                    className="flex-1 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newAdminPassword.trim()) return;
                      api('/password', 'PUT', { password: newAdminPassword.trim() })
                        .then(() => {
                          setNewAdminPassword('');
                          showToast('បានប្តូរលេខសម្ងាត់ Admin រួចរាល់!');
                        })
                        .catch((e) => showError(e.message));
                    }}
                    className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white cursor-pointer"
                  >
                    រក្សាទុកលេខសម្ងាត់ថ្មី
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-[#111827] border border-rose-500/30 p-5 space-y-2.5">
                <div className="text-sm font-bold text-rose-400">
                  ស្ដារទិន្នន័យដើមឡើងវិញ (Reset Data)
                </div>
                <p className="text-xs text-slate-400">
                  ប្រើប៊ូតុងនេះប្រសិនបើអ្នកចង់លុបការកែប្រែទាំងអស់ ហើយត្រឡប់ទៅប្រើទិន្នន័យដើមរបស់ប្រព័ន្ធវិញ។
                </p>
                <button
                  type="button"
                  onClick={handleResetAllDefaults}
                  className="px-4 py-2 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>ស្ដារទិន្នន័យដើមទាំងអស់</span>
                </button>
              </div>
            </div>
          )}

          {/* ================================================================
              10. WEBSITE CMS (Hero, Services, Materials, Blog, About, Rates)
             ================================================================ */}
          {activeTab === 'cms' && authUser.role === 'admin' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">គ្រប់គ្រងមាតិកាវេបសាយ (Website CMS)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  កែសម្រួលផ្ទាំង Hero Banner សេវាកម្ម សម្ភារៈសំណង់ អត្ថបទ Blog ទំព័រអំពីយើង និងតម្លៃគណនា $/m²
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#091228] border border-[#D4A738]/55 rounded-lg w-fit">
                {(
                  [
                    { id: 'hero', label: 'Hero Banner', icon: ImageIcon },
                    { id: 'services', label: 'Services', icon: Compass },
                    { id: 'materials', label: 'Materials', icon: Layers },
                    { id: 'blog', label: 'Blog', icon: BookOpen },
                    { id: 'about', label: 'About Us', icon: Info },
                    { id: 'pricing', label: 'Pricing $/m²', icon: DollarSign }
                  ] as const
                ).map((sub) => {
                  const Icon = sub.icon;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setCmsSubTab(sub.id)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                        cmsSubTab === sub.id
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{sub.label}</span>
                    </button>
                  );
                })}
              </div>

              {cmsSubTab === 'hero' && (
                <div className="max-w-3xl space-y-4">
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleAddHeroSlide}
                      className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> បន្ថែម Slide ថ្មី
                    </button>
                  </div>
                  {heroSlides.map((slide, idx) => (
                    <div
                      key={slide.id}
                      className="p-5 rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-400">Slide #{idx + 1}</span>
                        {heroSlides.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setHeroSlides(heroSlides.filter((_, i) => i !== idx))}
                            className="text-xs text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> លុប Slide
                          </button>
                        )}
                      </div>

                      {slide.image && (
                        <div className="relative h-36 w-full rounded-lg overflow-hidden border border-slate-700/80 bg-[#040814]">
                          <img
                            src={slide.image}
                            alt={slide.titleMain || `Slide ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={slide.eyebrow || ''}
                          placeholder="Eyebrow (EN)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], eyebrow: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={slide.khEyebrow || ''}
                          placeholder="Eyebrow (KH)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], khEyebrow: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={slide.titleMain || ''}
                          placeholder="Title (EN)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], titleMain: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={slide.titleHighlight || ''}
                          placeholder="Highlight (EN)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], titleHighlight: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={slide.khTitleMain || ''}
                          placeholder="Title (KH)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], khTitleMain: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={slide.khTitleHighlight || ''}
                          placeholder="Highlight (KH)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], khTitleHighlight: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                      </div>
                      <input
                        type="text"
                        value={slide.khmerSub || ''}
                        placeholder="Subtitle (KH)"
                        onChange={(e) => {
                          const next = [...heroSlides];
                          next[idx] = { ...next[idx], khmerSub: e.target.value };
                          setHeroSlides(next);
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={slide.tagline || ''}
                          placeholder="Tagline (EN)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], tagline: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={slide.khTagline || ''}
                          placeholder="Tagline (KH)"
                          onChange={(e) => {
                            const next = [...heroSlides];
                            next[idx] = { ...next[idx], khTagline: e.target.value };
                            setHeroSlides(next);
                          }}
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                      </div>
                      <input
                        type="text"
                        value={slide.image || ''}
                        placeholder="Image URL (e.g. /service-1.jpg or https://...)"
                        onChange={(e) => {
                          const next = [...heroSlides];
                          next[idx] = { ...next[idx], image: e.target.value };
                          setHeroSlides(next);
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            handleImageFileUpload(
                              file,
                              (dataUrl) => {
                                const next = [...heroSlides];
                                next[idx] = { ...next[idx], image: dataUrl };
                                setHeroSlides(next);
                              },
                              showError,
                              1280
                            );
                          }
                          e.currentTarget.value = '';
                        }}
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-slate-300 file:mr-3 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-blue-600 file:text-white cursor-pointer"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      if (writeStorage(STORAGE_KEYS.hero, heroSlides, showError)) {
                        showToast('បានរក្សាទុកផ្ទាំង Hero Banner ទៅទំព័រមុខ!');
                      }
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុក Hero Banner
                  </button>
                </div>
              )}

              {cmsSubTab === 'services' && (
                <div className="max-w-3xl space-y-4">
                  <form
                    onSubmit={handleAddService}
                    className="p-5 rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] grid grid-cols-2 gap-3"
                  >
                    <input
                      type="text"
                      required
                      value={serviceForm.en}
                      onChange={(e) => setServiceForm({ ...serviceForm, en: e.target.value })}
                      placeholder="Service Name (English)"
                      className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      required
                      value={serviceForm.km}
                      onChange={(e) => setServiceForm({ ...serviceForm, km: e.target.value })}
                      placeholder="ឈ្មោះសេវាកម្ម (ខ្មែរ)"
                      className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <div className="col-span-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> បន្ថែមសេវាកម្មថ្មី
                      </button>
                    </div>
                  </form>

                  <div className="space-y-2">
                    {services.map((srv, idx) => (
                      <div
                        key={srv.id}
                        className="p-3 rounded-xl bg-[#091228] border border-[#D4A738]/55 grid grid-cols-12 gap-2.5 items-center"
                      >
                        <input
                          type="text"
                          value={srv.en}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...next[idx], en: e.target.value };
                            setServices(next);
                          }}
                          className="col-span-5 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={srv.km}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...next[idx], km: e.target.value };
                            setServices(next);
                          }}
                          className="col-span-5 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-blue-300"
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteService(srv.id)}
                          className="col-span-2 py-2 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> លុប
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveServicesList}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុកបញ្ជីសេវាកម្ម
                  </button>
                </div>
              )}

              {cmsSubTab === 'materials' && (
                <div className="max-w-3xl space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <select
                      value={matTarget}
                      onChange={(e) => setMatTarget(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-lg bg-[#091228] border border-[#D4A738]/55 text-xs text-white"
                    >
                      <option value="default">ទាំងអស់ (ផ្ទះដែលមិនទាន់កំណត់ផ្ទាល់ខ្លួន)</option>
                      {projects.map((pr) => (
                        <option key={pr.id} value={String(pr.id)}>
                          {pr.title}
                          {materialsMap[String(pr.id)] ? ' ✓ កំណត់ផ្ទាល់ខ្លួន' : ''}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleAddMaterial}
                      className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-blue-300 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> បន្ថែមប្រភេទ
                    </button>
                  </div>

                  {materials.map((mat, idx) => (
                    <div
                      key={mat.id}
                      className="p-5 rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-400">
                          {idx + 1}. {mat.khCategory}
                        </span>
                        {materials.length > 1 && (
                          <button
                            type="button"
                            onClick={() => setMaterials(materials.filter((_, i) => i !== idx))}
                            className="text-xs text-rose-400 hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> លុប
                          </button>
                        )}
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={mat.khCategory}
                          onChange={(e) => patchMaterial(idx, { khCategory: e.target.value })}
                          placeholder="ប្រភេទ (ខ្មែរ)"
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={mat.category}
                          onChange={(e) => patchMaterial(idx, { category: e.target.value })}
                          placeholder="Category (EN)"
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={mat.khItem}
                          onChange={(e) => patchMaterial(idx, { khItem: e.target.value })}
                          placeholder="ឈ្មោះសម្ភារៈ (ខ្មែរ)"
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={mat.item}
                          onChange={(e) => patchMaterial(idx, { item: e.target.value })}
                          placeholder="Item (EN)"
                          className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                      </div>
                      <input
                        type="text"
                        value={mat.warranty}
                        onChange={(e) => patchMaterial(idx, { warranty: e.target.value })}
                        placeholder="លក្ខខណ្ឌធានា"
                        className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                      />
                      <div className="pt-2 border-t border-slate-800 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-white">
                            របស់ក្នុងប្រភេទនេះ ({mat.subItems.length} មុខ)
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              patchMaterial(idx, {
                                subItems: [
                                  ...mat.subItems,
                                  { name: 'ឈ្មោះសម្ភារៈថ្មី', spec: 'ព័ត៌មានលម្អិត', img: '' }
                                ]
                              })
                            }
                            className="px-2.5 py-1 rounded bg-slate-800 text-blue-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" /> បន្ថែមមុខ
                          </button>
                        </div>
                        {mat.subItems.map((sub, sIdx) => (
                          <div key={sIdx} className="p-2.5 rounded-lg bg-[#0B1120] border border-slate-800 flex gap-3">
                            <div className="flex-1 space-y-2">
                              <input
                                type="text"
                                value={sub.name}
                                onChange={(e) => patchSub(idx, sIdx, { name: e.target.value })}
                                className="w-full px-2.5 py-1.5 rounded bg-[#111827] border border-slate-700 text-xs text-white"
                              />
                              <input
                                type="text"
                                value={sub.spec}
                                onChange={(e) => patchSub(idx, sIdx, { spec: e.target.value })}
                                className="w-full px-2.5 py-1.5 rounded bg-[#111827] border border-slate-700 text-xs text-slate-300"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                patchMaterial(idx, {
                                  subItems: mat.subItems.filter((_, k) => k !== sIdx)
                                })
                              }
                              className="text-rose-400 text-xs cursor-pointer self-start"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      if (writeStorage(STORAGE_KEYS.materials, materialsMap, showError)) {
                        showToast('បានរក្សាទុកសម្ភារៈ និងការធានា!');
                      }
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុកសម្ភារៈ
                  </button>
                </div>
              )}

              {cmsSubTab === 'blog' && (
                <div className="space-y-5">
                  <form
                    onSubmit={handleSaveBlog}
                    className="p-5 rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] grid grid-cols-2 gap-4"
                  >
                    <input
                      type="text"
                      value={blogForm.category}
                      onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                      placeholder="Category"
                      className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={blogForm.date}
                      onChange={(e) => setBlogForm({ ...blogForm, date: e.target.value })}
                      placeholder="Date"
                      className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      required
                      value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      placeholder="Title (EN)"
                      className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <input
                      type="text"
                      required
                      value={blogForm.khTitle}
                      onChange={(e) => setBlogForm({ ...blogForm, khTitle: e.target.value })}
                      placeholder="ចំណងជើង (ខ្មែរ)"
                      className="px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <textarea
                      rows={2}
                      required
                      value={blogForm.excerpt}
                      onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                      placeholder="Excerpt"
                      className="col-span-2 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <div className="col-span-2 flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{editingBlogId ? 'រក្សាទុកការកែប្រែ Blog' : 'បន្ថែមអត្ថបទ Blog'}</span>
                      </button>
                      {editingBlogId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBlogId(null);
                            setBlogForm(EMPTY_BLOG_FORM);
                          }}
                          className="px-4 py-2 rounded-lg bg-slate-800 text-xs font-semibold text-slate-300 cursor-pointer"
                        >
                          បោះបង់
                        </button>
                      )}
                    </div>
                  </form>
                  <div className="grid grid-cols-2 gap-4">
                    {blogPosts.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] overflow-hidden flex flex-col justify-between"
                      >
                        <div>
                          <img
                            src={b.image}
                            alt={b.title}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = '/service-3.jpg';
                            }}
                            className="w-full h-36 object-cover"
                          />
                          <div className="p-4">
                            <div className="text-[11px] text-blue-400 font-semibold">
                              {b.category} · {b.date}
                            </div>
                            <h3 className="text-sm font-bold text-white mt-1">{b.khTitle}</h3>
                            <p className="text-xs text-slate-400 mt-1">{b.excerpt}</p>
                          </div>
                        </div>
                        <div className="px-4 pb-4 flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingBlogId(b.id);
                              setBlogForm({
                                category: b.category,
                                date: b.date,
                                title: b.title,
                                khTitle: b.khTitle,
                                excerpt: b.excerpt,
                                image: b.image
                              });
                            }}
                            className="flex-1 py-2 rounded-lg bg-slate-800 text-xs font-semibold text-white flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> កែប្រែ
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteBlog(b.id)}
                            className="px-3 py-2 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cmsSubTab === 'about' && (
                <div className="max-w-3xl p-5 rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-3">
                  <input
                    type="text"
                    value={aboutData.heroHeadline}
                    onChange={(e) => setAboutData({ ...aboutData, heroHeadline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={aboutData.heroKhHeadline}
                    onChange={(e) => setAboutData({ ...aboutData, heroKhHeadline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                  <textarea
                    rows={3}
                    value={aboutData.overviewKm}
                    onChange={(e) => setAboutData({ ...aboutData, overviewKm: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <textarea
                      rows={3}
                      value={aboutData.missionKm}
                      onChange={(e) => setAboutData({ ...aboutData, missionKm: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <textarea
                      rows={3}
                      value={aboutData.visionKm}
                      onChange={(e) => setAboutData({ ...aboutData, visionKm: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (writeStorage(STORAGE_KEYS.about, aboutData, showError)) {
                        showToast('បានរក្សាទុកទិន្នន័យទំព័រអំពីយើង!');
                      }
                    }}
                    className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុកទំព័រអំពីយើង
                  </button>
                </div>
              )}

              {cmsSubTab === 'pricing' && (
                <div className="max-w-xl p-5 rounded-xl bg-gradient-to-br from-[#0B152E] via-[#070E20] to-[#040814] border border-[#D4A738]/65 shadow-[0_8px_24px_rgba(0,0,0,0.45)] space-y-4">
                  {Object.entries(rates).map(([key, val]) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-slate-300">{key} Rate ($):</span>
                      <input
                        type="number"
                        value={val}
                        onChange={(e) => setRates({ ...rates, [key]: Number(e.target.value) })}
                        className="w-36 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white text-right font-mono font-bold"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      if (writeStorage(STORAGE_KEYS.rates, rates, showError)) {
                        showToast('បានរក្សាទុកតម្លៃគណនាទៅទំព័រមុខ!');
                      }
                    }}
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#E69D14] via-[#F9D769] to-[#DF9510] hover:brightness-105 text-[#091022] font-bold shadow-[0_4px_14px_rgba(245,184,46,0.28)] font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុកតម្លៃ (Save Rates)
                  </button>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
        </div>
      </div>
    </div>
  );
}