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
  Info
} from 'lucide-react';
import { api, login, push } from '../api';
import { PROJECT_DETAILS, type Gal, type Ext, type Room } from '../projectDetails';
import { DEFAULT_MATERIALS, normalizeMaterialsMap, getMaterialsFor, type Material, type MaterialsMap } from '../materials';

export const STORAGE_KEYS = {
  projects: 'skyworld_admin_projects',
  quotes: 'skyworld_admin_quotes',
  rates: 'skyworld_admin_rates',
  hero: 'skyworld_admin_hero',
  materials: 'skyworld_admin_materials',
  services: 'skyworld_admin_services',
  blog: 'skyworld_admin_blog',
  about: 'skyworld_admin_about',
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

export const DEFAULT_SERVICES = [
  { id: 1, en: 'House Construction', km: 'សាងសង់លំនៅដ្ឋាន' },
  { id: 2, en: 'Renovation & Remodeling', km: 'ជួសជុល និងកែលម្អផ្ទះ' },
  { id: 3, en: 'Interior Design', km: 'រចនាផ្នែកខាងក្នុង' },
  { id: 4, en: 'Architectural Design', km: 'រចនាស្ថាបត្យកម្ម' },
  { id: 5, en: 'Building Material Supply', km: 'ផ្គត់ផ្គង់សម្ភារៈសំណង់' }
];


export const DEFAULT_BLOG_POSTS = [
  {
    id: 1,
    category: 'Construction Guide',
    date: 'Dec 02, 2026',
    title: '2026 House Construction Cost Per Square Meter in Phnom Penh',
    khTitle: 'តម្លៃសាងសង់ផ្ទះក្នុង ១ ម៉ែត្រការ៉េ នៅរាជធានីភ្នំពេញ ឆ្នាំ ២០២៦',
    excerpt:
      'A complete breakdown of foundation piling, reinforced concrete framing, MEP, and luxury interior finishing budgets in Cambodia.',
    image:
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80'
  },
  {
    id: 2,
    category: '3D BIM Architecture',
    date: 'Nov 24, 2026',
    title: 'Why 3D House Walkthroughs Save 18% on Renovation & Material Waste',
    khTitle: 'ហេតុអ្វីការមើលគំរូផ្ទះ 3D មុនសាងសង់ ជួយសន្សំសំចៃថវិកាបានរហូតដល់ ១៨%',
    excerpt:
      'Discover how Skyworld Cambodia uses real-time Three.js and BIM modeling so homeowners experience every room before pouring concrete.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80'
  }
];

export const DEFAULT_ABOUT_DATA = {
  heroHeadline: 'Building Dreams, Creating Futures.',
  heroKhHeadline: 'កសាងក្តីស្រមៃ បង្កើតអនាគតដ៏រឹងមាំជាមួយ Skyworld Cambodia',
  overviewKm:
    'Skyworld Cambodia គឺជាក្រុមហ៊ុនសាងសង់លំនៅដ្ឋាន វីឡាទំនើប រចនាស្ថាបត្យកម្ម ផ្នែកខាងក្នុង និងប្រព័ន្ធបង្ហាញគំរូ 3D BIM ដែលប្តេជ្ញាចិត្តខ្ពស់លើគុណភាពសំណង់ សុវត្ថិភាពរចនាសម្ព័ន្ធ និងភាពទៀងត្រង់លើថវិការបស់អតិថិជន។',
  missionKm:
    'បេសកកម្មក្នុងការសាងសង់ប្រកបដោយគុណភាព សុវត្ថិភាពរចនាសម្ព័ន្ធ ការរចនាស្ថាបត្យកម្មទំនើប និងការផ្តល់ដំណោះស្រាយសំណង់ដែលមានតម្លាភាព និងការគាំទ្រយ៉ាងយកចិត្តទុកដាក់ដល់អតិថិជនគ្រប់ដំណាក់កាល។',
  visionKm:
    'ចក្ខុវិស័យក្លាយជាក្រុមហ៊ុនសាងសង់ និងរចនាស្ថាបត្យកម្មឈានមុខគេនៅកម្ពុជា ដែលត្រូវបានអតិថិជនជឿជាក់បំផុតលើគុណភាពសំណង់ នវានុវត្តន៍ 3D/BIM និងនិរន្តរភាពយូរអង្វែង។',
  statCompleted: '50+',
  statTeam: '30+',
  statExperience: '15+',
  statSatisfaction: '95%',
  ctaTitle: "Let's Build Your Dream.",
  ctaSubtitle:
    'Contact Skyworld Cambodia for your next project — ពិគ្រោះយោបល់ជាមួយក្រុមស្ថាបត្យករ និងវិស្វកររបស់យើងថ្ងៃនេះ។',
  testimonials: [
    {
      client: 'លោក ហេង សុភា (Heng Sophea)',
      project: 'Modern Villa • ជ្រោយចង្វារ, ភ្នំពេញ',
      rating: '★★★★★',
      quote:
        'ក្រុមការងារ Skyworld Cambodia រៀបចំប្លង់ 3D បានស្អាត និងច្បាស់លាស់តាំងពីដំបូង។ វិស្វករតាមដានជាប្រចាំ ថវិកាច្បាស់លាស់ និងប្រគល់ផ្ទះបានទាន់ពេល។'
    },
    {
      client: 'អ្នកស្រី លឹម ដាលីន (Lim Dalin)',
      project: 'Family House • សែនសុខ, ភ្នំពេញ',
      rating: '★★★★★',
      quote:
        'ពេញចិត្តខ្លាំងលើការប្រឹក្សាយោបល់ និងការរៀបចំបន្ទប់ឱ្យមានខ្យល់ចេញចូលល្អ និងពន្លឺគ្រប់គ្រាន់។ ឆ្លើយតបរហ័ស និងមានទំនួលខុសត្រូវខ្ពស់។'
    }
  ]
};

export const DEFAULT_SITE_INFO = {
  companyName: 'SKYWORLD CAMBODIA',
  phone: '+855 12 345 678',
  email: 'info@skyworld.com',
  address: 'Phnom Penh, Cambodia',
  completedProjects: '500+',
  happyClients: '1,000+'
};

type ProjectFormState = {
  tag: string; title: string; khTitle: string; price: string; width: string; length: string; area: string;
  floors: number; bedrooms: number; bathrooms: number; location: string; image: string;
  description: string; specs: string[]; interiorGallery: Gal[]; exteriorViews: Ext[]; roomSpecs: Room[];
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
  image:
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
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
  image:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80'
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

  const [projects, setProjects] = useState(() => readStorage(STORAGE_KEYS.projects, DEFAULT_PROJECTS));
  const [quotes, setQuotes] = useState(() => readStorage(STORAGE_KEYS.quotes, DEFAULT_QUOTES));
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

  // Project form
  const [editingId, setEditingId] = useState<number | null>(null);
  const [projectForm, setProjectForm] = useState<ProjectFormState>(EMPTY_PROJECT_FORM);

  // Service form
  const [serviceForm, setServiceForm] = useState({ en: '', km: '' });

  // Blog form
  const [editingBlogId, setEditingBlogId] = useState<number | null>(null);
  const [blogForm, setBlogForm] = useState(EMPTY_BLOG_FORM);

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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(password);
      sessionStorage.setItem('skyworld_admin_auth', '1');
      location.reload();
    } catch {
      setLoginError('លេខសម្ងាត់មិនត្រឹមត្រូវទេ! ');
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
    let updatedList;

    if (editingId !== null) {
      updatedList = projects.map((p) =>
        p.id === editingId
          ? {
              ...cleaned,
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
        showToast('បានកែប្រែគម្រោងផ្ទះ និង Sync ទៅទំព័រមុខ!');
      }
    } else {
      const newProj = {
        ...cleaned,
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

  const handleEditClick = (proj: any) => {
    setEditingId(proj.id);
    // Same fallback the public site uses: houses without their own details show the default by position
    const idx = projects.findIndex((p: any) => p.id === proj.id);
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
      description: proj.description || d.description,
      specs: copy(proj.specs?.length ? proj.specs : d.specs),
      interiorGallery: copy(proj.interiorGallery?.length ? proj.interiorGallery : d.interiorGallery),
      exteriorViews: copy(proj.exteriorViews?.length ? proj.exteriorViews : d.exteriorViews),
      roomSpecs: copy(proj.roomSpecs?.length ? proj.roomSpecs : d.roomSpecs)
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const patchForm = (patch: Partial<ProjectFormState>) => setProjectForm((f) => ({ ...f, ...patch }));
  const patchRow = <K extends 'interiorGallery' | 'exteriorViews' | 'roomSpecs'>(key: K, i: number, patch: Record<string, string>) =>
    setProjectForm((f) => ({ ...f, [key]: (f[key] as any[]).map((r, k) => (k === i ? { ...r, ...patch } : r)) }));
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
        i === idx ? { ...m, subItems: m.subItems.map((s, k) => (k === sIdx ? { ...s, ...patch } : s)) } : m
      )
    );

  const handleResetAllDefaults = () => {
    Object.values(STORAGE_KEYS).forEach((k) => {
      if (k !== STORAGE_KEYS.password) localStorage.removeItem(k);
    });
    api('/data', 'DELETE').catch((e) => showError(e.message));
    setProjects(DEFAULT_PROJECTS);
    setQuotes(DEFAULT_QUOTES);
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
                placeholder="វាយបញ្ចូលលេខសម្ងាត់..."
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

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'ទិដ្ឋភាពទូទៅ (Dashboard)', icon: LayoutDashboard },
              { id: 'projects', label: 'ម៉ូដែលផ្ទះ (Projects)', icon: Building2 },
              { id: 'hero', label: 'ផ្ទាំង Hero Banner', icon: ImageIcon },
              { id: 'services', label: 'សេវាកម្ម (Services)', icon: Compass },
              { id: 'materials', label: 'សម្ភារៈ និងការធានា', icon: Layers },
              { id: 'blog', label: 'អត្ថបទ (Blog)', icon: BookOpen },
              { id: 'about', label: 'ទំព័រអំពីយើង (About Us)', icon: Info },
              { id: 'quotes', label: 'អតិថិជនសុំតម្លៃ (Quotes)', icon: FileText },
              { id: 'pricing', label: 'តម្លៃគណនា ($/m²)', icon: DollarSign },
              { id: 'settings', label: 'ព័ត៌មាន និងសុវត្ថិភាព', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2.5 transition cursor-pointer ${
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
          type="button"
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10">
                <div className="text-xs text-gray-400">ម៉ូដែលផ្ទះសរុប</div>
                <div className="text-3xl font-extrabold text-[#E8BE68] mt-1">{projects.length}</div>
              </div>
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10">
                <div className="text-xs text-gray-400">សេវាកម្ម / អត្ថបទ Blog</div>
                <div className="text-3xl font-extrabold text-white mt-1">
                  {services.length} / {blogPosts.length}
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-[#121722] border border-white/10">
                <div className="text-xs text-gray-400">អតិថិជនសុំសម្រង់តម្លៃ</div>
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
                    className="w-1/2 px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={projectForm.length}
                    onChange={(e) => setProjectForm({ ...projectForm, length: e.target.value })}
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
                    className="w-1/3 px-2 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="number"
                    value={projectForm.floors}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, floors: Number(e.target.value) })
                    }
                    className="w-1/4 px-2 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={projectForm.location}
                    onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                    className="w-5/12 px-2 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំនួនបន្ទប់គេង</label>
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
                <label className="block text-xs text-gray-400 mb-1">ចំនួនបន្ទប់ទឹក</label>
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

              <div className="space-y-1.5">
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
                  className="w-full px-3 py-1.5 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-gray-300 file:mr-2.5 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[11px] file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3 space-y-4 pt-4 border-t border-white/10">
                <h3 className="text-sm font-extrabold text-[#E8BE68]">ព័ត៌មានលម្អិតរបស់ផ្ទះនេះ (បង្ហាញក្នុងផ្ទាំងលម្អិតរបស់ភ្ញៀវ)</h3>

                <div className="space-y-1.5">
                  <label className="block text-xs text-gray-400">ការពិពណ៌នា</label>
                  <textarea rows={3} value={projectForm.description} onChange={(e) => patchForm({ description: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs text-gray-400">លក្ខណៈបច្ចេកទេសដែលរួមបញ្ចូល (មួយបន្ទាត់មួយមុខ)</label>
                  <textarea rows={4} value={projectForm.specs.join('\n')} onChange={(e) => patchForm({ specs: e.target.value.split('\n') })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">រូបខាងក្នុង + 360° ({projectForm.interiorGallery.length})</span>
                    <button type="button" onClick={() => addRow('interiorGallery', { room: '', url: '' })} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#E8BE68] text-[11px] font-bold flex items-center gap-1 cursor-pointer"><Plus className="w-3 h-3" /> បន្ថែមរូប</button>
                  </div>
                  {projectForm.interiorGallery.map((row, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-[#0B0D11] border border-white/10 flex gap-3">
                      {row.url ? <img src={row.url} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" /> : <div className="w-16 h-16 rounded-lg bg-white/5 shrink-0" />}
                      <div className="flex-1 min-w-0 space-y-2">
                        <input type="text" value={row.room} placeholder="ឈ្មោះបន្ទប់ ឧ. Living Room (បន្ទប់ទទួលភ្ញៀវ)" onChange={(e) => patchRow('interiorGallery', i, { room: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <div className="flex items-center gap-2">
                          <input type="file" accept="image/*"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleImageFileUpload(f, (d) => patchRow('interiorGallery', i, { url: d }), showError, 700);
                            }}
                            className="flex-1 min-w-0 text-[11px] text-gray-300 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[11px] file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer" />
                          <button type="button" onClick={() => delRow('interiorGallery', i)} className="text-red-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer shrink-0">
                            <Trash2 className="w-3 h-3" /> លុប
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">រូបខាងក្រៅ ({projectForm.exteriorViews.length})</span>
                    <button type="button" onClick={() => addRow('exteriorViews', { angle: '', url: '' })} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#E8BE68] text-[11px] font-bold flex items-center gap-1 cursor-pointer"><Plus className="w-3 h-3" /> បន្ថែមរូប</button>
                  </div>
                  {projectForm.exteriorViews.map((row, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-[#0B0D11] border border-white/10 flex gap-3">
                      {row.url ? <img src={row.url} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" /> : <div className="w-16 h-16 rounded-lg bg-white/5 shrink-0" />}
                      <div className="flex-1 min-w-0 space-y-2">
                        <input type="text" value={row.angle} placeholder="ឈ្មោះមុំ ឧ. Front Facade (ផ្នែកខាងមុខ)" onChange={(e) => patchRow('exteriorViews', i, { angle: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <div className="flex items-center gap-2">
                          <input type="file" accept="image/*"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleImageFileUpload(f, (d) => patchRow('exteriorViews', i, { url: d }), showError, 700);
                            }}
                            className="flex-1 min-w-0 text-[11px] text-gray-300 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[11px] file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer" />
                          <button type="button" onClick={() => delRow('exteriorViews', i)} className="text-red-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer shrink-0">
                            <Trash2 className="w-3 h-3" /> លុប
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">បន្ទប់ និងទំហំ — Floor Plan ({projectForm.roomSpecs.length}) <span className="text-gray-400 font-normal">· ផែនទីបង្ហាញតែ ៤ បន្ទប់ដំបូង</span></span>
                    <button type="button" onClick={() => addRow('roomSpecs', { id: '', name: '', khName: '', dimensions: '', area: '', floor: '', details: '' })} className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#E8BE68] text-[11px] font-bold flex items-center gap-1 cursor-pointer"><Plus className="w-3 h-3" /> បន្ថែមបន្ទប់</button>
                  </div>
                  {projectForm.roomSpecs.map((rm, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-[#0B0D11] border border-white/10 space-y-2">
                      <div className="grid sm:grid-cols-2 gap-2">
                        <input type="text" value={rm.khName} placeholder="ឈ្មោះបន្ទប់ (ខ្មែរ)" onChange={(e) => patchRow('roomSpecs', i, { khName: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <input type="text" value={rm.name} placeholder="Room name (English)" onChange={(e) => patchRow('roomSpecs', i, { name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <input type="text" value={rm.dimensions} placeholder="ទំហំ ឧ. 7.5m × 5.8m" onChange={(e) => patchRow('roomSpecs', i, { dimensions: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <input type="text" value={rm.area} placeholder="ផ្ទៃក្រឡា ឧ. 43.5 m²" onChange={(e) => patchRow('roomSpecs', i, { area: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <input type="text" value={rm.floor} placeholder="ជាន់ ឧ. Ground Floor (E0)" onChange={(e) => patchRow('roomSpecs', i, { floor: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                      </div>
                      <textarea rows={2} value={rm.details} placeholder="ការពិពណ៌នាបន្ទប់" onChange={(e) => patchRow('roomSpecs', i, { details: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                      <button type="button" onClick={() => delRow('roomSpecs', i)} className="text-red-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer"><Trash2 className="w-3 h-3" /> លុបបន្ទប់នេះ</button>
                    </div>
                  ))}
                </div>
              </div>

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
                        {p.width} × {p.length} ({p.area}) • {p.floors} ជាន់ • {p.location}
                      </div>
                    </div>
                  </div>
                  <div className="px-4 pb-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleEditClick(p)}
                      className="flex-1 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> កែប្រែ
                    </button>
                    <button
                      type="button"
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

                <div>
                  <label className="flex items-center gap-1.5 text-[11px] text-gray-300 mb-1">
                    <Upload className="w-3.5 h-3.5 text-[#E8BE68]" />
                    <span>Upload រូបភាព Hero Banner</span>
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
                </div>
              </div>
            ))}

            <button
              type="button"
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

        {activeTab === 'services' && (
          <div className="max-w-2xl space-y-5">
            <h2 className="text-2xl font-extrabold text-white">គ្រប់គ្រងបញ្ជីសេវាកម្ម (Services)</h2>

            <form
              onSubmit={handleAddService}
              className="p-5 rounded-2xl bg-[#121722] border border-[#E8BE68]/30 grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">ឈ្មោះសេវាកម្ម (English)</label>
                <input
                  type="text"
                  required
                  value={serviceForm.en}
                  onChange={(e) => setServiceForm({ ...serviceForm, en: e.target.value })}
                  placeholder="e.g. MEP & Solar System"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ឈ្មោះសេវាកម្ម (ភាសាខ្មែរ)</label>
                <input
                  type="text"
                  required
                  value={serviceForm.km}
                  onChange={(e) => setServiceForm({ ...serviceForm, km: e.target.value })}
                  placeholder="ឧ. ប្រព័ន្ធភ្លើង ទឹក និងសូឡា"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> បន្ថែមសេវាកម្មថ្មី
                </button>
              </div>
            </form>

            <div className="space-y-2.5">
              {services.map((srv, idx) => (
                <div
                  key={srv.id}
                  className="p-3.5 rounded-xl bg-[#121722] border border-white/10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center"
                >
                  <input
                    type="text"
                    value={srv.en}
                    onChange={(e) => {
                      const next = [...services];
                      next[idx] = { ...next[idx], en: e.target.value };
                      setServices(next);
                    }}
                    className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={srv.km}
                    onChange={(e) => {
                      const next = [...services];
                      next[idx] = { ...next[idx], km: e.target.value };
                      setServices(next);
                    }}
                    className="sm:col-span-5 px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-[#E8BE68]"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteService(srv.id)}
                    className="sm:col-span-2 py-2 rounded-lg bg-red-500/15 text-red-400 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> លុប
                  </button>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSaveServicesList}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> រក្សាទុកបញ្ជីសេវាកម្ម
            </button>
          </div>
        )}

        {activeTab === 'materials' && (
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-extrabold text-white">គ្រប់គ្រងសម្ភារៈសំណង់ និងការធានា</h2>
              <button type="button" onClick={handleAddMaterial}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#E8BE68] text-xs font-bold flex items-center gap-1.5 cursor-pointer">
                <Plus className="w-3.5 h-3.5" /> បន្ថែមប្រភេទថ្មី
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#121722] border border-[#E8BE68]/30 space-y-2">
              <label className="block text-[11px] text-gray-400">ជ្រើសរើសផ្ទះដែលត្រូវកែសម្រួលសម្ភារៈ</label>
              <select
                value={matTarget}
                onChange={(e) => setMatTarget(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
              >
                <option value="default">ទាំងអស់ (ផ្ទះដែលមិនទាន់កំណត់ផ្ទាល់ខ្លួន)</option>
                {projects.map((pr) => (
                  <option key={pr.id} value={String(pr.id)}>
                    {pr.title}{materialsMap[String(pr.id)] ? ' ✓ កំណត់ផ្ទាល់ខ្លួន' : ''}
                  </option>
                ))}
              </select>
              {matTarget !== 'default' && (
                <div className="flex flex-wrap items-center gap-3 text-[11px]">
                  <span className={materialsMap[matTarget] ? 'text-emerald-400' : 'text-gray-400'}>
                    {materialsMap[matTarget]
                      ? 'ផ្ទះនេះមានសម្ភារៈផ្ទាល់ខ្លួន'
                      : 'ផ្ទះនេះកំពុងប្រើបញ្ជីទូទៅ — ការកែនឹងបង្កើតបញ្ជីផ្ទាល់ខ្លួនដោយចម្លងពីបញ្ជីទូទៅ'}
                  </span>
                  {materialsMap[matTarget] && (
                    <button
                      type="button"
                      onClick={() => confirm('ត្រឡប់ទៅប្រើបញ្ជីទូទៅ?') &&
                        setMaterialsMap((prev) => { const n = { ...prev }; delete n[matTarget]; return n; })}
                      className="text-red-400 hover:underline cursor-pointer"
                    >
                      ត្រឡប់ទៅបញ្ជីទូទៅ
                    </button>
                  )}
                </div>
              )}
            </div>

            {materials.map((mat, idx) => (
              <div key={mat.id} className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#E8BE68]">{idx + 1}. {mat.khCategory}</span>
                  {materials.length > 1 && (
                    <button type="button"
                      onClick={() => confirm('លុបប្រភេទនេះ?') && setMaterials(materials.filter((_, i) => i !== idx))}
                      className="text-xs text-red-400 hover:underline flex items-center gap-1 cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" /> លុប
                    </button>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div><label className="block text-[11px] text-gray-400 mb-1">ប្រភេទ (ខ្មែរ)</label>
                    <input type="text" value={mat.khCategory} onChange={(e) => patchMaterial(idx, { khCategory: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>
                  <div><label className="block text-[11px] text-gray-400 mb-1">ប្រភេទ (English)</label>
                    <input type="text" value={mat.category} onChange={(e) => patchMaterial(idx, { category: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>
                  <div><label className="block text-[11px] text-gray-400 mb-1">ឈ្មោះសម្ភារៈ (ខ្មែរ)</label>
                    <input type="text" value={mat.khItem} onChange={(e) => patchMaterial(idx, { khItem: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>
                  <div><label className="block text-[11px] text-gray-400 mb-1">ឈ្មោះសម្ភារៈ (English)</label>
                    <input type="text" value={mat.item} onChange={(e) => patchMaterial(idx, { item: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>
                  <div><label className="block text-[11px] text-gray-400 mb-1">ស្លាកម៉ាក/ស្តង់ដារ (ខ្មែរ)</label>
                    <input type="text" value={mat.khOrigin} onChange={(e) => patchMaterial(idx, { khOrigin: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>
                  <div><label className="block text-[11px] text-gray-400 mb-1">ស្លាកម៉ាក/ស្តង់ដារ (English)</label>
                    <input type="text" value={mat.origin} onChange={(e) => patchMaterial(idx, { origin: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>
                </div>
                <div><label className="block text-[11px] text-gray-400 mb-1">លក្ខខណ្ឌធានា</label>
                  <input type="text" value={mat.warranty} onChange={(e) => patchMaterial(idx, { warranty: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" /></div>

                <div className="flex items-center gap-3">
                  {mat.image && <img src={mat.image} alt="" className="w-14 h-14 rounded-lg object-cover border border-white/15" />}
                  <div className="flex-1">
                    <label className="flex items-center gap-1.5 text-[11px] text-gray-300 mb-1">
                      <Upload className="w-3.5 h-3.5 text-[#E8BE68]" /> រូបតំណាងប្រភេទ
                    </label>
                    <input type="file" accept="image/*"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) handleImageFileUpload(f, (d) => patchMaterial(idx, { image: d }), showError, 400);
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer" />
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">របស់ក្នុងប្រភេទនេះ ({mat.subItems.length} មុខ)</span>
                    <button type="button"
                      onClick={() => patchMaterial(idx, { subItems: [...mat.subItems, { name: 'ឈ្មោះសម្ភារៈថ្មី', spec: 'ព័ត៌មានលម្អិត', img: '' }] })}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#E8BE68] text-[11px] font-bold flex items-center gap-1 cursor-pointer">
                      <Plus className="w-3 h-3" /> បន្ថែមមុខ
                    </button>
                  </div>
                  {mat.subItems.map((sub, sIdx) => (
                    <div key={sIdx} className="p-3 rounded-xl bg-[#0B0D11] border border-white/10 flex gap-3">
                      {sub.img ? <img src={sub.img} alt="" className="w-16 h-16 rounded-lg object-cover shrink-0" /> : <div className="w-16 h-16 rounded-lg bg-white/5 shrink-0" />}
                      <div className="flex-1 space-y-2 min-w-0">
                        <input type="text" value={sub.name} placeholder="ឈ្មោះ" onChange={(e) => patchSub(idx, sIdx, { name: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <input type="text" value={sub.spec} placeholder="ព័ត៌មានលម្អិត" onChange={(e) => patchSub(idx, sIdx, { spec: e.target.value })} className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white" />
                        <div className="flex items-center gap-2">
                          <input type="file" accept="image/*"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleImageFileUpload(f, (d) => patchSub(idx, sIdx, { img: d }), showError, 600);
                            }}
                            className="flex-1 min-w-0 text-[11px] text-gray-300 file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[11px] file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer" />
                          <button type="button"
                            onClick={() => patchMaterial(idx, { subItems: mat.subItems.filter((_, k) => k !== sIdx) })}
                            className="text-red-400 hover:underline text-[11px] flex items-center gap-1 cursor-pointer shrink-0">
                            <Trash2 className="w-3 h-3" /> លុប
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <button type="button"
              onClick={() => {
                if (writeStorage(STORAGE_KEYS.materials, materialsMap, showError)) showToast('បានរក្សាទុកសម្ភារៈ និងការធានា!');
              }}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-2 cursor-pointer">
              <Save className="w-4 h-4" /> រក្សាទុកសម្ភារៈ
            </button>
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">គ្រប់គ្រងអត្ថបទ Blog</h2>

            <form
              onSubmit={handleSaveBlog}
              className="p-5 rounded-2xl bg-[#121722] border border-[#E8BE68]/30 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div>
                <label className="block text-xs text-gray-400 mb-1">ប្រភេទអត្ថបទ</label>
                <input
                  type="text"
                  value={blogForm.category}
                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">កាលបរិច្ឆេទ</label>
                <input
                  type="text"
                  value={blogForm.date}
                  onChange={(e) => setBlogForm({ ...blogForm, date: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំណងជើង (English)</label>
                <input
                  type="text"
                  required
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំណងជើង (ខ្មែរ)</label>
                <input
                  type="text"
                  required
                  value={blogForm.khTitle}
                  onChange={(e) => setBlogForm({ ...blogForm, khTitle: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs text-gray-400 mb-1">សេចក្តីសង្ខេប</label>
                <textarea
                  rows={2}
                  required
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="flex items-center gap-1.5 text-xs text-gray-300 mb-1">
                  <Upload className="w-3.5 h-3.5 text-[#E8BE68]" />
                  <span>Upload រូបភាពអត្ថបទ</span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      handleImageFileUpload(
                        file,
                        (dataUrl) => setBlogForm({ ...blogForm, image: dataUrl }),
                        showError
                      );
                    }
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-gray-300 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#E8BE68] file:text-black cursor-pointer"
                />
              </div>
              <div className="sm:col-span-2 flex gap-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-1.5 cursor-pointer"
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
                    className="px-4 py-2.5 rounded-xl bg-white/10 text-xs font-bold cursor-pointer"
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
                  className="rounded-2xl bg-[#121722] border border-white/10 overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <img src={b.image} alt={b.title} className="w-full h-36 object-cover" />
                    <div className="p-4">
                      <div className="text-[11px] text-[#E8BE68] font-bold">
                        {b.category} • {b.date}
                      </div>
                      <h3 className="text-sm font-extrabold text-white mt-1">{b.khTitle}</h3>
                      <p className="text-xs text-gray-400 mt-1">{b.excerpt}</p>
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
                      className="flex-1 py-2 rounded-lg bg-white/10 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> កែប្រែ
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBlog(b.id)}
                      className="px-3 py-2 rounded-lg bg-red-500/15 text-red-400 text-xs font-bold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'about' && (
          <div className="max-w-3xl space-y-5">
            <h2 className="text-2xl font-extrabold text-white">គ្រប់គ្រងមាតិកាទំព័រអំពីយើង (About Us)</h2>

            <div className="p-5 rounded-2xl bg-[#121722] border border-white/10 space-y-3">
              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំណងជើងធំ (English)</label>
                <input
                  type="text"
                  value={aboutData.heroHeadline}
                  onChange={(e) => setAboutData({ ...aboutData, heroHeadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">ចំណងជើងធំ (ភាសាខ្មែរ)</label>
                <input
                  type="text"
                  value={aboutData.heroKhHeadline}
                  onChange={(e) => setAboutData({ ...aboutData, heroKhHeadline: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">អំពីក្រុមហ៊ុន (Company Overview)</label>
                <textarea
                  rows={3}
                  value={aboutData.overviewKm}
                  onChange={(e) => setAboutData({ ...aboutData, overviewKm: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">បេសកកម្ម (Our Mission)</label>
                  <textarea
                    rows={3}
                    value={aboutData.missionKm}
                    onChange={(e) => setAboutData({ ...aboutData, missionKm: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1">ចក្ខុវិស័យ (Our Vision)</label>
                  <textarea
                    rows={3}
                    value={aboutData.visionKm}
                    onChange={(e) => setAboutData({ ...aboutData, visionKm: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Completed Projects</label>
                  <input
                    type="text"
                    value={aboutData.statCompleted}
                    onChange={(e) => setAboutData({ ...aboutData, statCompleted: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-[#E8BE68] font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Professional Team</label>
                  <input
                    type="text"
                    value={aboutData.statTeam}
                    onChange={(e) => setAboutData({ ...aboutData, statTeam: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-[#E8BE68] font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Years Experience</label>
                  <input
                    type="text"
                    value={aboutData.statExperience}
                    onChange={(e) => setAboutData({ ...aboutData, statExperience: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-[#E8BE68] font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Client Satisfaction</label>
                  <input
                    type="text"
                    value={aboutData.statSatisfaction}
                    onChange={(e) => setAboutData({ ...aboutData, statSatisfaction: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-[#E8BE68] font-bold"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (writeStorage(STORAGE_KEYS.about, aboutData, showError)) {
                    showToast('បានរក្សាទុកទិន្នន័យទំព័រអំពីយើង!');
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> រក្សាទុកទំព័រអំពីយើង
              </button>
            </div>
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
                          type="button"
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
                type="button"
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
                  type="button"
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
                type="button"
                onClick={() => {
                  if (!newAdminPassword.trim()) return;
                  api('/password', 'PUT', { password: newAdminPassword.trim() })
                    .then(() => { setNewAdminPassword(''); showToast('បានប្តូរលេខសម្ងាត់ Admin រួចរាល់!'); })
                    .catch((e) => showError(e.message));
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