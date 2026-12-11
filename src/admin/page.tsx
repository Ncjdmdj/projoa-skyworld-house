import React, { useState, useEffect } from 'react';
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
  UserCheck
} from 'lucide-react';
import { api, login, push } from '../api';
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
  type ProjectItem,
  type QuoteItem,
  type CustomerRecord,
  type EmployeeRecord,
  type FinanceRecord,
  type DocumentRecord,
  type NotificationItem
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
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T, onErrorMsg?: (msg: string) => void): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    push(key, value);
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
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('skyworld_admin_auth') === '1';
    }
    return false;
  });
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [cmsSubTab, setCmsSubTab] = useState<'hero' | 'services' | 'materials' | 'blog' | 'about' | 'pricing'>('hero');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [timeframe, setTimeframe] = useState<'all' | 'month' | 'quarter' | 'year'>('all');
  const [saveToast, setSaveToast] = useState('');
  const [errorToast, setErrorToast] = useState('');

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

  // Quotes filter
  const [quoteSearch, setQuoteSearch] = useState('');
  const [quoteStatusFilter, setQuoteStatusFilter] = useState('All');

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
    try {
      await login(password);
      sessionStorage.setItem('skyworld_admin_auth', '1');
      location.reload();
    } catch {
      setLoginError('លេខសម្ងាត់មិនត្រឹមត្រូវទេ!');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('skyworld_admin_auth');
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
    const newCustomer: CustomerRecord = {
      id: Date.now(),
      name: q.client_name,
      phone: q.phone,
      email: '',
      location: q.location || 'Phnom Penh',
      projectName: q.project_type || 'Modern Villa',
      totalBudget: Number(q.budget_usd) || 0,
      status: q.status === 'Approved' ? 'Active' : 'Lead',
      joinedDate: q.date || new Date().toISOString().slice(0, 10),
      notes: 'បម្លែងចេញពីសំណើគម្រោង (Project Request)'
    };
    const nextCustomers = [newCustomer, ...customers];
    if (writeStorage(STORAGE_KEYS.customers, nextCustomers, showError)) {
      setCustomers(nextCustomers);
      handleStatusChange(q.id, 'Approved');
      showToast(`បានបញ្ចូល ${q.client_name} ទៅក្នុង Customers!`);
    }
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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-[#111827] border border-slate-800 p-8 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-blue-600/15 border border-blue-500/35 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7 text-blue-400" />
          </div>
          <h1 className="text-2xl font-extrabold text-center text-white tracking-tight">
            SKYWORLD PRO ADMIN
          </h1>
          <p className="text-xs text-slate-400 text-center mt-1">
            ប្រព័ន្ធគ្រប់គ្រងគម្រោងសាងសង់ SKYWORLD CAMBODIA
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                លេខសម្ងាត់អ្នកគ្រប់គ្រង (Admin Password)
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="វាយបញ្ចូលលេខសម្ងាត់..."
                className="w-full px-4 py-3 rounded-xl bg-[#0B1120] border border-slate-700 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="text-xs text-rose-400 bg-rose-950/50 border border-rose-500/30 px-3 py-2 rounded-lg">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors cursor-pointer"
            >
              ចូលគ្រប់គ្រងប្រព័ន្ធ (Login)
            </button>

            <div className="text-center pt-1">
              <a
                href="/"
                onClick={handleGoHome}
                className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-blue-400 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>ត្រឡប់ទៅទំព័រមុខវេបសាយ</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Computed KPI Metrics
  const pendingQuotesCount = quotes.filter((q) => q.status === 'Pending').length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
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

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', khSub: 'ស្ថិតិ និងរបាយការណ៍', icon: LayoutDashboard },
    { id: 'customers', label: 'Customers', khSub: 'គ្រប់គ្រងអតិថិជន', icon: Users },
    {
      id: 'quotes',
      label: 'Project Requests',
      khSub: 'ទទួល និងពិនិត្យសំណើ',
      icon: FileText,
      badge: pendingQuotesCount
    },
    { id: 'projects', label: 'Projects', khSub: 'គ្រប់គ្រងគម្រោងសាងសង់', icon: Building2 },
    { id: 'employees', label: 'Employees', khSub: 'គ្រប់គ្រងបុគ្គលិក', icon: Briefcase },
    { id: 'finance', label: 'Finance', khSub: 'ចំណូល ចំណាយ និងទូទាត់', icon: Wallet },
    { id: 'documents', label: 'Documents', khSub: 'ប្លង់ កិច្ចសន្យា និង PDF', icon: FolderOpen },
    {
      id: 'notifications',
      label: 'Notifications',
      khSub: 'ការជូនដំណឹង',
      icon: Bell,
      badge: unreadNotificationsCount
    },
    { id: 'settings', label: 'Settings', khSub: 'កំណត់ប្រព័ន្ធ', icon: Settings }
  ];

  const activeMeta =
    navItems.find((n) => n.id === activeTab) || {
      id: 'cms',
      label: 'Website CMS',
      khSub: 'គ្រប់គ្រងមាតិកាវេបសាយ'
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

  const storagePercent = Math.min(100, Math.max(4, Math.round((storageKb / 5120) * 100)));

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 flex">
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

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ====================================================================
          LEFT SIDEBAR NAVIGATION
         ==================================================================== */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#0D1424] border-r border-slate-800/90 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/40 text-amber-400 flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-extrabold tracking-tight text-white truncate">
                  SKYWORLD PRO
                </div>
                <div className="text-[10px] font-medium text-slate-400 tracking-wider uppercase truncate">
                  Construction Admin
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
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
                    setActiveTab(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded tabular-nums ${
                        isActive ? 'bg-white/20 text-white' : 'bg-blue-600/20 text-blue-300'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-800/80">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('cms');
                  setSidebarOpen(false);
                }}
                className={`w-full px-3 py-2.5 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer ${
                  activeTab === 'cms'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Globe className={`w-4 h-4 shrink-0 ${activeTab === 'cms' ? 'text-white' : 'text-amber-400'}`} />
                <span className="truncate">Website CMS</span>
              </button>
            </div>
          </nav>
        </div>

        {/* Sidebar Footer: Storage Meter + Quick Website / Logout */}
        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <div className="rounded-lg bg-[#111827] border border-slate-800 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-slate-200">
                <HardDrive className="w-3.5 h-3.5 text-blue-400" />
                <span>Storage</span>
              </span>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">{storagePercent}%</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400 tabular-nums">
              {storageKb.toLocaleString()} KB / 5,120 KB
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all"
                style={{ width: `${storagePercent}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <a
              href="/"
              onClick={handleGoHome}
              className="px-2.5 py-2 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/70 text-[11px] font-semibold text-slate-200 flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <ExternalLink className="w-3 h-3 text-amber-400" />
              <span>ទំព័រមុខ</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="px-2.5 py-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-[11px] font-semibold text-rose-300 flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>ចាកចេញ</span>
            </button>
          </div>
        </div>
      </aside>

      {/* ====================================================================
          MAIN WORKSPACE (TOP BAR + CONTENT VIEWPORT)
         ==================================================================== */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 bg-[#0B1120]/95 backdrop-blur border-b border-slate-800/90 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open Navigation"
              className="lg:hidden p-2 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold text-white truncate leading-tight">
                {activeMeta.label}
              </h1>
              <p className="text-[11px] text-slate-400 truncate">{activeMeta.khSub}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#111827] border border-slate-800 text-xs text-slate-200">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as typeof timeframe)}
                aria-label="Timeframe filter"
                className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none cursor-pointer"
              >
                <option value="all" className="bg-[#111827]">Dec 2026 · All Time</option>
                <option value="month" className="bg-[#111827]">This Month</option>
                <option value="quarter" className="bg-[#111827]">This Quarter</option>
                <option value="year" className="bg-[#111827]">Full Year 2026</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              aria-label="Notifications"
              className="relative p-2 rounded-lg bg-[#111827] border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-[10px] font-mono font-bold text-white flex items-center justify-center tabular-nums">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0">
                SW
              </div>
              <div className="hidden md:block text-left leading-tight">
                <div className="text-xs font-semibold text-white whitespace-nowrap">Skyworld Admin</div>
                <div className="text-[10px] text-slate-400 whitespace-nowrap">Administrator</div>
              </div>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-y-auto">
          {/* ================================================================
              1. DASHBOARD OVERVIEW
             ================================================================ */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* 4 KPI Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        គម្រោងសកម្ម (Active Projects)
                      </div>
                      <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-0.5">
                        {projects.length}
                      </div>
                      <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>+18% vs last month</span>
                      </div>
                    </div>
                  </div>
                  <Sparkline points={[4, 6, 5, 8, 7, 10, 12]} color="#3B82F6" />
                </div>

                <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-violet-600/20 border border-violet-500/30 text-violet-400 flex items-center justify-center shrink-0">
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        ថវិកាគម្រោងសរុប (Total Budget)
                      </div>
                      <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-0.5">
                        ${displayedTotalBudget.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>+15% vs last month</span>
                      </div>
                    </div>
                  </div>
                  <Sparkline points={[12, 15, 14, 19, 18, 22, 27]} color="#8B5CF6" />
                </div>

                <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        អត្រាសម្រេចការងារ (Completion)
                      </div>
                      <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-0.5">
                        {avgCompletion}%
                      </div>
                      <div className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 mt-1">
                        <TrendingUp className="w-3 h-3" />
                        <span>+12% on schedule</span>
                      </div>
                    </div>
                  </div>
                  <Sparkline points={[45, 50, 54, 59, 63, 68, avgCompletion]} color="#10B981" />
                </div>

                <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 flex items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        សំណើ & វិក្កយបត្ររង់ចាំ (Pending)
                      </div>
                      <div className="text-2xl font-extrabold text-white font-mono tabular-nums mt-0.5">
                        {pendingQuotesCount + pendingInvoicesCount}
                      </div>
                      <div className="text-[11px] text-amber-400 font-medium flex items-center gap-1 mt-1">
                        <TrendingDown className="w-3 h-3" />
                        <span>
                          {pendingQuotesCount} requests · {pendingInvoicesCount} invoices
                        </span>
                      </div>
                    </div>
                  </div>
                  <Sparkline points={[8, 7, 9, 6, 5, 4, pendingQuotesCount + pendingInvoicesCount]} color="#F59E0B" />
                </div>
              </div>

              {/* 3 Analytics Charts Row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <MonthlyCostBarChart totalBudget={displayedTotalBudget} timeframe={timeframe} />
                <BudgetDonutChart projects={projects} finance={finance} />
                <ProjectProgressLineChart projects={projects} />
              </div>

              {/* Recent Projects Table */}
              <div className="rounded-xl bg-[#111827] border border-slate-800/90 overflow-hidden">
                <div className="px-5 py-4 border-b border-slate-800/80 flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-white">គម្រោងសាងសង់ថ្មីៗ (Recent Projects)</h2>
                    <p className="text-[11px] text-slate-400">
                      តាមដានទីតាំង មេការទទួលបន្ទុក វឌ្ឍនភាព និងថវិកាគម្រោង
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className="px-3.5 py-1.5 rounded-lg bg-blue-600/15 hover:bg-blue-600/25 border border-blue-500/30 text-blue-400 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                  >
                    មើលគម្រោងទាំងអស់
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/60 text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="py-3 px-4 font-semibold">គម្រោង (Project)</th>
                        <th className="py-3 px-4 font-semibold">ទីតាំង (Location)</th>
                        <th className="py-3 px-4 font-semibold">ប្រភេទ (Type)</th>
                        <th className="py-3 px-4 font-semibold">ប្រធានគម្រោង</th>
                        <th className="py-3 px-4 font-semibold">ស្ថានភាព</th>
                        <th className="py-3 px-4 font-semibold">វឌ្ឍនភាព</th>
                        <th className="py-3 px-4 font-semibold text-right">ថវិកា (Budget)</th>
                        <th className="py-3 px-4 font-semibold">កាលបរិច្ឆេទបញ្ចប់</th>
                        <th className="py-3 px-4 font-semibold text-right">កែប្រែ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {projects.map((p, idx) => {
                        const progress = Number(p.progress ?? (85 - idx * 18));
                        const status = p.status || 'In Progress';
                        const manager = p.manager || employees[idx % employees.length]?.name || 'Sokha Chan';
                        const endDate = p.endDate || '2027-04-30';
                        return (
                          <tr key={p.id} className="hover:bg-slate-800/35 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <img
                                  src={p.image}
                                  alt={p.title}
                                  referrerPolicy="no-referrer"
                                  onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src = '/service-1.jpg';
                                  }}
                                  className="w-11 h-8 rounded object-cover border border-slate-700 shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="font-semibold text-white truncate">{p.title}</div>
                                  <div className="text-[11px] text-slate-400 truncate">{p.khTitle}</div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-slate-300">
                              <span className="inline-flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                                <span className="truncate max-w-[150px]">{p.location}</span>
                              </span>
                            </td>
                            <td className="py-3 px-4 text-sky-300 font-medium">{p.tag}</td>
                            <td className="py-3 px-4 text-slate-200">{manager}</td>
                            <td className="py-3 px-4">
                              <span
                                className={`text-xs font-medium ${
                                  status === 'Completed'
                                    ? 'text-emerald-400'
                                    : status === 'On Hold'
                                    ? 'text-amber-400'
                                    : 'text-blue-400'
                                }`}
                              >
                                {status}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2 min-w-[110px]">
                                <span className="font-mono font-bold text-white tabular-nums w-8">
                                  {progress}%
                                </span>
                                <div className="flex-1 h-1.5 rounded-full bg-slate-800 overflow-hidden">
                                  <div
                                    className="h-full bg-blue-500 rounded-full"
                                    style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-right font-mono font-bold text-white tabular-nums">
                              ${Number(p.price).toLocaleString()}
                            </td>
                            <td className="py-3 px-4 font-mono text-slate-300 tabular-nums">{endDate}</td>
                            <td className="py-3 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleEditClick(p)}
                                className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                                title="កែប្រែគម្រោង"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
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

          {/* ================================================================
              2. CUSTOMERS MANAGEMENT
             ================================================================ */}
          {activeTab === 'customers' && (
            <CustomersView
              customers={customers}
              projects={projects}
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
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#111827] border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#111827] border border-slate-800 rounded-lg">
                  {['All', 'Pending', 'Contacted', 'Approved'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setQuoteStatusFilter(st)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                        quoteStatusFilter === st ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#111827] border border-slate-800/90 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-900/70 text-slate-400 border-b border-slate-800">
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
                      {filteredQuotes.map((q) => (
                        <tr key={q.id} className="hover:bg-slate-800/35 transition-colors">
                          <td className="py-3 px-4 font-semibold text-white">{q.client_name}</td>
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
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================
              4. PROJECTS MANAGEMENT (គ្រប់គ្រងគម្រោងសាងសង់)
             ================================================================ */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-white">
                    គ្រប់គ្រងគម្រោងសាងសង់ & ម៉ូដែលផ្ទះ (Projects)
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    គ្រប់គ្រងវឌ្ឍនភាពការដ្ឋាន ម៉ូដែលផ្ទះ បន្ទប់ 360° និងព័ត៌មានបច្ចេកទេសបង្ហាញលើវេបសាយ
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
                  className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  {showProjectForm ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  <span>{showProjectForm ? 'បិទទម្រង់' : 'បន្ថែមគម្រោងថ្មី'}</span>
                </button>
              </div>

              {showProjectForm && (
                <form
                  onSubmit={handleSaveProject}
                  className="p-5 rounded-xl bg-[#111827] border border-blue-500/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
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
                      value={projectForm.manager}
                      onChange={(e) => setProjectForm({ ...projectForm, manager: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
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

                  <div className="sm:col-span-2 lg:col-span-3 space-y-1.5">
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

                  <div className="sm:col-span-2 lg:col-span-3 space-y-4 pt-4 border-t border-slate-800">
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

                  <div className="sm:col-span-2 lg:col-span-3 flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((p, idx) => {
                  const progress = Number(p.progress ?? (85 - idx * 18));
                  return (
                    <div
                      key={p.id}
                      className="rounded-xl bg-[#111827] border border-slate-800/90 overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <img
                          src={p.image}
                          alt={p.title}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = '/service-1.jpg';
                          }}
                          className="w-full h-40 object-cover"
                        />
                        <div className="p-4 space-y-2.5">
                          <div className="flex justify-between items-start gap-2">
                            <div>
                              <div className="text-[11px] font-medium text-blue-400">{p.tag}</div>
                              <h3 className="font-bold text-white text-sm mt-0.5">{p.title}</h3>
                              <p className="text-xs text-slate-400">{p.khTitle}</p>
                            </div>
                            <span className="font-mono font-bold text-emerald-400 text-sm tabular-nums">
                              ${Number(p.price).toLocaleString()}
                            </span>
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {p.width} × {p.length} ({p.area}) · {p.floors} ជាន់ · {p.location}
                          </div>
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
                        </div>
                      </div>
                      <div className="px-4 pb-4 flex gap-2">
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
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================
              5. EMPLOYEES MANAGEMENT
             ================================================================ */}
          {activeTab === 'employees' && (
            <EmployeesView
              employees={employees}
              projects={projects}
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.employees, next, showError)) setEmployees(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              6. FINANCE MANAGEMENT
             ================================================================ */}
          {activeTab === 'finance' && (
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
              onSave={(next) => {
                if (writeStorage(STORAGE_KEYS.notifications, next, showError)) setNotifications(next);
              }}
              showToast={showToast}
            />
          )}

          {/* ================================================================
              9. SYSTEM SETTINGS (កំណត់ប្រព័ន្ធ)
             ================================================================ */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">កំណត់ប្រព័ន្ធ និងព័ត៌មានក្រុមហ៊ុន (Settings)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  គ្រប់គ្រងព័ត៌មានទំនាក់ទំនង អត្រាតម្លៃគណនា សុវត្ថិភាពគណនី និងការស្ដារទិន្នន័យ
                </p>
              </div>

              <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 space-y-3">
                <h3 className="text-sm font-bold text-white mb-2">ព័ត៌មានទំនាក់ទំនងក្រុមហ៊ុន</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                  className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> រក្សាទុកព័ត៌មានក្រុមហ៊ុន
                </button>
              </div>

              <div className="rounded-xl bg-[#111827] border border-slate-800/90 p-5 space-y-3">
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
          {activeTab === 'cms' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">គ្រប់គ្រងមាតិកាវេបសាយ (Website CMS)</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  កែសម្រួលផ្ទាំង Hero Banner សេវាកម្ម សម្ភារៈសំណង់ អត្ថបទ Blog ទំព័រអំពីយើង និងតម្លៃគណនា $/m²
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#111827] border border-slate-800 rounded-lg w-fit">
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
                      className="p-5 rounded-xl bg-[#111827] border border-slate-800/90 space-y-3"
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
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                          value={slide.khTitleMain}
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
                          value={slide.khTitleHighlight}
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
                        value={slide.khmerSub}
                        onChange={(e) => {
                          const next = [...heroSlides];
                          next[idx] = { ...next[idx], khmerSub: e.target.value };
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
                              showError
                            );
                          }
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
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុក Hero Banner
                  </button>
                </div>
              )}

              {cmsSubTab === 'services' && (
                <div className="max-w-3xl space-y-4">
                  <form
                    onSubmit={handleAddService}
                    className="p-5 rounded-xl bg-[#111827] border border-slate-800/90 grid grid-cols-1 sm:grid-cols-2 gap-3"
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
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" /> បន្ថែមសេវាកម្មថ្មី
                      </button>
                    </div>
                  </form>

                  <div className="space-y-2">
                    {services.map((srv, idx) => (
                      <div
                        key={srv.id}
                        className="p-3 rounded-xl bg-[#111827] border border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                      >
                        <input
                          type="text"
                          value={srv.en}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...next[idx], en: e.target.value };
                            setServices(next);
                          }}
                          className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                        />
                        <input
                          type="text"
                          value={srv.km}
                          onChange={(e) => {
                            const next = [...services];
                            next[idx] = { ...next[idx], km: e.target.value };
                            setServices(next);
                          }}
                          className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-blue-300"
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteService(srv.id)}
                          className="sm:col-span-2 py-2 rounded-lg bg-rose-500/10 text-rose-400 text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> លុប
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleSaveServicesList}
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer"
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
                      className="flex-1 px-3 py-2 rounded-lg bg-[#111827] border border-slate-800 text-xs text-white"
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
                      className="p-5 rounded-xl bg-[#111827] border border-slate-800/90 space-y-3"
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
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុកសម្ភារៈ
                  </button>
                </div>
              )}

              {cmsSubTab === 'blog' && (
                <div className="space-y-5">
                  <form
                    onSubmit={handleSaveBlog}
                    className="p-5 rounded-xl bg-[#111827] border border-slate-800/90 grid grid-cols-1 sm:grid-cols-2 gap-4"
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
                      className="sm:col-span-2 px-3 py-2 rounded-lg bg-[#0B1120] border border-slate-700 text-xs text-white"
                    />
                    <div className="sm:col-span-2 flex gap-2">
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer"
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {blogPosts.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-xl bg-[#111827] border border-slate-800/90 overflow-hidden flex flex-col justify-between"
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
                <div className="max-w-3xl p-5 rounded-xl bg-[#111827] border border-slate-800/90 space-y-3">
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
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                    className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" /> រក្សាទុកទំព័រអំពីយើង
                  </button>
                </div>
              )}

              {cmsSubTab === 'pricing' && (
                <div className="max-w-xl p-5 rounded-xl bg-[#111827] border border-slate-800/90 space-y-4">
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
                    className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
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
  );
}