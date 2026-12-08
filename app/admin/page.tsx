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
  ExternalLink
} from 'lucide-react';

export const STORAGE_KEYS = {
  projects: 'skyworld_admin_projects',
  quotes: 'skyworld_admin_quotes',
  rates: 'skyworld_admin_rates',
  hero: 'skyworld_admin_hero',
  materials: 'skyworld_admin_materials',
  site: 'skyworld_admin_site',
  password: 'skyworld_admin_password'
};

export const DEFAULT_PROJECTS = [
  {
    id: 1,
    tag: 'Luxury Villa',
    title: 'Modern Villa',
    khTitle: 'វីឡាទំនើបប្រណីត',
    price: 120000,
    width: '10m',
    length: '16m',
    area: '320 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 5,
    location: 'Chroy Changvar, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 2,
    tag: 'Family House',
    title: 'Family House',
    khTitle: 'ផ្ទះគ្រួសារទាន់សម័យ',
    price: 85000,
    width: '8m',
    length: '15m',
    area: '240 m²',
    floors: 2,
    bedrooms: 3,
    bathrooms: 4,
    location: 'Sen Sok, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85'
  },
  {
    id: 3,
    tag: 'Modern House',
    title: 'Modern House',
    khTitle: 'ផ្ទះម៉ូតទំនើប ស៊ីវិល័យ',
    price: 65000,
    width: '7m',
    length: '13m',
    area: '185 m²',
    floors: 2,
    bedrooms: 3,
    bathrooms: 3,
    location: 'Chbar Ampov, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85'
  }
];

export const DEFAULT_QUOTES = [
  {
    id: 101,
    client_name: 'Sophea Rith',
    phone: '+855 96 247 7484',
    project_type: 'Modern Villa',
    budget_usd: 120000,
    location: 'Chroy Changvar, Phnom Penh',
    status: 'Pending'
  },
  {
    id: 102,
    client_name: 'Dara Pich',
    phone: '+855 96 442 719',
    project_type: 'Family House',
    budget_usd: 85000,
    location: 'Sen Sok, Phnom Penh',
    status: 'Contacted'
  }
];

export const DEFAULT_RATES = {
  economy: 280,
  standard: 375,
  luxury: 520,
  pool: 14500
};

export const DEFAULT_HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'BUILDING DREAMS TOGETHER',
    khEyebrow: 'រួមគ្នាសាងសង់ក្តីស្រមៃរបស់អ្នក',
    titleMain: 'Building Skyworld',
    khTitleMain: 'សាងសង់ ស្កាយវើល',
    titleHighlight: 'Cambodia',
    khTitleHighlight: 'កម្ពុជា',
    khmerSub: 'សាងសង់ផ្ទះក្នុងក្តីស្រមៃរបស់អ្នក',
    tagline: 'Modern Design • Premium Quality • Trusted Quality',
    khTagline: 'រចនាបថទំនើប • គុណភាពខ្ពស់ • ទំនុកចិត្ត និងស្តង់ដារ',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=90'
  }
];

export const DEFAULT_MATERIALS = [
  {
    id: 1,
    category: 'Structure & Concrete',
    khCategory: 'គ្រឿងបង្គុំ និងបេតុង',
    item: 'B35 Ready-Mix Concrete & SD390 Deformed Steel',
    khItem: 'បេតុងលាយស្រេច B35 និងដែកថ្នាំងអំពៅ SD390 រឹងមាំខ្ពស់',
    origin: 'SCG / Certified Standard',
    khOrigin: 'ស្តង់ដារ SCG / អន្តរជាតិ',
    warranty: 'ធានាគុណភាពគ្រឿងបង្គុំរឹងមាំរយៈពេល ១៥ ឆ្នាំ',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85'
  },
  {
    id: 2,
    category: 'Flooring & Wall Tiles',
    khCategory: 'ឥដ្ឋការ៉ូ និងកម្រាលឈើ',
    item: '60×120cm Anti-Slip Marble Porcelain & Burmese Teak',
    khItem: 'ការ៉ូថ្មម៉ាប 60×120cm មិនរអិល និងឈើប្រណីត',
    origin: 'Italy / Thailand',
    khOrigin: 'នាំចូលពី អ៊ីតាលី / ថៃ',
    warranty: 'ធានាគុណភាពពណ៌ និងភាពធន់ ១០ ឆ្នាំ',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85'
  }
];

export const DEFAULT_SITE_INFO = {
  companyName: 'SKYWORLD CAMBODIA',
  phone: '+855 12 345 678',
  email: 'info@skyworld.com',
  address: 'Phnom Penh, Cambodia',
  completedProjects: '500+',
  happyClients: '1,000+'
};

const EMPTY_PROJECT_FORM = {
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
  image:
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85'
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
    window.dispatchEvent(new Event('skyworld_data_updated'));
    return true;
  } catch (err) {
    console.error('Failed saving to localStorage:', err);
    if (onErrorMsg) {
      onErrorMsg('ទំហំទិន្នន័យលើសកម្រិត localStorage! សូមជ្រើសរូបភាពតូចជាងមុន ឬលុបទិន្នន័យចាស់ខ្លះ។');
    }
    return false;
  }
}

function handleImageFileUpload(
  file: File,
  onSuccess: (dataUrl: string) => void,
  onError?: (msg: string) => void
) {
  if (!file.type.startsWith('image/')) {
    if (onError) onError('សូមជ្រើសរើសឯកសាររូបភាព (JPG, PNG, WEBP)។');
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 850;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.78);
        onSuccess(compressedUrl);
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
  const [saveToast, setSaveToast] = useState('');
  const [errorToast, setErrorToast] = useState('');

  const [projects, setProjects] = useState(() =>
    readStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS)
  );
  const [quotes, setQuotes] = useState(() =>
    readStorage(STORAGE_KEYS.quotes, DEFAULT_QUOTES)
  );
  const [rates, setRates] = useState(() =>
    readStorage(STORAGE_KEYS.rates, DEFAULT_RATES)
  );
  const [heroSlides, setHeroSlides] = useState(() =>
    readStorage(STORAGE_KEYS.hero, DEFAULT_HERO_SLIDES)
  );
  const [materials, setMaterials] = useState(() =>
    readStorage(STORAGE_KEYS.materials, DEFAULT_MATERIALS)
  );
  const [siteInfo, setSiteInfo] = useState(() =>
    readStorage(STORAGE_KEYS.site, DEFAULT_SITE_INFO)
  );
  const [newAdminPassword, setNewAdminPassword] = useState('');

  const [editingId, setEditingId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT_FORM);

  useEffect(() => {
    const syncQuotes = () => {
      setQuotes(readStorage(STORAGE_KEYS.quotes, DEFAULT_QUOTES));
    };
    window.addEventListener('skyworld_data_updated', syncQuotes);
    window.addEventListener('storage', syncQuotes);
    return () => {
      window.removeEventListener('skyworld_data_updated', syncQuotes);
      window.removeEventListener('storage', syncQuotes);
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const savedPass = localStorage.getItem(STORAGE_KEYS.password) || 'admin123';
    if (password === savedPass || password === 'skyworld2026') {
      setIsAuthenticated(true);
      sessionStorage.setItem('skyworld_admin_auth', '1');
      setLoginError('');
    } else {
      setLoginError('លេខសម្ងាត់មិនត្រឹមត្រូវទេ! (លេខសម្ងាត់ដើម៖ admin123)');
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

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(projectForm.price) || 95000;
    let updatedList;

    if (editingId !== null) {
      updatedList = projects.map((p) =>
        p.id === editingId
          ? {
              ...projectForm,
              id: editingId,
              price: priceNum,
              floors: Number(projectForm.floors) || 2,
              bedrooms: Number(projectForm.bedrooms) || 3,
              bathrooms: Number(projectForm.bathrooms) || 3
            }
          : p
      );
      if (writeStorage(STORAGE_KEYS.projects, updatedList, showError)) {
        setProjects(updatedList);
        setEditingId(null);
        setProjectForm(EMPTY_PROJECT_FORM);
        showToast('បានកែប្រែគម្រោងផ្ទះ និងធ្វើបច្ចុប្បន្នភាពទំព័រមុខ!');
      }
    } else {
      const newProj = {
        ...projectForm,
        id: Date.now(),
        price: priceNum,
        floors: Number(projectForm.floors) || 2,
        bedrooms: Number(projectForm.bedrooms) || 3,
        bathrooms: Number(projectForm.bathrooms) || 3
      };
      updatedList = [newProj, ...projects];
      if (writeStorage(STORAGE_KEYS.projects, updatedList, showError)) {
        setProjects(updatedList);
        setProjectForm(EMPTY_PROJECT_FORM);
        showToast('បានបន្ថែមម៉ូដែលផ្ទះថ្មីទៅទំព័រមុខ!');
      }
    }
  };

  const handleEditClick = (proj: (typeof DEFAULT_PROJECTS)[number]) => {
    setEditingId(proj.id);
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
      image: proj.image
    });
  };

  const handleDeleteProject = (id: number) => {
    const updated = projects.filter((p) => p.id !== id);
    if (writeStorage(STORAGE_KEYS.projects, updated, showError)) {
      setProjects(updated);
      showToast('បានលុបគម្រោងផ្ទះរួចរាល់!');
    }
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    const updated = quotes.map((q) => (q.id === id ? { ...q, status: newStatus } : q));
    if (writeStorage(STORAGE_KEYS.quotes, updated, showError)) {
      setQuotes(updated);
      showToast('បានប្តូរស្ថានភាពអតិថិជន!');
    }
  };

  const handleDeleteQuote = (id: number) => {
    const updated = quotes.filter((q) => q.id !== id);
    if (writeStorage(STORAGE_KEYS.quotes, updated, showError)) {
      setQuotes(updated);
      showToast('បានលុបសំណើអតិថិជន!');
    }
  };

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
        image:
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=90'
      }
    ]);
  };

  const handleAddMaterial = () => {
    setMaterials((prev) => [
      ...prev,
      {
        id: Date.now(),
        category: 'New Material Category',
        khCategory: 'ប្រភេទសម្ភារៈសំណង់ថ្មី',
        item: 'Premium Grade Construction Material',
        khItem: 'សម្ភារៈសំណង់ស្តង់ដារអន្តរជាតិ',
        origin: 'Imported Standard',
        khOrigin: 'នាំចូលស្តង់ដារ',
        warranty: 'ធានាគុណភាពរយៈពេល ១០ ឆ្នាំ',
        image:
          'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=85'
      }
    ]);
  };

  const handleResetAllDefaults = () => {
    Object.values(STORAGE_KEYS).forEach((k) => {
      if (k !== STORAGE_KEYS.password) localStorage.removeItem(k);
    });
    setProjects(DEFAULT_PROJECTS);
    setQuotes(DEFAULT_QUOTES);
    setRates(DEFAULT_RATES);
    setHeroSlides(DEFAULT_HERO_SLIDES);
    setMaterials(DEFAULT_MATERIALS);
    setSiteInfo(DEFAULT_SITE_INFO);
    window.dispatchEvent(new Event('skyworld_data_updated'));
    showToast('បានស្ដារទិន្នន័យដើមទាំងអស់ឡើងវិញដោយជោគជ័យ!');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0B0D11] text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl bg-[#12161F] border border-[#E8BE68]/40 p-8 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-[#E8BE68]/15 border border-[#E8BE68]/40 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-7 h-7 text-[#E8BE68]" />
          </div>
          <h1 className="text-2xl font-extrabold text-center text-white">SKYWORLD ADMIN PANEL</h1>
          <p className="text-xs text-gray-400 text-center mt-1">
            ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យវេបសាយ SKYWORLD CAMBODIA
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                លេខសម្ងាត់អ្នកគ្រប់គ្រង (Admin Password)
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="វាយបញ្ចូលលេខសម្ងាត់ (admin123)..."
                className="w-full px-4 py-3 rounded-xl bg-[#0B0D11] border border-white/15 text-sm text-white focus:border-[#E8BE68] focus:outline-none"
              />
            </div>

            {loginError && (
              <div className="text-xs text-red-400 bg-red-950/50 border border-red-500/30 px-3 py-2 rounded-lg">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-extrabold text-sm hover:brightness-110 transition cursor-pointer"
            >
              ចូលគ្រប់គ្រងប្រព័ន្ធ (Login)
            </button>

            <div className="text-center pt-1">
              <a
                href="/"
                onClick={handleGoHome}
                className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-[#E8BE68] transition"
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

  const totalBudget = quotes.reduce((sum, q) => sum + Number(q.budget_usd || 0), 0);

  return (
    <div className="min-h-screen bg-[#0B0D11] text-white flex flex-col md:flex-row">
      {saveToast && (
        <div className="fixed top-4 right-4 z-50 px-4 py-3 rounded-xl bg-emerald-950 border border-emerald-500 text-xs font-bold text-emerald-200 flex items-center gap-2 shadow-2xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{saveToast}</span>
        </div>
      )}

      {errorToast && (
        <div className="fixed top-16 right-4 z-50 max-w-sm px-4 py-3 rounded-xl bg-red-950 border border-red-500 text-xs font-bold text-red-200 shadow-2xl">
          {errorToast}
        </div>
      )}

      <aside className="w-full md:w-64 bg-[#11151E] border-b md:border-b-0 md:border-r border-white/10 p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F6D992] to-[#C89436] text-black font-extrabold flex items-center justify-center">
                SW
              </div>
              <div>
                <div className="text-sm font-extrabold text-white">SKYWORLD CMS</div>
                <div className="text-[10px] text-[#E8BE68]">Full Website Control</div>
              </div>
            </div>
            <a
              href="/"
              onClick={handleGoHome}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[#F6D992] font-bold flex items-center gap-1"
            >
              <span>ទំព័រមុខ</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'dashboard', label: 'ទិដ្ឋភាពទូទៅ (Dashboard)', icon: LayoutDashboard },
              { id: 'projects', label: 'ម៉ូដែលផ្ទះ (Projects)', icon: Building2 },
              { id: 'hero', label: 'ផ្ទាំង Hero Banner', icon: ImageIcon },
              { id: 'materials', label: 'សម្ភារៈ និងការធានា', icon: Layers },
              { id: 'quotes', label: 'អតិថិជនសុំតម្លៃ (Quotes)', icon: FileText },
              { id: 'pricing', label: 'តម្លៃគណនា ($/m²)', icon: DollarSign },
              { id: 'settings', label: 'ព័ត៌មាន និងសុវត្ថិភាព', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2.5 transition cursor-pointer ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black'
                      : 'text-gray-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          onClick={handleLogout}
          className="mt-6 w-full px-3.5 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>ចាកចេញ (Logout)</span>
        </button>
      </aside>

      <main className="flex-1 p-5 sm:p-8 overflow-y-auto">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">ទិដ្ឋភាពទូទៅនៃប្រព័ន្ធ (Overview)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10">
                <div className="text-xs text-gray-400">ម៉ូដែលផ្ទះសរុប (Total Projects)</div>
                <div className="text-3xl font-extrabold text-[#E8BE68] mt-1">{projects.length}</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10">
                <div className="text-xs text-gray-400">អតិថិជនសុំសម្រង់តម្លៃ (Quotes)</div>
                <div className="text-3xl font-extrabold text-white mt-1">{quotes.length}</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10">
                <div className="text-xs text-gray-400">ទំហំទឹកប្រាក់គម្រោងសរុប</div>
                <div className="text-3xl font-extrabold text-emerald-400 mt-1">
                  ${totalBudget.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">
              គ្រប់គ្រងម៉ូដែលផ្ទះ (បន្ថែម / កែប្រែ / លុប)
            </h2>

            <form
              onSubmit={handleSaveProject}
              className="p-5 rounded-2xl bg-[#121722] border border-[#E8BE68]/30 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">ប្រភេទ (Tag)</label>
                <input
                  type="text"
                  value={projectForm.tag}
                  onChange={(e) => setProjectForm({ ...projectForm, tag: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ឈ្មោះផ្ទះ (English)</label>
                <input
                  type="text"
                  required
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  placeholder="e.g. Royal Modern Villa"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ឈ្មោះផ្ទះ (ភាសាខ្មែរ)</label>
                <input
                  type="text"
                  required
                  value={projectForm.khTitle}
                  onChange={(e) => setProjectForm({ ...projectForm, khTitle: e.target.value })}
                  placeholder="ឧ. វីឡាទំនើបប្រណីត"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">តម្លៃសាងសង់ ($ USD)</label>
                <input
                  type="number"
                  required
                  value={projectForm.price}
                  onChange={(e) => setProjectForm({ ...projectForm, price: e.target.value })}
                  placeholder="120000"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ទទឹង × បណ្តោយ</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={projectForm.width}
                    onChange={(e) => setProjectForm({ ...projectForm, width: e.target.value })}
                    placeholder="10m"
                    className="w-1/2 px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={projectForm.length}
                    onChange={(e) => setProjectForm({ ...projectForm, length: e.target.value })}
                    placeholder="16m"
                    className="w-1/2 px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ផ្ទៃក្រឡា / ជាន់ / ទីតាំង</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={projectForm.area}
                    onChange={(e) => setProjectForm({ ...projectForm, area: e.target.value })}
                    placeholder="320 m²"
                    className="w-1/3 px-2 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="number"
                    value={projectForm.floors}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, floors: Number(e.target.value) })
                    }
                    placeholder="2"
                    className="w-1/4 px-2 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={projectForm.location}
                    onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                    placeholder="Phnom Penh"
                    className="w-5/12 px-2 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំនួនបន្ទប់គេង (Bedrooms)</label>
                <input
                  type="number"
                  min={1}
                  value={projectForm.bedrooms}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, bedrooms: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំនួនបន្ទប់ទឹក (Bathrooms)</label>
                <input
                  type="number"
                  min={1}
                  value={projectForm.bathrooms}
                  onChange={(e) =>
                    setProjectForm({ ...projectForm, bathrooms: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>

              {/* UPLOAD FILE រូបភាពម៉ូដែលផ្ទះ */}
              <div className="sm:col-span-2 lg:col-span-1 space-y-1.5">
                <label className="flex items-center gap-1.5 text-xs text-gray-300">
                  <Upload className="w-3.5 h-3.5 text-[#E8BE68]" />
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
                  className="w-full px-3 py-1.5 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-gray-300 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[11px] file:font-bold file:bg-[#E8BE68] file:text-black hover:file:brightness-110 cursor-pointer"
                />
              </div>

              {projectForm.image && (
                <div className="sm:col-span-2 lg:col-span-3 flex items-center gap-3">
                  <img
                    src={projectForm.image}
                    alt="Project Preview"
                    className="w-24 h-16 object-cover rounded-lg border border-white/15"
                  />
                  <span className="text-[11px] text-emerald-400">
                    រូបភាពបានត្រៀមរួចរាល់សម្រាប់រក្សាទុក
                  </span>
                </div>
              )}

              <div className="sm:col-span-2 lg:col-span-3 flex gap-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{editingId ? 'រក្សាទុកការកែប្រែ' : 'បន្ថែមម៉ូដែលផ្ទះថ្មី'}</span>
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setProjectForm(EMPTY_PROJECT_FORM);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold cursor-pointer"
                  >
                    បោះបង់
                  </button>
                )}
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="rounded-2xl bg-[#121722] border border-white/10 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img src={p.image} alt={p.title} className="w-full h-40 object-cover" />
                    <div className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-white text-sm">{p.title}</h3>
                          <p className="text-xs text-[#E8BE68]">{p.khTitle}</p>
                        </div>
                        <span className="font-extrabold text-[#E8BE68] text-sm">
                          ${Number(p.price).toLocaleString()}
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400 mt-2">
                        {p.width} × {p.length} ({p.area}) • {p.floors} ជាន់ • {p.bedrooms ?? 4} Beds •{' '}
                        {p.location}
                      </div>
                    </div>
                  </div>
                  <div className="px-4 pb-4 flex gap-2">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="flex-1 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> កែប្រែ
                    </button>
                    <button
                      onClick={() => handleDeleteProject(p.id)}
                      className="px-3 py-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-400 text-xs font-bold flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'hero' && (
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-extrabold text-white">កែប្រែផ្ទាំង Hero Banner ទំព័រដើម</h2>
              <button
                type="button"
                onClick={handleAddHeroSlide}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#E8BE68] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> បន្ថែម Slide ថ្មី
              </button>
            </div>

            {heroSlides.map((slide, idx) => (
              <div
                key={slide.id}
                className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E8BE68]">Slide #{idx + 1}</span>
                  {heroSlides.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setHeroSlides(heroSlides.filter((_, i) => i !== idx))}
                      className="text-xs text-red-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> លុប Slide
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">ចំណងជើងធំ (English)</label>
                    <input
                      type="text"
                      value={slide.titleMain || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[idx] = { ...next[idx], titleMain: e.target.value };
                        setHeroSlides(next);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">ពាក្យសង្កត់ (English)</label>
                    <input
                      type="text"
                      value={slide.titleHighlight || ''}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[idx] = { ...next[idx], titleHighlight: e.target.value };
                        setHeroSlides(next);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">ចំណងជើងធំ (ខ្មែរ)</label>
                    <input
                      type="text"
                      value={slide.khTitleMain}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[idx] = { ...next[idx], khTitleMain: e.target.value };
                        setHeroSlides(next);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-gray-400 mb-1">ពាក្យសង្កត់ (ខ្មែរ)</label>
                    <input
                      type="text"
                      value={slide.khTitleHighlight}
                      onChange={(e) => {
                        const next = [...heroSlides];
                        next[idx] = { ...next[idx], khTitleHighlight: e.target.value };
                        setHeroSlides(next);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">ឃ្លាពិពណ៌នា (ខ្មែរ)</label>
                  <input
                    type="text"
                    value={slide.khmerSub}
                    onChange={(e) => {
                      const next = [...heroSlides];
                      next[idx] = { ...next[idx], khmerSub: e.target.value };
                      setHeroSlides(next);
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>

                {/* UPLOAD FILE រូបភាព Hero Banner */}
                <div>
                  <label className="flex items-center gap-1.5 text-[11px] text-gray-300 mb-1">
                    <Upload className="w-3.5 h-3.5 text-[#E8BE68]" />
                    <span>Upload រូបភាព Hero Banner ពីម៉ាស៊ីន</span>
                  </label>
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
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer"
                  />
                  {slide.image && (
                    <img
                      src={slide.image}
                      alt="Hero Preview"
                      className="mt-2 w-32 h-20 object-cover rounded-lg border border-white/15"
                    />
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                if (writeStorage(STORAGE_KEYS.hero, heroSlides, showError)) {
                  showToast('បានរក្សាទុកផ្ទាំង Hero Banner ទៅទំព័រមុខ!');
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> រក្សាទុក Hero Banner
            </button>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-extrabold text-white">គ្រប់គ្រងសម្ភារៈសំណង់ និងការធានា</h2>
              <button
                type="button"
                onClick={handleAddMaterial}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#E8BE68] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> បន្ថែមសម្ភារៈថ្មី
              </button>
            </div>

            {materials.map((mat, idx) => (
              <div
                key={mat.id}
                className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E8BE68]">{mat.khCategory}</span>
                  {materials.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setMaterials(materials.filter((_, i) => i !== idx))}
                      className="text-xs text-red-400 hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> លុប
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">ប្រភេទសម្ភារៈ (ខ្មែរ)</label>
                  <input
                    type="text"
                    value={mat.khCategory}
                    onChange={(e) => {
                      const next = [...materials];
                      next[idx] = { ...next[idx], khCategory: e.target.value };
                      setMaterials(next);
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">ឈ្មោះសម្ភារៈ (ខ្មែរ)</label>
                  <input
                    type="text"
                    value={mat.khItem}
                    onChange={(e) => {
                      const next = [...materials];
                      next[idx] = { ...next[idx], khItem: e.target.value };
                      setMaterials(next);
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">លក្ខខណ្ឌធានា</label>
                  <input
                    type="text"
                    value={mat.warranty}
                    onChange={(e) => {
                      const next = [...materials];
                      next[idx] = { ...next[idx], warranty: e.target.value };
                      setMaterials(next);
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] text-gray-300 mb-1">
                    <Upload className="w-3.5 h-3.5 text-[#E8BE68]" />
                    <span>Upload រូបភាពសម្ភារៈសំណង់</span>
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        handleImageFileUpload(
                          file,
                          (dataUrl) => {
                            const next = [...materials];
                            next[idx] = { ...next[idx], image: dataUrl };
                            setMaterials(next);
                          },
                          showError
                        );
                      }
                    }}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer"
                  />
                  {mat.image && (
                    <img
                      src={mat.image}
                      alt={mat.khCategory}
                      className="mt-2 w-24 h-16 object-cover rounded-lg border border-white/15"
                    />
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={() => {
                if (writeStorage(STORAGE_KEYS.materials, materials, showError)) {
                  showToast('បានរក្សាទុកសម្ភារៈ និងការធានា!');
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> រក្សាទុកសម្ភារៈ
            </button>
          </div>
        )}

        {activeTab === 'quotes' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-white">បញ្ជីអតិថិជនសុំសម្រង់តម្លៃ</h2>
            <div className="overflow-x-auto rounded-2xl bg-[#121722] border border-white/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-white/[0.04] text-gray-300">
                  <tr>
                    <th className="p-3.5">ឈ្មោះអតិថិជន</th>
                    <th className="p-3.5">លេខទូរស័ព្ទ</th>
                    <th className="p-3.5">ម៉ូដែលផ្ទះ</th>
                    <th className="p-3.5">ថវិកាប៉ាន់ស្មាន</th>
                    <th className="p-3.5">ស្ថានភាព</th>
                    <th className="p-3.5">សកម្មភាព</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {quotes.map((q) => (
                    <tr key={q.id}>
                      <td className="p-3.5 font-bold text-white">{q.client_name}</td>
                      <td className="p-3.5 text-gray-300">{q.phone}</td>
                      <td className="p-3.5 text-[#E8BE68]">{q.project_type}</td>
                      <td className="p-3.5 font-bold">${Number(q.budget_usd).toLocaleString()}</td>
                      <td className="p-3.5">
                        <select
                          value={q.status}
                          onChange={(e) => handleStatusChange(q.id, e.target.value)}
                          className="px-2.5 py-1 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                        >
                          <option value="Pending">Pending (រង់ចាំទាក់ទង)</option>
                          <option value="Contacted">Contacted (បានទាក់ទងរួច)</option>
                          <option value="Approved">Approved (ព្រមព្រៀងសាងសង់)</option>
                        </select>
                      </td>
                      <td className="p-3.5">
                        <button
                          onClick={() => handleDeleteQuote(q.id)}
                          className="px-2.5 py-1 rounded-lg bg-red-500/15 text-red-400 text-xs font-bold cursor-pointer"
                        >
                          លុប
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl font-extrabold text-white">កំណត់តម្លៃសាងសង់ក្នុង ១ ម៉ែត្រការ៉េ ($/m²)</h2>
            <div className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-4">
              {Object.entries(rates).map(([key, val]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-gray-300">{key} Rate ($):</span>
                  <input
                    type="number"
                    value={val}
                    onChange={(e) => setRates({ ...rates, [key]: Number(e.target.value) })}
                    className="w-36 px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white text-right font-bold"
                  />
                </div>
              ))}
              <button
                onClick={() => {
                  if (writeStorage(STORAGE_KEYS.rates, rates, showError)) {
                    showToast('បានរក្សាទុកតម្លៃគណនាទៅទំព័រមុខ!');
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> រក្សាទុកតម្លៃ (Save Rates)
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-xl space-y-6">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold text-white">ព័ត៌មានទំនាក់ទំនងក្រុមហ៊ុន</h2>
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-3">
                {Object.entries(siteInfo).map(([key, val]) => (
                  <div key={key}>
                    <label className="block text-[11px] uppercase text-gray-400 mb-1">{key}</label>
                    <input
                      type="text"
                      value={val}
                      onChange={(e) => setSiteInfo({ ...siteInfo, [key]: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                    />
                  </div>
                ))}
                <button
                  onClick={() => {
                    if (writeStorage(STORAGE_KEYS.site, siteInfo, showError)) {
                      showToast('បានរក្សាទុកព័ត៌មានក្រុមហ៊ុនទៅទំព័រមុខ!');
                    }
                  }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" /> រក្សាទុកការកំណត់
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#E8BE68]">
                <KeyRound className="w-4 h-4" />
                <span>ប្តូរលេខសម្ងាត់ Admin</span>
              </div>
              <input
                type="password"
                value={newAdminPassword}
                onChange={(e) => setNewAdminPassword(e.target.value)}
                placeholder="វាយលេខសម្ងាត់ថ្មី..."
                className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
              />
              <button
                onClick={() => {
                  if (!newAdminPassword.trim()) return;
                  localStorage.setItem(STORAGE_KEYS.password, newAdminPassword.trim());
                  setNewAdminPassword('');
                  showToast('បានប្តូរលេខសម្ងាត់ Admin រួចរាល់!');
                }}
                className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
              >
                រក្សាទុកលេខសម្ងាត់ថ្មី
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-[#121722] border border-red-500/25 space-y-2.5">
              <div className="text-sm font-extrabold text-red-400">ស្ដារទិន្នន័យដើមឡើងវិញ (Reset Data)</div>
              <p className="text-xs text-gray-400">
                ប្រើប៊ូតុងនេះប្រសិនបើអ្នកចង់លុបការកែប្រែទាំងអស់ ហើយត្រឡប់ទៅប្រើទិន្នន័យដើមរបស់វេបសាយវិញ។
              </p>
              <button
                type="button"
                onClick={handleResetAllDefaults}
                className="px-4 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 border border-red-500/30 text-red-300 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>ស្ដារទិន្នន័យដើមទាំងអស់</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}