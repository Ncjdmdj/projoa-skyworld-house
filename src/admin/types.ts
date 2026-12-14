import type { Gal, Ext, Room } from '../projectDetails';

import heroLuxuryPoolVillaImg from '../assets/images/hero_luxury_pool_villa_1797182397724.jpg';
import heroTwilightVillaImg from '../assets/images/hero_twilight_villa_1797179274139.jpg';
import heroCourtyardVillaImg from '../assets/images/hero_courtyard_villa_1797179274846.jpg';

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
  password: 'skyworld_admin_password',
  customers: 'skyworld_admin_customers',
  employees: 'skyworld_admin_employees',
  finance: 'skyworld_admin_finance',
  documents: 'skyworld_admin_documents',
  notifications: 'skyworld_admin_notifications'
};

export interface ProjectItem {
  id: number;
  tag: string;
  title: string;
  khTitle: string;
  price: number;
  width: string;
  length: string;
  area: string;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  location: string;
  image: string;
  manager?: string;
  status?: 'In Progress' | 'Completed' | 'Planning' | 'On Hold';
  progress?: number;
  endDate?: string;
  description?: string;
  specs?: string[];
  interiorGallery?: Gal[];
  exteriorViews?: Ext[];
  roomSpecs?: Room[];
}

export interface QuoteItem {
  id: number;
  client_name: string;
  phone: string;
  project_type: string;
  budget_usd: number;
  location: string;
  status: string;
  date?: string;
  notes?: string;
}

export interface CustomerRecord {
  id: number;
  name: string;
  phone: string;
  email: string;
  location: string;
  projectName: string;
  totalBudget: number;
  status: 'Active' | 'Lead' | 'Completed';
  joinedDate: string;
  notes?: string;
}

export type TeamLevel = 'Manager' | 'Staff';
export type AccountRole = 'admin' | 'manager' | 'staff';

export interface AuthUser {
  id: string;
  username: string;
  name: string;
  role: AccountRole;
  department?: string;
}

export interface SystemUser {
  id: string;
  username: string;
  name: string;
  role: 'manager' | 'staff';
  department?: string;
  active: boolean;
  createdAt?: string;
}

export interface EmployeeRecord {
  id: number;
  name: string;
  positionLevel?: TeamLevel;
  role: string;
  department: 'Management' | 'Architecture' | 'Engineering' | 'Site Supervision' | 'Finance & Admin';
  phone: string;
  email?: string;
  assignedProject: string;
  salaryUsd: number;
  status: 'Active' | 'On Site' | 'On Leave';
  joinedDate: string;
  accountUsername?: string;
  accountRole?: 'manager' | 'staff';
}

export function getEmployeeLevel(emp: Pick<EmployeeRecord, 'positionLevel' | 'role'>): TeamLevel {
  if (emp.positionLevel === 'Manager' || emp.positionLevel === 'Staff') {
    return emp.positionLevel;
  }
  const r = String(emp.role || '').toLowerCase();
  if (r.includes('manager') || r.includes('lead') || r.includes('director') || r.includes('head')) {
    return 'Manager';
  }
  return 'Staff';
}

export interface FinanceRecord {
  id: number;
  reference: string;
  title: string;
  category: 'Project Payment' | 'Materials' | 'Labor & Subcontractors' | 'Equipment' | 'Design Fee';
  type: 'Income' | 'Expense';
  projectName: string;
  amountUsd: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string;
}

export interface DocumentRecord {
  id: number;
  title: string;
  category: 'Blueprints' | 'Contracts' | 'Permits' | 'PDF Reports';
  projectName: string;
  fileName: string;
  fileSizeKb: number;
  uploadedBy: string;
  date: string;
  dataUrl?: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  message: string;
  category: 'Requests' | 'Finance' | 'Projects' | 'System';
  timeLabel: string;
  read: boolean;
}

export const DEFAULT_PROJECTS: ProjectItem[] = [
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
    image: '/service-1.jpg',
    manager: 'Sokha Chan',
    status: 'In Progress',
    progress: 85,
    endDate: '2027-02-28'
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
    image: '/service-2.jpg',
    manager: 'Visal Kem',
    status: 'In Progress',
    progress: 65,
    endDate: '2027-04-15'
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
    image: '/service-3.jpg',
    manager: 'Dara Heng',
    status: 'In Progress',
    progress: 48,
    endDate: '2027-06-10'
  }
];

export const DEFAULT_QUOTES: QuoteItem[] = [
  {
    id: 101,
    client_name: 'Sophea Rith',
    phone: '+855 96 247 7484',
    project_type: 'Modern Villa',
    budget_usd: 120000,
    location: 'Chroy Changvar, Phnom Penh',
    status: 'Pending',
    date: '2026-12-08'
  },
  {
    id: 102,
    client_name: 'Dara Pich',
    phone: '+855 96 442 719',
    project_type: 'Family House',
    budget_usd: 85000,
    location: 'Sen Sok, Phnom Penh',
    status: 'Contacted',
    date: '2026-12-05'
  },
  {
    id: 103,
    client_name: 'Maly Sok',
    phone: '+855 12 889 321',
    project_type: 'Modern House',
    budget_usd: 68000,
    location: 'Toul Kork, Phnom Penh',
    status: 'Approved',
    date: '2026-11-28'
  }
];

export const DEFAULT_CUSTOMERS: CustomerRecord[] = [
  {
    id: 201,
    name: 'លោក ហេង សុភា (Heng Sophea)',
    phone: '+855 96 247 7484',
    email: 'sophea.heng@example.com',
    location: 'Chroy Changvar, Phnom Penh',
    projectName: 'Modern Villa',
    totalBudget: 120000,
    status: 'Active',
    joinedDate: '2026-08-14',
    notes: 'វីឡា ២ ជាន់ មានអាងហែលទឹក និងប្រព័ន្ធសូឡា'
  },
  {
    id: 202,
    name: 'អ្នកស្រី លឹម ដាលីន (Lim Dalin)',
    phone: '+855 12 654 321',
    email: 'dalin.lim@example.com',
    location: 'Sen Sok, Phnom Penh',
    projectName: 'Family House',
    totalBudget: 85000,
    status: 'Active',
    joinedDate: '2026-09-20',
    notes: 'កំពុងបញ្ចប់ការរៀបចំប្រព័ន្ធភ្លើង និងពិដាន'
  },
  {
    id: 203,
    name: 'លោក រតនា វិបុល (Rathana Vibol)',
    phone: '+855 77 332 910',
    email: 'vibol.r@example.com',
    location: 'Chbar Ampov, Phnom Penh',
    projectName: 'Modern House',
    totalBudget: 65000,
    status: 'Lead',
    joinedDate: '2026-11-12',
    notes: 'រង់ចាំអនុម័តប្លង់ 3D ចុងក្រោយ'
  },
  {
    id: 204,
    name: 'អ្នកស្រី ចន្ទ្រា សុខ (Chantra Sok)',
    phone: '+855 89 412 500',
    email: 'chantra.sok@example.com',
    location: 'Boeng Keng Kang, Phnom Penh',
    projectName: 'Luxury Renovation',
    totalBudget: 48000,
    status: 'Completed',
    joinedDate: '2026-04-02',
    notes: 'ប្រគល់សោរួចរាល់ ១០០%'
  }
];

export const DEFAULT_EMPLOYEES: EmployeeRecord[] = [
  {
    id: 301,
    name: 'ចាន់ សុខា (Sokha Chan)',
    positionLevel: 'Manager',
    role: 'Project Director & Lead Architect',
    department: 'Management',
    phone: '+855 12 901 201',
    email: 'sokha.chan@skyworld.com',
    assignedProject: 'Modern Villa',
    salaryUsd: 1950,
    status: 'Active',
    joinedDate: '2023-03-10'
  },
  {
    id: 302,
    name: 'កែម វិសាល (Visal Kem)',
    positionLevel: 'Manager',
    role: 'Engineering & Site Manager',
    department: 'Engineering',
    phone: '+855 96 512 889',
    email: 'visal.kem@skyworld.com',
    assignedProject: 'Family House',
    salaryUsd: 1750,
    status: 'On Site',
    joinedDate: '2023-07-18'
  },
  {
    id: 303,
    name: 'ហេង តារា (Dara Heng)',
    positionLevel: 'Staff',
    role: 'Site Construction Supervisor',
    department: 'Site Supervision',
    phone: '+855 77 204 511',
    email: 'dara.heng@skyworld.com',
    assignedProject: 'Modern House',
    salaryUsd: 1200,
    status: 'On Site',
    joinedDate: '2024-01-15'
  },
  {
    id: 304,
    name: 'សុខ ម៉ាលី (Maly Sok)',
    positionLevel: 'Staff',
    role: 'Quantity Surveyor & Finance Staff',
    department: 'Finance & Admin',
    phone: '+855 10 882 340',
    email: 'maly.sok@skyworld.com',
    assignedProject: 'All Projects',
    salaryUsd: 1350,
    status: 'Active',
    joinedDate: '2024-05-01'
  },
  {
    id: 305,
    name: 'ភុំ វិចិត្រ (Vichetr Phum)',
    positionLevel: 'Staff',
    role: '3D BIM & Interior Designer',
    department: 'Architecture',
    phone: '+855 88 712 409',
    email: 'vichetr.phum@skyworld.com',
    assignedProject: 'Modern Villa',
    salaryUsd: 1150,
    status: 'Active',
    joinedDate: '2024-09-12'
  }
];

export const DEFAULT_FINANCE: FinanceRecord[] = [
  {
    id: 401,
    reference: 'INV-2026-041',
    title: 'ដំណាក់កាលទូទាត់ទី ៣ (ការងារដំបូល និងជញ្ជាំង)',
    category: 'Project Payment',
    type: 'Income',
    projectName: 'Modern Villa',
    amountUsd: 42000,
    status: 'Paid',
    date: '2026-12-02'
  },
  {
    id: 402,
    reference: 'EXP-2026-118',
    title: 'បញ្ជាទិញដែកសំណង់ និងស៊ីម៉ង់ត៍ SCG',
    category: 'Materials',
    type: 'Expense',
    projectName: 'Family House',
    amountUsd: 14800,
    status: 'Paid',
    date: '2026-12-04'
  },
  {
    id: 403,
    reference: 'INV-2026-042',
    title: 'ដំណាក់កាលទូទាត់ទី ២ (គ្រោងបេតុងជាន់ទី ២)',
    category: 'Project Payment',
    type: 'Income',
    projectName: 'Family House',
    amountUsd: 28500,
    status: 'Pending',
    date: '2026-12-08'
  },
  {
    id: 404,
    reference: 'EXP-2026-119',
    title: 'ប្រាក់ឈ្នួលក្រុមជាង និងប្រព័ន្ធ MEP',
    category: 'Labor & Subcontractors',
    type: 'Expense',
    projectName: 'Modern Villa',
    amountUsd: 9600,
    status: 'Paid',
    date: '2026-12-09'
  },
  {
    id: 405,
    reference: 'INV-2026-043',
    title: 'កម្រៃរចនាប្លង់ 3D BIM & ស្ថាបត្យកម្ម',
    category: 'Design Fee',
    type: 'Income',
    projectName: 'Modern House',
    amountUsd: 6500,
    status: 'Overdue',
    date: '2026-11-28'
  }
];

export const DEFAULT_DOCUMENTS: DocumentRecord[] = [
  {
    id: 501,
    title: 'ប្លង់ស្ថាបត្យកម្ម Modern Villa (320 m²)',
    category: 'Blueprints',
    projectName: 'Modern Villa',
    fileName: 'modern-villa-floorplan-v3.pdf',
    fileSizeKb: 2450,
    uploadedBy: 'Sokha Chan',
    date: '2026-11-18'
  },
  {
    id: 502,
    title: 'កិច្ចសន្យាសាងសង់ Turnkey Contract #SW-101',
    category: 'Contracts',
    projectName: 'Modern Villa',
    fileName: 'contract-sw-101-signed.pdf',
    fileSizeKb: 1180,
    uploadedBy: 'Maly Sok',
    date: '2026-10-05'
  },
  {
    id: 503,
    title: 'លិខិតអនុញ្ញាតសាងសង់ (Construction Permit)',
    category: 'Permits',
    projectName: 'Family House',
    fileName: 'permit-sensok-2026.pdf',
    fileSizeKb: 890,
    uploadedBy: 'Visal Kem',
    date: '2026-11-02'
  },
  {
    id: 504,
    title: 'របាយការណ៍វាយតម្លៃថវិកា BOQ Q4 2026',
    category: 'PDF Reports',
    projectName: 'Modern House',
    fileName: 'boq-q4-2026-report.pdf',
    fileSizeKb: 640,
    uploadedBy: 'Maly Sok',
    date: '2026-12-06'
  }
];

export const DEFAULT_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 601,
    title: 'សំណើសម្រង់តម្លៃថ្មី (New Request)',
    message: 'Sophea Rith បានស្នើសុំសម្រង់តម្លៃសម្រាប់ Modern Villa ($120,000) នៅជ្រោយចង្វារ។',
    category: 'Requests',
    timeLabel: '15m ago',
    read: false
  },
  {
    id: 602,
    title: 'វិក្កយបត្រហួសកាលកំណត់ (Overdue Invoice)',
    message: 'INV-2026-043 ($6,500) សម្រាប់គម្រោង Modern House ហួសកាលបរិច្ឆេទទូទាត់។',
    category: 'Finance',
    timeLabel: '2h ago',
    read: false
  },
  {
    id: 603,
    title: 'វឌ្ឍនភាពគម្រោងឈានដល់ 85%',
    message: 'វិស្វករ Sokha Chan បានរាយការណ៍ថាគម្រោង Modern Villa សម្រេចបាន 85% ហើយ។',
    category: 'Projects',
    timeLabel: 'Yesterday',
    read: true
  },
  {
    id: 604,
    title: 'ប្លង់ PDF ថ្មីត្រូវបានផ្ទុកឡើង',
    message: 'BOQ Q4 2026 Report ត្រូវបានបញ្ចូលទៅក្នុងប្រព័ន្ធឯកសារ។',
    category: 'System',
    timeLabel: '3d ago',
    read: true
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
    image: '/assets/aistudio/ChatGPT_Image_Dec_14__2026__09_12_26_PM_b4f3675b.png'
  },
  {
    id: 2,
    eyebrow: 'TRUSTED ACROSS CAMBODIA',
    khEyebrow: 'ទទួលបានទំនុកចិត្តទូទាំងប្រទេសកម្ពុជា',
    titleMain: 'Smart Family',
    khTitleMain: 'គេហដ្ឋានគ្រួសារ',
    titleHighlight: 'Residences',
    khTitleHighlight: 'ទាន់សម័យ',
    khmerSub: 'សាងសង់ដោយវិស្វករជំនាញ និងធានាគុណភាពខ្ពស់',
    tagline: 'On-Time Delivery • Transparent Budget • 24/7 Support',
    khTagline: 'ប្រគល់ជូនទាន់ពេលវេលា • តម្លៃច្បាស់លាស់ • គាំទ្រ 24/7',
    image: heroTwilightVillaImg
  },
  {
    id: 3,
    eyebrow: 'ARCHITECTURAL EXCELLENCE',
    khEyebrow: 'ឧត្តមភាពនៃស្ថាបត្យកម្មទំនើប',
    titleMain: 'Luxury Modern',
    khTitleMain: 'វីឡាទំនើប',
    titleHighlight: 'Villas',
    khTitleHighlight: 'ប្រណីតឥតខ្ចោះ',
    khmerSub: 'រចនាបថទំនើប សំណង់រឹងមាំ ប្រណីតភាពឥតខ្ចោះ',
    tagline: '3D BIM Visualization • Turnkey Construction • Phnom Penh',
    khTagline: 'បង្ហាញគំរូ 3D • សាងសង់រួចរាល់ ១០០% • រាជធានីភ្នំពេញ',
    image: heroCourtyardVillaImg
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
    image: '/service-3.jpg'
  },
  {
    id: 2,
    category: '3D BIM Architecture',
    date: 'Nov 24, 2026',
    title: 'Why 3D House Walkthroughs Save 18% on Renovation & Material Waste',
    khTitle: 'ហេតុអ្វីការមើលគំរូផ្ទះ 3D មុនសាងសង់ ជួយសន្សំសំចៃថវិកាបានរហូតដល់ ១៨%',
    excerpt:
      'Discover how Skyworld Cambodia uses real-time Three.js and BIM modeling so homeowners experience every room before pouring concrete.',
    image: '/service-4.jpg'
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
