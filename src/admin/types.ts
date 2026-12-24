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
  notifications: 'skyworld_admin_notifications',
  projectLedgers: 'skyworld_admin_project_ledgers',
  materialInventory: 'skyworld_admin_material_inventory',
  houses: 'skyworld_admin_houses',
  contracts: 'skyworld_admin_contracts',
  contractPayments: 'skyworld_admin_contract_payments',
  constructionExpenses: 'skyworld_admin_construction_expenses',
  constructionTasks: 'skyworld_admin_construction_tasks',
  contractReports: 'skyworld_admin_contract_reports',
  reportReceipts: 'skyworld_admin_report_receipts'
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

export type QuoteStageStatus = 'មិនទាន់ធ្វើ' | 'កំពុងធ្វើ' | 'រួចរាល់';

export interface QuoteProgressStage {
  id: string;
  name: string;
  enName?: string;
  status: QuoteStageStatus;
  note?: string;
}

export function buildDefaultQuoteStages(): QuoteProgressStage[] {
  return [
    { id: 'design', name: 'ការរចនាប្លង់ & វាស់វែងដី', enName: 'Design & Site Survey', status: 'មិនទាន់ធ្វើ' },
    { id: 'contract', name: 'ចុះកិច្ចសន្យា & កក់ប្រាក់', enName: 'Contract & Deposit', status: 'មិនទាន់ធ្វើ' },
    { id: 'foundation', name: 'គ្រឹះ & បេតុងក្រោមដី', enName: 'Foundation & Footing', status: 'មិនទាន់ធ្វើ' },
    { id: 'structure', name: 'គ្រឿងបង្គុំបេតុង សសរ & ធ្នឹម', enName: 'Structure, Columns & Beams', status: 'មិនទាន់ធ្វើ' },
    { id: 'walls_roof', name: 'រៀបឥដ្ឋ ជញ្ជាំង & ដំបូល', enName: 'Brickwork, Walls & Roof', status: 'មិនទាន់ធ្វើ' },
    { id: 'mep', name: 'តបណ្តាញទឹក-ភ្លើង (MEP)', enName: 'Plumbing & Electrical', status: 'មិនទាន់ធ្វើ' },
    { id: 'finishing', name: 'បូក បៀក ការ៉ូ & លាបថ្នាំ', enName: 'Plastering, Tiles & Painting', status: 'មិនទាន់ធ្វើ' },
    { id: 'handover', name: 'ប្រគល់ផ្ទះ & ពិនិត្យចុងក្រោយ', enName: 'Final Inspection & Handover', status: 'មិនទាន់ធ្វើ' }
  ];
}

export interface QuoteItem {
  id: number;
  trackingCode?: string;
  client_name: string;
  phone: string;
  project_type: string;
  budget_usd: number;
  location: string;
  status: string;
  date?: string;
  notes?: string;
  progressNote?: string;
  linkedHouseCode?: string;
  stages?: QuoteProgressStage[];
}

export interface CustomerRecord {
  id: number;
  customerCode?: string;
  name: string;
  khName?: string;
  enName?: string;
  gender?: 'ប្រុស' | 'ស្រី' | '';
  dob?: string;
  idNumber?: string;
  phone: string;
  email: string;
  location: string;
  houseStreet?: string;
  village?: string;
  commune?: string;
  district?: string;
  province?: string;
  projectName: string;
  totalBudget: number;
  customerType?: string;
  salesperson?: string;
  reportStatus?: 'សកម្ម' | 'អសកម្ម' | 'ផ្ទៃក្នុង';
  contractCount?: number;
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

export interface ProjectPaymentItem {
  id: number;
  receiptNo: string;
  paymentType: 'Deposit' | 'Installment' | 'Final Payment';
  label: string;
  amountUsd: number;
  date: string;
  method: 'Cash' | 'ABA Bank' | 'ACLEDA' | 'Wing' | 'Bank Transfer';
  receivedBy: string;
  notes?: string;
}

export type ProjectExpenseCategory = 'Labor' | 'Transport' | 'Machinery' | 'Other';

export interface ProjectExpenseItem {
  id: number;
  category: ProjectExpenseCategory;
  title: string;
  amountUsd: number;
  date: string;
  notes?: string;
}

export interface ProjectFinancialLedger {
  id: number;
  projectCode: string;
  projectName: string;
  customerName: string;
  customerPhone: string;
  location: string;
  contractPriceUsd: number;
  startDate: string;
  payments: ProjectPaymentItem[];
  expenses: ProjectExpenseItem[];
}

export interface MaterialStockMovement {
  id: number;
  type: 'In' | 'Out';
  qty: number;
  unitPriceUsd?: number;
  totalCostUsd?: number;
  supplierName?: string;
  date: string;
  notes?: string;
}

export interface MaterialInventoryItem {
  id: number;
  projectId: number;
  name: string;
  unit: string;
  purchasedQty: number;
  usedQty: number;
  minAlertQty: number;
  unitPriceUsd: number;
  totalCostUsd: number;
  supplierName: string;
  supplierPhone?: string;
  lastPurchaseDate: string;
  movements?: MaterialStockMovement[];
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
    trackingCode: 'SW-2026-1001',
    client_name: 'Sophea Rith',
    phone: '+855 96 247 7484',
    project_type: 'Modern Villa',
    budget_usd: 120000,
    location: 'Chroy Changvar, Phnom Penh',
    status: 'Pending',
    date: '2026-12-08',
    progressNote: 'ក្រុមវិស្វករកំពុងពិនិត្យទីតាំង និងរៀបចំប្លង់គំរូដំបូង។',
    stages: [
      { id: 'design', name: 'ការរចនាប្លង់ & វាស់វែងដី', enName: 'Design & Site Survey', status: 'កំពុងធ្វើ' },
      { id: 'contract', name: 'ចុះកិច្ចសន្យា & កក់ប្រាក់', enName: 'Contract & Deposit', status: 'មិនទាន់ធ្វើ' },
      { id: 'foundation', name: 'គ្រឹះ & បេតុងក្រោមដី', enName: 'Foundation & Footing', status: 'មិនទាន់ធ្វើ' },
      { id: 'structure', name: 'គ្រឿងបង្គុំបេតុង សសរ & ធ្នឹម', enName: 'Structure, Columns & Beams', status: 'មិនទាន់ធ្វើ' },
      { id: 'walls_roof', name: 'រៀបឥដ្ឋ ជញ្ជាំង & ដំបូល', enName: 'Brickwork, Walls & Roof', status: 'មិនទាន់ធ្វើ' },
      { id: 'mep', name: 'តបណ្តាញទឹក-ភ្លើង (MEP)', enName: 'Plumbing & Electrical', status: 'មិនទាន់ធ្វើ' },
      { id: 'finishing', name: 'បូក បៀក ការ៉ូ & លាបថ្នាំ', enName: 'Plastering, Tiles & Painting', status: 'មិនទាន់ធ្វើ' },
      { id: 'handover', name: 'ប្រគល់ផ្ទះ & ពិនិត្យចុងក្រោយ', enName: 'Final Inspection & Handover', status: 'មិនទាន់ធ្វើ' }
    ]
  },
  {
    id: 102,
    trackingCode: 'SW-2026-1002',
    client_name: 'Dara Pich',
    phone: '+855 96 442 719',
    project_type: 'Family House',
    budget_usd: 85000,
    location: 'Sen Sok, Phnom Penh',
    status: 'Contacted',
    date: '2026-12-05',
    progressNote: 'បានវាស់វែងដីរួចរាល់ កំពុងរៀបចំកិច្ចសន្យាសាងសង់។',
    stages: [
      { id: 'design', name: 'ការរចនាប្លង់ & វាស់វែងដី', enName: 'Design & Site Survey', status: 'រួចរាល់' },
      { id: 'contract', name: 'ចុះកិច្ចសន្យា & កក់ប្រាក់', enName: 'Contract & Deposit', status: 'កំពុងធ្វើ' },
      { id: 'foundation', name: 'គ្រឹះ & បេតុងក្រោមដី', enName: 'Foundation & Footing', status: 'មិនទាន់ធ្វើ' },
      { id: 'structure', name: 'គ្រឿងបង្គុំបេតុង សសរ & ធ្នឹម', enName: 'Structure, Columns & Beams', status: 'មិនទាន់ធ្វើ' },
      { id: 'walls_roof', name: 'រៀបឥដ្ឋ ជញ្ជាំង & ដំបូល', enName: 'Brickwork, Walls & Roof', status: 'មិនទាន់ធ្វើ' },
      { id: 'mep', name: 'តបណ្តាញទឹក-ភ្លើង (MEP)', enName: 'Plumbing & Electrical', status: 'មិនទាន់ធ្វើ' },
      { id: 'finishing', name: 'បូក បៀក ការ៉ូ & លាបថ្នាំ', enName: 'Plastering, Tiles & Painting', status: 'មិនទាន់ធ្វើ' },
      { id: 'handover', name: 'ប្រគល់ផ្ទះ & ពិនិត្យចុងក្រោយ', enName: 'Final Inspection & Handover', status: 'មិនទាន់ធ្វើ' }
    ]
  },
  {
    id: 103,
    trackingCode: 'SW-2026-1003',
    client_name: 'Maly Sok',
    phone: '+855 12 889 321',
    project_type: 'Modern House',
    budget_usd: 68000,
    location: 'Toul Kork, Phnom Penh',
    status: 'Approved',
    date: '2026-11-28',
    progressNote: 'ការងារគ្រឹះ និងសសរបេតុងរួចរាល់ហើយ កំពុងរៀបឥដ្ឋជញ្ជាំង។',
    stages: [
      { id: 'design', name: 'ការរចនាប្លង់ & វាស់វែងដី', enName: 'Design & Site Survey', status: 'រួចរាល់' },
      { id: 'contract', name: 'ចុះកិច្ចសន្យា & កក់ប្រាក់', enName: 'Contract & Deposit', status: 'រួចរាល់' },
      { id: 'foundation', name: 'គ្រឹះ & បេតុងក្រោមដី', enName: 'Foundation & Footing', status: 'រួចរាល់' },
      { id: 'structure', name: 'គ្រឿងបង្គុំបេតុង សសរ & ធ្នឹម', enName: 'Structure, Columns & Beams', status: 'រួចរាល់' },
      { id: 'walls_roof', name: 'រៀបឥដ្ឋ ជញ្ជាំង & ដំបូល', enName: 'Brickwork, Walls & Roof', status: 'កំពុងធ្វើ' },
      { id: 'mep', name: 'តបណ្តាញទឹក-ភ្លើង (MEP)', enName: 'Plumbing & Electrical', status: 'មិនទាន់ធ្វើ' },
      { id: 'finishing', name: 'បូក បៀក ការ៉ូ & លាបថ្នាំ', enName: 'Plastering, Tiles & Painting', status: 'មិនទាន់ធ្វើ' },
      { id: 'handover', name: 'ប្រគល់ផ្ទះ & ពិនិត្យចុងក្រោយ', enName: 'Final Inspection & Handover', status: 'មិនទាន់ធ្វើ' }
    ]
  }
];

export const DEFAULT_CUSTOMERS: CustomerRecord[] = [
  {
    id: 201,
    customerCode: 'CUS-0001',
    name: 'លោក ហេង សុភា (Heng Sophea)',
    khName: 'លោក ហេង សុភា',
    enName: 'Heng Sophea',
    gender: 'ប្រុស',
    dob: '1988-04-12',
    idNumber: '010845231',
    phone: '+855 96 247 7484',
    email: 'sophea.heng@example.com',
    location: 'Chroy Changvar, Phnom Penh',
    houseStreet: 'ផ្ទះ 12A ផ្លូវជាតិលេខ ៦A',
    village: 'ព្រែកលៀប',
    commune: 'ព្រែកលៀប',
    district: 'ជ្រោយចង្វារ',
    province: 'ភ្នំពេញ',
    projectName: 'Modern Villa',
    totalBudget: 120000,
    customerType: 'អ្នកទិញ',
    salesperson: 'អ៊ុក សារុន',
    reportStatus: 'សកម្ម',
    contractCount: 1,
    status: 'Active',
    joinedDate: '2026-08-14',
    notes: 'វីឡា ២ ជាន់ មានអាងហែលទឹក និងប្រព័ន្ធសូឡា'
  },
  {
    id: 202,
    customerCode: 'CUS-0002',
    name: 'អ្នកស្រី លឹម ដាលីន (Lim Dalin)',
    khName: 'អ្នកស្រី លឹម ដាលីន',
    enName: 'Lim Dalin',
    gender: 'ស្រី',
    dob: '1991-09-23',
    idNumber: '020912445',
    phone: '+855 12 654 321',
    email: 'dalin.lim@example.com',
    location: 'Sen Sok, Phnom Penh',
    houseStreet: 'ផ្ទះ 83E0 ផ្លូវ ១៩២៨',
    village: 'ភ្នំពេញថ្មី',
    commune: 'ភ្នំពេញថ្មី',
    district: 'សែនសុខ',
    province: 'ភ្នំពេញ',
    projectName: 'Family House',
    totalBudget: 85000,
    customerType: 'អ្នកទិញ',
    salesperson: 'អ៊ុក សារុន',
    reportStatus: 'សកម្ម',
    contractCount: 1,
    status: 'Active',
    joinedDate: '2026-09-20',
    notes: 'កំពុងបញ្ចប់ការរៀបចំប្រព័ន្ធភ្លើង និងពិដាន'
  },
  {
    id: 203,
    customerCode: 'CUS-0003',
    name: 'លោក រតនា វិបុល (Rathana Vibol)',
    khName: 'លោក រតនា វិបុល',
    enName: 'Rathana Vibol',
    gender: 'ប្រុស',
    dob: '1993-04-05',
    idNumber: '030621291',
    phone: '+855 77 332 910',
    email: 'vibol.r@example.com',
    location: 'Chbar Ampov, Phnom Penh',
    houseStreet: 'ផ្លូវ ១២ម៉ែត្រ',
    village: 'ព្រែកប្រា',
    commune: 'ព្រែកប្រា',
    district: 'ច្បារអំពៅ',
    province: 'ភ្នំពេញ',
    projectName: 'Modern House',
    totalBudget: 65000,
    customerType: 'អ្នកលក់',
    salesperson: 'ម៉ី សាវុធ',
    reportStatus: 'ផ្ទៃក្នុង',
    contractCount: 1,
    status: 'Lead',
    joinedDate: '2026-11-12',
    notes: 'រង់ចាំអនុម័តប្លង់ 3D ចុងក្រោយ'
  },
  {
    id: 204,
    customerCode: 'CUS-0004',
    name: 'អ្នកស្រី ចន្ទ្រា សុខ (Chantra Sok)',
    khName: 'អ្នកស្រី ចន្ទ្រា សុខ',
    enName: 'Chantra Sok',
    gender: 'ស្រី',
    dob: '1986-11-18',
    idNumber: '011203890',
    phone: '+855 89 412 500',
    email: 'chantra.sok@example.com',
    location: 'Boeng Keng Kang, Phnom Penh',
    houseStreet: 'ផ្ទះ 45 ផ្លូវ ៣១០',
    village: '៧',
    commune: 'បឹងកេងកង១',
    district: 'បឹងកេងកង',
    province: 'ភ្នំពេញ',
    projectName: 'Luxury Renovation',
    totalBudget: 48000,
    customerType: 'VIP',
    salesperson: 'អ៊ុក សារុន',
    reportStatus: 'អសកម្ម',
    contractCount: 1,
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

export const DEFAULT_PROJECT_LEDGERS: ProjectFinancialLedger[] = [
  {
    id: 1,
    projectCode: 'Construction Project #001',
    projectName: 'សាងសង់ផ្ទះគម្រោង #001 (Modern Villa)',
    customerName: 'លោក ហេង សុភា (Heng Sophea)',
    customerPhone: '+855 96 247 7484',
    location: 'Chroy Changvar, Phnom Penh',
    contractPriceUsd: 80000,
    startDate: '2026-10-15',
    payments: [
      {
        id: 1001,
        receiptNo: 'RCP-001-01',
        paymentType: 'Deposit',
        label: 'ប្រាក់កក់ (Deposit)',
        amountUsd: 10000,
        date: '2026-10-15',
        method: 'ABA Bank',
        receivedBy: 'Skyworld Admin',
        notes: 'ប្រាក់កក់ចុះកិច្ចសន្យាសាងសង់ផ្ទះ'
      },
      {
        id: 1002,
        receiptNo: 'RCP-001-02',
        paymentType: 'Installment',
        label: 'បង់លើកទី 2',
        amountUsd: 20000,
        date: '2026-11-22',
        method: 'Bank Transfer',
        receivedBy: 'Maly Sok',
        notes: 'ទូទាត់ដំណាក់កាលគ្រឹះ និងគ្រោងបេតុង'
      }
    ],
    expenses: [
      {
        id: 2001,
        category: 'Labor',
        title: 'ប្រាក់ខែកម្មករ និងជាងសំណង់ (គ្រឹះ & គ្រោងអគារ)',
        amountUsd: 12500,
        date: '2026-11-30',
        notes: 'ក្រុមជាង ១៤ នាក់'
      },
      {
        id: 2002,
        category: 'Transport',
        title: 'ថ្លៃដឹកជញ្ជូនសម្ភារៈ និងដីបំពេញ',
        amountUsd: 1800,
        date: '2026-11-18',
        notes: 'ដឹកជញ្ជូនចំនួន ៣៥ ជើង'
      },
      {
        id: 2003,
        category: 'Machinery',
        title: 'ថ្លៃជួលម៉ាស៊ីនបូមបេតុង និងអេស្កាវ៉ាទ័រ',
        amountUsd: 3200,
        date: '2026-11-05',
        notes: 'ជីកគ្រឹះ និងចាក់ប្លង់សេ'
      },
      {
        id: 2004,
        category: 'Other',
        title: 'ចំណាយផ្សេងៗ (ភ្លើង ទឹក និងសុវត្ថិភាពការដ្ឋាន)',
        amountUsd: 1100,
        date: '2026-12-01',
        notes: 'សម្ភារៈសុវត្ថិភាព និងរដ្ឋបាលការដ្ឋាន'
      }
    ]
  },
  {
    id: 2,
    projectCode: 'Construction Project #002',
    projectName: 'សាងសង់ផ្ទះគ្រួសារ #002 (Family House)',
    customerName: 'អ្នកស្រី លឹម ដាលីន (Lim Dalin)',
    customerPhone: '+855 12 654 321',
    location: 'Sen Sok, Phnom Penh',
    contractPriceUsd: 85000,
    startDate: '2026-09-20',
    payments: [
      {
        id: 1003,
        receiptNo: 'RCP-002-01',
        paymentType: 'Deposit',
        label: 'ប្រាក់កក់ (Deposit)',
        amountUsd: 15000,
        date: '2026-09-20',
        method: 'ACLEDA',
        receivedBy: 'Skyworld Admin',
        notes: 'ប្រាក់កក់ចាប់ផ្តើមគម្រោង'
      },
      {
        id: 1004,
        receiptNo: 'RCP-002-02',
        paymentType: 'Installment',
        label: 'បង់លើកទី 2',
        amountUsd: 30000,
        date: '2026-11-10',
        method: 'ABA Bank',
        receivedBy: 'Maly Sok',
        notes: 'បញ្ចប់ជាន់ទី ១ និងទី ២'
      }
    ],
    expenses: [
      {
        id: 2005,
        category: 'Labor',
        title: 'ប្រាក់ខែកម្មករ និងប្រព័ន្ធទឹកភ្លើង MEP',
        amountUsd: 14200,
        date: '2026-11-28'
      },
      {
        id: 2006,
        category: 'Transport',
        title: 'ថ្លៃដឹកជញ្ជូនសម្ភារៈសំណង់',
        amountUsd: 1550,
        date: '2026-11-14'
      },
      {
        id: 2007,
        category: 'Machinery',
        title: 'ថ្លៃម៉ាស៊ីនកាត់ និងម៉ាស៊ីនលាយបេតុង',
        amountUsd: 2100,
        date: '2026-10-25'
      },
      {
        id: 2008,
        category: 'Other',
        title: 'ចំណាយផ្សេងៗការដ្ឋាន',
        amountUsd: 950,
        date: '2026-11-30'
      }
    ]
  }
];

export const DEFAULT_MATERIAL_INVENTORY: MaterialInventoryItem[] = [
  {
    id: 3001,
    projectId: 1,
    name: 'ស៊ីម៉ង់ត៍ (Cement)',
    unit: 'បាវ',
    purchasedQty: 500,
    usedQty: 430,
    minAlertQty: 80,
    unitPriceUsd: 7,
    totalCostUsd: 3500,
    supplierName: 'SCG Cambodia Supply',
    supplierPhone: '+855 23 881 222',
    lastPurchaseDate: '2026-11-25',
    movements: [
      {
        id: 4001,
        type: 'In',
        qty: 500,
        unitPriceUsd: 7,
        totalCostUsd: 3500,
        supplierName: 'SCG Cambodia Supply',
        date: '2026-11-10',
        notes: 'ទិញចូលឃ្លាំងការដ្ឋាន #001'
      },
      {
        id: 4002,
        type: 'Out',
        qty: 430,
        date: '2026-12-02',
        notes: 'ប្រើប្រាស់ចាក់គ្រឹះ សសរ និងរៀបឥដ្ឋ'
      }
    ]
  },
  {
    id: 3002,
    projectId: 1,
    name: 'ដែក (Steel Rebar)',
    unit: 'តោន',
    purchasedQty: 5,
    usedQty: 2.5,
    minAlertQty: 1,
    unitPriceUsd: 800,
    totalCostUsd: 4000,
    supplierName: 'Vattanac Steel Co., Ltd',
    supplierPhone: '+855 12 778 900',
    lastPurchaseDate: '2026-11-12',
    movements: [
      {
        id: 4003,
        type: 'In',
        qty: 5,
        unitPriceUsd: 800,
        totalCostUsd: 4000,
        supplierName: 'Vattanac Steel Co., Ltd',
        date: '2026-11-12',
        notes: 'ដែកសរសៃ V-Steel 12mm-16mm'
      },
      {
        id: 4004,
        type: 'Out',
        qty: 2.5,
        date: '2026-11-29',
        notes: 'ចងដែកគ្រឹះ និងសសរជាន់ផ្ទាល់ដី'
      }
    ]
  },
  {
    id: 3003,
    projectId: 1,
    name: 'ឥដ្ឋ (Bricks)',
    unit: 'ដុំ',
    purchasedQty: 10000,
    usedQty: 4500,
    minAlertQty: 1500,
    unitPriceUsd: 0.15,
    totalCostUsd: 1500,
    supplierName: 'Kandal Brick Kiln',
    supplierPhone: '+855 77 450 118',
    lastPurchaseDate: '2026-11-15',
    movements: [
      {
        id: 4005,
        type: 'In',
        qty: 10000,
        unitPriceUsd: 0.15,
        totalCostUsd: 1500,
        supplierName: 'Kandal Brick Kiln',
        date: '2026-11-15',
        notes: 'ឥដ្ឋប្រហោងគុណភាពលេខ ១'
      },
      {
        id: 4006,
        type: 'Out',
        qty: 4500,
        date: '2026-12-03',
        notes: 'រៀបជញ្ជាំងជាន់ផ្ទាល់ដី'
      }
    ]
  },
  {
    id: 3004,
    projectId: 1,
    name: 'ខ្សាច់ (Sand)',
    unit: 'ឡាន',
    purchasedQty: 20,
    usedQty: 17,
    minAlertQty: 4,
    unitPriceUsd: 40,
    totalCostUsd: 800,
    supplierName: 'Mekong Sand & Gravel',
    supplierPhone: '+855 89 312 667',
    lastPurchaseDate: '2026-11-20',
    movements: [
      {
        id: 4007,
        type: 'In',
        qty: 20,
        unitPriceUsd: 40,
        totalCostUsd: 800,
        supplierName: 'Mekong Sand & Gravel',
        date: '2026-11-20',
        notes: 'ខ្សាច់បូក និងខ្សាច់ចាក់បេតុង'
      },
      {
        id: 4008,
        type: 'Out',
        qty: 17,
        date: '2026-12-04',
        notes: 'ប្រើសម្រាប់លាយបេតុង និងបូកជញ្ជាំង'
      }
    ]
  },
  {
    id: 3005,
    projectId: 1,
    name: 'ក្រួស (Gravel)',
    unit: 'ឡាន',
    purchasedQty: 15,
    usedQty: 7,
    minAlertQty: 3,
    unitPriceUsd: 40,
    totalCostUsd: 600,
    supplierName: 'Kampot Quarry Supply',
    supplierPhone: '+855 96 551 904',
    lastPurchaseDate: '2026-11-14',
    movements: [
      {
        id: 4009,
        type: 'In',
        qty: 15,
        unitPriceUsd: 40,
        totalCostUsd: 600,
        supplierName: 'Kampot Quarry Supply',
        date: '2026-11-14',
        notes: 'ថ្ម 1x2 សម្រាប់ចាក់បេតុង'
      },
      {
        id: 4010,
        type: 'Out',
        qty: 7,
        date: '2026-11-28',
        notes: 'ចាក់គ្រឹះ និងធ្នឹម'
      }
    ]
  },
  {
    id: 3006,
    projectId: 2,
    name: 'ស៊ីម៉ង់ត៍ (Cement)',
    unit: 'បាវ',
    purchasedQty: 420,
    usedQty: 260,
    minAlertQty: 60,
    unitPriceUsd: 7,
    totalCostUsd: 2940,
    supplierName: 'SCG Cambodia Supply',
    supplierPhone: '+855 23 881 222',
    lastPurchaseDate: '2026-11-18'
  },
  {
    id: 3007,
    projectId: 2,
    name: 'ដែក (Steel Rebar)',
    unit: 'តោន',
    purchasedQty: 4,
    usedQty: 2.2,
    minAlertQty: 1,
    unitPriceUsd: 800,
    totalCostUsd: 3200,
    supplierName: 'Vattanac Steel Co., Ltd',
    supplierPhone: '+855 12 778 900',
    lastPurchaseDate: '2026-11-12'
  }
];

DEFAULT_PROJECT_LEDGERS.push({
  id: 3,
  projectCode: 'Construction Project #003',
  projectName: 'ផ្ទះម៉ូតទំនើប ស៊ីវិល័យ #003 (Modern House)',
  customerName: 'លោក រតនា វិបុល (Rathana Vibol)',
  customerPhone: '+855 77 332 910',
  location: 'Chbar Ampov, Phnom Penh',
  contractPriceUsd: 65000,
  startDate: '2026-11-12',
  payments: [
    {
      id: 1005,
      receiptNo: 'RCP-003-01',
      paymentType: 'Deposit',
      label: 'ប្រាក់កក់ (Deposit)',
      amountUsd: 10000,
      date: '2026-11-12',
      method: 'ABA Bank',
      receivedBy: 'Skyworld Admin',
      notes: 'ប្រាក់កក់ចុះកិច្ចសន្យាផ្ទះម៉ូតទំនើប'
    }
  ],
  expenses: [
    {
      id: 2009,
      category: 'Labor',
      title: 'ប្រាក់ខែកម្មករ និងការងារគ្រឹះ',
      amountUsd: 7800,
      date: '2026-11-28'
    },
    {
      id: 2010,
      category: 'Transport',
      title: 'ថ្លៃដឹកជញ្ជូនសម្ភារៈ',
      amountUsd: 950,
      date: '2026-11-20'
    },
    {
      id: 2011,
      category: 'Machinery',
      title: 'ថ្លៃជួលម៉ាស៊ីន',
      amountUsd: 1400,
      date: '2026-11-16'
    },
    {
      id: 2012,
      category: 'Other',
      title: 'ចំណាយផ្សេងៗ',
      amountUsd: 650,
      date: '2026-11-29'
    }
  ]
});

DEFAULT_MATERIAL_INVENTORY.push(
  {
    id: 3008,
    projectId: 3,
    name: 'ស៊ីម៉ង់ត៍ (Cement)',
    unit: 'បាវ',
    purchasedQty: 320,
    usedQty: 140,
    minAlertQty: 50,
    unitPriceUsd: 7,
    totalCostUsd: 2240,
    supplierName: 'SCG Cambodia Supply',
    supplierPhone: '+855 23 881 222',
    lastPurchaseDate: '2026-11-18'
  },
  {
    id: 3009,
    projectId: 3,
    name: 'ដែក (Steel Rebar)',
    unit: 'តោន',
    purchasedQty: 3.5,
    usedQty: 1.5,
    minAlertQty: 1,
    unitPriceUsd: 800,
    totalCostUsd: 2800,
    supplierName: 'Vattanac Steel Co., Ltd',
    supplierPhone: '+855 12 778 900',
    lastPurchaseDate: '2026-11-16'
  },
  {
    id: 3010,
    projectId: 3,
    name: 'ឥដ្ឋ (Bricks)',
    unit: 'ដុំ',
    purchasedQty: 7000,
    usedQty: 2500,
    minAlertQty: 1200,
    unitPriceUsd: 0.15,
    totalCostUsd: 1050,
    supplierName: 'Kandal Brick Kiln',
    supplierPhone: '+855 77 450 118',
    lastPurchaseDate: '2026-11-20'
  }
);

export function buildDefaultLedgerForProject(
  p: ProjectItem,
  index = 0
): ProjectFinancialLedger {
  const num = String(index + 1).padStart(3, '0');
  return {
    id: p.id,
    projectCode: `House #${num}`,
    projectName: p.khTitle ? `${p.title} (${p.khTitle})` : p.title,
    customerName: p.manager ? `ម្ចាស់ផ្ទះ · ${p.title}` : `អតិថិជន ${p.title}`,
    customerPhone: '+855 12 000 000',
    location: p.location || 'Phnom Penh',
    contractPriceUsd: Number(p.price) || 80000,
    startDate: new Date().toISOString().slice(0, 10),
    payments: [],
    expenses: []
  };
}

export function mergeLedgersWithProjects(
  projects: ProjectItem[],
  ledgers: ProjectFinancialLedger[]
): ProjectFinancialLedger[] {
  const byId = new Map<number, ProjectFinancialLedger>(ledgers.map((l) => [l.id, l]));
  const result: ProjectFinancialLedger[] = [];
  projects.forEach((p, idx) => {
    const existing = byId.get(p.id);
    if (existing) {
      result.push(existing);
      byId.delete(p.id);
    } else {
      result.push(buildDefaultLedgerForProject(p, idx));
    }
  });
  for (const extra of byId.values()) {
    result.push(extra);
  }
  return result;
}

/* ============================================================================
   CONSTRUCTION WORKBOOK SYSTEM (Construction.xlsx Web Equivalent)
   ============================================================================ */

export type HouseBuildStatus =
  | 'មិនទាន់សាងសង់'
  | 'កំពុងសាងសង់'
  | 'សាងសង់រួច'
  | 'ប្រគល់សោររួច';

export type HouseSaleStatus = 'ទំនេរ' | 'កក់ប្រាក់' | 'បានលក់';

export interface HouseUnitRecord {
  id: number;
  houseCode: string; // Unique e.g. HSE-0001
  houseName: string;
  houseType: string; // វីឡាទោល, វីឡាភ្លោះ, ផ្ទះល្វែង, ផ្ទះអាជីវកម្ម
  zone: string; // តំបន់ / ប្លុក
  street: string; // ផ្លូវ
  lotNo: string; // លេខឡូត៍ / ផ្ទះ
  landSize: string; // e.g. 10m x 20m
  houseSize: string; // e.g. 8m x 14m
  areaSqm: number; // m²
  floors: number;
  bedrooms: number;
  bathrooms: number;
  ratePerSqm: number; // $/m²
  estimatedBuildCost: number; // Auto = areaSqm * ratePerSqm
  sellingPriceUsd: number;
  siteEngineer: string;
  buildStatus: HouseBuildStatus;
  saleStatus: HouseSaleStatus;
  progressPct: number;
  startDate: string;
  targetEndDate: string;
  notes?: string;
}

export type ContractStatus = 'កំពុងដំណើរការ' | 'បង់ផ្តាច់រួច' | 'បោះបង់';

export interface ContractRecord {
  id: number;
  contractCode: string; // Unique e.g. CTR-0001
  contractDate: string;
  customerCode: string; // Links to CustomerRecord.customerCode (CUS-xxxx)
  houseCode: string; // Links to HouseUnitRecord.houseCode (HSE-xxxx)
  contractPriceUsd: number;
  discountUsd: number;
  depositUsd: number;
  installmentMonths: number;
  salesperson: string;
  status: ContractStatus;
  notes?: string;
}

export type ContractPaymentType =
  | 'ប្រាក់កក់ (Deposit)'
  | 'បង់តាមដំណាក់កាល (Installment)'
  | 'បង់ផ្តាច់ (Final Payment)';

export interface ContractPaymentRecord {
  id: number;
  receiptNo: string; // Unique e.g. RCP-0001
  paymentDate: string;
  contractCode: string; // Links to ContractRecord.contractCode (CTR-xxxx)
  paymentType: ContractPaymentType;
  installmentNo: number;
  amountUsd: number;
  method: 'ABA Bank' | 'ACLEDA' | 'Wing' | 'Cash' | 'Bank Transfer';
  receivedBy: string;
  notes?: string;
}

export type ConstructionExpenseCat =
  | 'សម្ភារៈ (Materials)'
  | 'ពលកម្ម/ជាង (Labor)'
  | 'ដឹកជញ្ជូន (Transport)'
  | 'គ្រឿងចក្រ/ម៉ាស៊ីន (Machinery)'
  | 'រដ្ឋបាល/ផ្សេងៗ (Other)';

export interface ConstructionExpenseRecord {
  id: number;
  expenseCode: string; // Unique e.g. EXP-0001
  date: string;
  houseCode: string; // Links to HouseUnitRecord.houseCode (HSE-xxxx)
  category: ConstructionExpenseCat;
  description: string;
  qty: number;
  unit: string;
  unitPriceUsd: number;
  vendorOrWorker: string;
  paidStatus: 'បានទូទាត់' | 'ជំពាក់';
  notes?: string;
}

export type ConstructionTaskStatus = 'មិនទាន់ធ្វើ' | 'កំពុងធ្វើ' | 'រួចរាល់';

export interface ConstructionTaskRecord {
  id: number;
  taskCode: string; // Unique e.g. TSK-0001
  houseCode: string; // Links to HouseUnitRecord.houseCode
  phaseName: string;
  assignedTeam: string;
  budgetUsd: number;
  actualCostUsd: number;
  completionPct: number;
  status: ConstructionTaskStatus;
  dueDate: string;
  notes?: string;
}

export const DEFAULT_HOUSES: HouseUnitRecord[] = [
  {
    id: 5001,
    houseCode: 'HSE-0001',
    houseName: 'វីឡាទំនើបប្រណីត (Modern Villa)',
    houseType: 'វីឡាទោល',
    zone: 'Zone A',
    street: 'ផ្លូវ ១២ម៉ែត្រ',
    lotNo: 'A-01',
    landSize: '12m x 22m',
    houseSize: '10m x 16m',
    areaSqm: 320,
    floors: 2,
    bedrooms: 4,
    bathrooms: 5,
    ratePerSqm: 260,
    estimatedBuildCost: 83200,
    sellingPriceUsd: 120000,
    siteEngineer: 'ចាន់ សុខា (Sokha Chan)',
    buildStatus: 'កំពុងសាងសង់',
    saleStatus: 'បានលក់',
    progressPct: 78,
    startDate: '2026-08-14',
    targetEndDate: '2027-02-28',
    notes: 'វីឡា ២ ជាន់ មានអាងហែលទឹក និងប្រព័ន្ធសូឡា'
  },
  {
    id: 5002,
    houseCode: 'HSE-0002',
    houseName: 'ផ្ទះគ្រួសារទាន់សម័យ (Family House)',
    houseType: 'វីឡាភ្លោះ',
    zone: 'Zone A',
    street: 'ផ្លូវ ១០ម៉ែត្រ',
    lotNo: 'A-02',
    landSize: '10m x 20m',
    houseSize: '8m x 15m',
    areaSqm: 240,
    floors: 2,
    bedrooms: 3,
    bathrooms: 4,
    ratePerSqm: 240,
    estimatedBuildCost: 57600,
    sellingPriceUsd: 85000,
    siteEngineer: 'កែម វិសាល (Visal Kem)',
    buildStatus: 'កំពុងសាងសង់',
    saleStatus: 'បានលក់',
    progressPct: 65,
    startDate: '2026-09-20',
    targetEndDate: '2027-04-15',
    notes: 'កំពុងរៀបចំប្រព័ន្ធភ្លើង និងពិដាន'
  },
  {
    id: 5003,
    houseCode: 'HSE-0003',
    houseName: 'ផ្ទះម៉ូតទំនើប ស៊ីវិល័យ (Modern House)',
    houseType: 'ផ្ទះល្វែង',
    zone: 'Zone B',
    street: 'ផ្លូវ ៨ម៉ែត្រ',
    lotNo: 'B-05',
    landSize: '5m x 20m',
    houseSize: '4.5m x 14m',
    areaSqm: 185,
    floors: 2,
    bedrooms: 3,
    bathrooms: 3,
    ratePerSqm: 230,
    estimatedBuildCost: 42550,
    sellingPriceUsd: 65000,
    siteEngineer: 'ហេង តារា (Dara Heng)',
    buildStatus: 'កំពុងសាងសង់',
    saleStatus: 'កក់ប្រាក់',
    progressPct: 40,
    startDate: '2026-11-12',
    targetEndDate: '2027-06-30',
    notes: 'កំពុងចាក់ប្លង់សេជាន់ទី១'
  },
  {
    id: 5004,
    houseCode: 'HSE-0004',
    houseName: 'ផ្ទះអាជីវកម្មទំនើប (Shop House)',
    houseType: 'ផ្ទះអាជីវកម្ម',
    zone: 'Zone C',
    street: 'ផ្លូវមេ ១៦ម៉ែត្រ',
    lotNo: 'C-01',
    landSize: '4.5m x 22m',
    houseSize: '4.5m x 16m',
    areaSqm: 216,
    floors: 3,
    bedrooms: 4,
    bathrooms: 4,
    ratePerSqm: 225,
    estimatedBuildCost: 48600,
    sellingPriceUsd: 78000,
    siteEngineer: 'ចាន់ សុខា (Sokha Chan)',
    buildStatus: 'សាងសង់រួច',
    saleStatus: 'ទំនេរ',
    progressPct: 100,
    startDate: '2026-03-01',
    targetEndDate: '2026-11-30',
    notes: 'រួចរាល់ ១០០% ត្រៀមលក់ និងប្រគល់សោរ'
  }
];

export const DEFAULT_CONTRACTS: ContractRecord[] = [
  {
    id: 6001,
    contractCode: 'CTR-0001',
    contractDate: '2026-08-14',
    customerCode: 'CUS-0001',
    houseCode: 'HSE-0001',
    contractPriceUsd: 120000,
    discountUsd: 2000,
    depositUsd: 20000,
    installmentMonths: 12,
    salesperson: 'អ៊ុក សារុន',
    status: 'កំពុងដំណើរការ',
    notes: 'បង់ដំណាក់កាលតាមវឌ្ឍនភាពសាងសង់ ១២ ខែ'
  },
  {
    id: 6002,
    contractCode: 'CTR-0002',
    contractDate: '2026-09-20',
    customerCode: 'CUS-0002',
    houseCode: 'HSE-0002',
    contractPriceUsd: 85000,
    discountUsd: 0,
    depositUsd: 15000,
    installmentMonths: 10,
    salesperson: 'អ៊ុក សារុន',
    status: 'កំពុងដំណើរការ',
    notes: 'កិច្ចសន្យាសាងសង់ និងប្រគល់ផ្ទះគ្រួសារ'
  },
  {
    id: 6003,
    contractCode: 'CTR-0003',
    contractDate: '2026-11-12',
    customerCode: 'CUS-0003',
    houseCode: 'HSE-0003',
    contractPriceUsd: 65000,
    discountUsd: 1000,
    depositUsd: 10000,
    installmentMonths: 8,
    salesperson: 'ម៉ី សាវុធ',
    status: 'កំពុងដំណើរការ',
    notes: 'ប្រាក់កក់ដំបូង $10,000'
  }
];

export const DEFAULT_CONTRACT_PAYMENTS: ContractPaymentRecord[] = [
  {
    id: 7001,
    receiptNo: 'RCP-0001',
    paymentDate: '2026-08-14',
    contractCode: 'CTR-0001',
    paymentType: 'ប្រាក់កក់ (Deposit)',
    installmentNo: 1,
    amountUsd: 20000,
    method: 'ABA Bank',
    receivedBy: 'សុខ ម៉ាលី',
    notes: 'ប្រាក់កក់ចុះកិច្ចសន្យា HSE-0001'
  },
  {
    id: 7002,
    receiptNo: 'RCP-0002',
    paymentDate: '2026-10-15',
    contractCode: 'CTR-0001',
    paymentType: 'បង់តាមដំណាក់កាល (Installment)',
    installmentNo: 2,
    amountUsd: 25000,
    method: 'ABA Bank',
    receivedBy: 'សុខ ម៉ាលី',
    notes: 'ទូទាត់ដំណាក់កាលបញ្ចប់គ្រោងបេតុង'
  },
  {
    id: 7003,
    receiptNo: 'RCP-0003',
    paymentDate: '2026-09-20',
    contractCode: 'CTR-0002',
    paymentType: 'ប្រាក់កក់ (Deposit)',
    installmentNo: 1,
    amountUsd: 15000,
    method: 'ACLEDA',
    receivedBy: 'Skyworld Admin',
    notes: 'ប្រាក់កក់ចុះកិច្ចសន្យា HSE-0002'
  },
  {
    id: 7004,
    receiptNo: 'RCP-0004',
    paymentDate: '2026-11-10',
    contractCode: 'CTR-0002',
    paymentType: 'បង់តាមដំណាក់កាល (Installment)',
    installmentNo: 2,
    amountUsd: 20000,
    method: 'Bank Transfer',
    receivedBy: 'សុខ ម៉ាលី',
    notes: 'ទូទាត់ដំណាក់កាលដំបូល និងជញ្ជាំង'
  },
  {
    id: 7005,
    receiptNo: 'RCP-0005',
    paymentDate: '2026-11-12',
    contractCode: 'CTR-0003',
    paymentType: 'ប្រាក់កក់ (Deposit)',
    installmentNo: 1,
    amountUsd: 10000,
    method: 'ABA Bank',
    receivedBy: 'Skyworld Admin',
    notes: 'ប្រាក់កក់ដំបូង HSE-0003'
  }
];

export const DEFAULT_CONSTRUCTION_EXPENSES: ConstructionExpenseRecord[] = [
  {
    id: 8001,
    expenseCode: 'EXP-0001',
    date: '2026-08-20',
    houseCode: 'HSE-0001',
    category: 'សម្ភារៈ (Materials)',
    description: 'ស៊ីម៉ង់ត៍ និងដែកសរសៃគ្រឹះ',
    qty: 1,
    unit: 'កញ្ចប់',
    unitPriceUsd: 18500,
    vendorOrWorker: 'SCG & Vattanac Steel',
    paidStatus: 'បានទូទាត់',
    notes: 'សម្ភារៈជំហានទី ១'
  },
  {
    id: 8002,
    expenseCode: 'EXP-0002',
    date: '2026-09-30',
    houseCode: 'HSE-0001',
    category: 'ពលកម្ម/ជាង (Labor)',
    description: 'ថ្លៃឈ្នួលជាងសំណង់គ្រោងអគារ',
    qty: 14,
    unit: 'នាក់/ខែ',
    unitPriceUsd: 950,
    vendorOrWorker: 'ក្រុមជាង លោក តារា',
    paidStatus: 'បានទូទាត់',
    notes: 'ទូទាត់រួច'
  },
  {
    id: 8003,
    expenseCode: 'EXP-0003',
    date: '2026-10-05',
    houseCode: 'HSE-0001',
    category: 'គ្រឿងចក្រ/ម៉ាស៊ីន (Machinery)',
    description: 'ជួលអេស្កាវ៉ាទ័រ និងឡានបូមបេតុង',
    qty: 4,
    unit: 'ថ្ងៃ',
    unitPriceUsd: 800,
    vendorOrWorker: 'Phnom Penh Heavy Rent',
    paidStatus: 'បានទូទាត់'
  },
  {
    id: 8004,
    expenseCode: 'EXP-0004',
    date: '2026-09-25',
    houseCode: 'HSE-0002',
    category: 'សម្ភារៈ (Materials)',
    description: 'សម្ភារៈគ្រឹះ ឥដ្ឋ ខ្សាច់ ថ្ម',
    qty: 1,
    unit: 'កញ្ចប់',
    unitPriceUsd: 14200,
    vendorOrWorker: 'Kandal Material Co.',
    paidStatus: 'បានទូទាត់'
  },
  {
    id: 8005,
    expenseCode: 'EXP-0005',
    date: '2026-10-28',
    houseCode: 'HSE-0002',
    category: 'ពលកម្ម/ជាង (Labor)',
    description: 'ប្រាក់ឈ្នួលជាងរៀបឥដ្ឋ និងដំបូល',
    qty: 10,
    unit: 'នាក់/ខែ',
    unitPriceUsd: 900,
    vendorOrWorker: 'ក្រុមជាង លោក វិសាល',
    paidStatus: 'បានទូទាត់'
  },
  {
    id: 8006,
    expenseCode: 'EXP-0006',
    date: '2026-11-18',
    houseCode: 'HSE-0003',
    category: 'សម្ភារៈ (Materials)',
    description: 'ដែក ខ្សាច់ និងបេតុងលាយស្រេច',
    qty: 1,
    unit: 'កញ្ចប់',
    unitPriceUsd: 11200,
    vendorOrWorker: 'CPAC Concrete',
    paidStatus: 'បានទូទាត់'
  },
  {
    id: 8007,
    expenseCode: 'EXP-0007',
    date: '2026-11-29',
    houseCode: 'HSE-0003',
    category: 'ដឹកជញ្ជូន (Transport)',
    description: 'ដឹកជញ្ជូនដី និងសម្ភារៈចូលការដ្ឋាន',
    qty: 18,
    unit: 'ជើង',
    unitPriceUsd: 55,
    vendorOrWorker: 'ក្រុមដឹកជញ្ជូន ប៊ុនធឿន',
    paidStatus: 'បានទូទាត់'
  },
  {
    id: 8008,
    expenseCode: 'EXP-0008',
    date: '2026-10-15',
    houseCode: 'HSE-0004',
    category: 'សម្ភារៈ (Materials)',
    description: 'សម្ភារៈសាងសង់ និងតុបតែងបញ្ចប់ទាំងស្រុង',
    qty: 1,
    unit: 'គម្រោង',
    unitPriceUsd: 44800,
    vendorOrWorker: 'Skyworld Procurement',
    paidStatus: 'បានទូទាត់'
  }
];

export const DEFAULT_CONSTRUCTION_TASKS: ConstructionTaskRecord[] = [
  {
    id: 9001,
    taskCode: 'TSK-0001',
    houseCode: 'HSE-0001',
    phaseName: '១. ការងារគ្រឹះ និងបុកគ្រឹះ',
    assignedTeam: 'ក្រុមជាង លោក តារា',
    budgetUsd: 18000,
    actualCostUsd: 17500,
    completionPct: 100,
    status: 'រួចរាល់',
    dueDate: '2026-09-15'
  },
  {
    id: 9002,
    taskCode: 'TSK-0002',
    houseCode: 'HSE-0001',
    phaseName: '២. ការងារគ្រោងបេតុង (សសរ-ធ្នឹម-ប្លង់សេ)',
    assignedTeam: 'ក្រុមជាង លោក តារា',
    budgetUsd: 24000,
    actualCostUsd: 23200,
    completionPct: 100,
    status: 'រួចរាល់',
    dueDate: '2026-10-30'
  },
  {
    id: 9003,
    taskCode: 'TSK-0003',
    houseCode: 'HSE-0001',
    phaseName: '៣. ការងាររៀបឥដ្ឋ និងបូកជញ្ជាំង',
    assignedTeam: 'ក្រុមជាង សុផល',
    budgetUsd: 14000,
    actualCostUsd: 12800,
    completionPct: 90,
    status: 'កំពុងធ្វើ',
    dueDate: '2026-12-20'
  },
  {
    id: 9004,
    taskCode: 'TSK-0004',
    houseCode: 'HSE-0001',
    phaseName: '៤. ការងារដំបូល ពិដាន និងទឹក-ភ្លើង (MEP)',
    assignedTeam: 'ក្រុមវិស្វករ MEP',
    budgetUsd: 16000,
    actualCostUsd: 8400,
    completionPct: 50,
    status: 'កំពុងធ្វើ',
    dueDate: '2027-01-25'
  },
  {
    id: 9005,
    taskCode: 'TSK-0005',
    houseCode: 'HSE-0002',
    phaseName: '១. ការងារគ្រឹះ និងគ្រោងបេតុង',
    assignedTeam: 'ក្រុមជាង លោក វិសាល',
    budgetUsd: 26000,
    actualCostUsd: 24500,
    completionPct: 100,
    status: 'រួចរាល់',
    dueDate: '2026-10-30'
  },
  {
    id: 9006,
    taskCode: 'TSK-0006',
    houseCode: 'HSE-0002',
    phaseName: '២. ការងាររៀបឥដ្ឋ ដំបូល និងតុបតែង',
    assignedTeam: 'ក្រុមជាង លោក វិសាល',
    budgetUsd: 22000,
    actualCostUsd: 13500,
    completionPct: 60,
    status: 'កំពុងធ្វើ',
    dueDate: '2027-02-15'
  }
];

export function buildStandardTasksForHouse(
  houseCode: string,
  estimatedBuildCost: number,
  existingTasks: ConstructionTaskRecord[]
): ConstructionTaskRecord[] {
  const phases = [
    { name: '១. ការងារគ្រឹះ និងបុកគ្រឹះ', weight: 0.2 },
    { name: '២. ការងារគ្រោងបេតុង (សសរ-ធ្នឹម-ប្លង់សេ)', weight: 0.28 },
    { name: '៣. ការងាររៀបឥដ្ឋ និងបូកជញ្ជាំង', weight: 0.16 },
    { name: '៤. ការងារដំបូល និងពិដាន', weight: 0.12 },
    { name: '៥. ការងារទឹក និងអគ្គិសនី (MEP)', weight: 0.12 },
    { name: '៦. ការងារការ៉ូ ទ្វារ បង្អួច និងលាបថ្នាំ', weight: 0.12 }
  ];
  let maxNum = 0;
  for (const t of existingTasks) {
    const m = String(t.taskCode || '').match(/TSK-(\d+)/i);
    if (m) maxNum = Math.max(maxNum, Number(m[1]) || 0);
  }
  const baseId = Date.now();
  return phases.map((ph, idx) => ({
    id: baseId + idx,
    taskCode: `TSK-${String(Math.max(maxNum + idx + 1, existingTasks.length + idx + 1)).padStart(4, '0')}`,
    houseCode,
    phaseName: ph.name,
    assignedTeam: 'ក្រុមជាងការដ្ឋាន',
    budgetUsd: Math.round(Number(estimatedBuildCost || 0) * ph.weight),
    actualCostUsd: 0,
    completionPct: 0,
    status: 'មិនទាន់ធ្វើ',
    dueDate: new Date(Date.now() + (idx + 1) * 30 * 86400000).toISOString().slice(0, 10)
  }));
}

export function computeContractMetrics(
  contract: ContractRecord,
  payments: ContractPaymentRecord[],
  customers: CustomerRecord[],
  houses: HouseUnitRecord[]
) {
  const netPriceUsd = Math.max(
    0,
    Number(contract.contractPriceUsd || 0) - Number(contract.discountUsd || 0)
  );
  const totalPaidUsd = payments
    .filter((p) => p.contractCode === contract.contractCode)
    .reduce((sum, p) => sum + Number(p.amountUsd || 0), 0);
  const remainingUsd = Math.max(0, netPriceUsd - totalPaidUsd);
  const paidPct = netPriceUsd > 0 ? Math.min(100, Math.round((totalPaidUsd / netPriceUsd) * 1000) / 10) : 0;
  const months = Math.max(1, Number(contract.installmentMonths || 1));
  const monthlyInstallmentUsd = Math.max(
    0,
    Math.round(((netPriceUsd - Number(contract.depositUsd || 0)) / months) * 100) / 100
  );
  const customer = customers.find((c) => c.customerCode === contract.customerCode);
  const house = houses.find((h) => h.houseCode === contract.houseCode);
  return {
    netPriceUsd,
    totalPaidUsd,
    remainingUsd,
    paidPct,
    monthlyInstallmentUsd,
    customer,
    house
  };
}

export function computeCustomerContractSummary(
  customerCode: string | undefined,
  contracts: ContractRecord[],
  payments: ContractPaymentRecord[]
) {
  if (!customerCode) {
    return { contractCount: 0, totalContractValueUsd: 0, totalPaidUsd: 0, remainingUsd: 0 };
  }
  const activeContracts = contracts.filter(
    (c) => c.customerCode === customerCode && c.status !== 'បោះបង់'
  );
  const contractCodes = new Set(activeContracts.map((c) => c.contractCode));
  const totalContractValueUsd = activeContracts.reduce(
    (sum, c) => sum + Math.max(0, Number(c.contractPriceUsd || 0) - Number(c.discountUsd || 0)),
    0
  );
  const totalPaidUsd = payments
    .filter((p) => contractCodes.has(p.contractCode))
    .reduce((sum, p) => sum + Number(p.amountUsd || 0), 0);
  return {
    contractCount: activeContracts.length,
    totalContractValueUsd,
    totalPaidUsd,
    remainingUsd: Math.max(0, totalContractValueUsd - totalPaidUsd)
  };
}

export function computeHouseMetrics(
  house: HouseUnitRecord,
  contracts: ContractRecord[],
  payments: ContractPaymentRecord[],
  expenses: ConstructionExpenseRecord[],
  tasks: ConstructionTaskRecord[],
  customers: CustomerRecord[]
) {
  const houseContracts = contracts.filter(
    (c) => c.houseCode === house.houseCode && c.status !== 'បោះបង់'
  );
  const activeContract = houseContracts[0];
  const linkedCustomer = activeContract
    ? customers.find((c) => c.customerCode === activeContract.customerCode)
    : undefined;

  const contractValueUsd = houseContracts.reduce(
    (sum, c) => sum + Math.max(0, Number(c.contractPriceUsd || 0) - Number(c.discountUsd || 0)),
    0
  );
  const contractCodes = new Set(houseContracts.map((c) => c.contractCode));
  const totalPaidUsd = payments
    .filter((p) => contractCodes.has(p.contractCode))
    .reduce((sum, p) => sum + Number(p.amountUsd || 0), 0);
  const remainingUsd = Math.max(0, contractValueUsd - totalPaidUsd);

  const houseExpenses = expenses.filter((ex) => ex.houseCode === house.houseCode);
  const totalExpenseUsd = houseExpenses.reduce(
    (sum, ex) => sum + Number(ex.qty || 0) * Number(ex.unitPriceUsd || 0),
    0
  );
  const materialCostUsd = houseExpenses
    .filter((ex) => ex.category.startsWith('សម្ភារៈ'))
    .reduce((sum, ex) => sum + Number(ex.qty || 0) * Number(ex.unitPriceUsd || 0), 0);
  const laborCostUsd = houseExpenses
    .filter((ex) => ex.category.startsWith('ពលកម្ម'))
    .reduce((sum, ex) => sum + Number(ex.qty || 0) * Number(ex.unitPriceUsd || 0), 0);

  const revenueBase = contractValueUsd > 0 ? contractValueUsd : Number(house.sellingPriceUsd || 0);
  const netProfitUsd = revenueBase - totalExpenseUsd;
  const profitMarginPct =
    revenueBase > 0 ? Math.round((netProfitUsd / revenueBase) * 1000) / 10 : 0;
  const costPerSqm =
    house.areaSqm > 0 ? Math.round((totalExpenseUsd / house.areaSqm) * 100) / 100 : 0;

  const houseTasks = tasks.filter((t) => t.houseCode === house.houseCode);
  const autoProgressPct =
    houseTasks.length > 0
      ? Math.round(
          houseTasks.reduce((sum, t) => sum + Number(t.completionPct || 0), 0) /
            houseTasks.length
        )
      : Number(house.progressPct || 0);

  return {
    activeContract,
    linkedCustomer,
    contractValueUsd,
    totalPaidUsd,
    remainingUsd,
    totalExpenseUsd,
    materialCostUsd,
    laborCostUsd,
    netProfitUsd,
    profitMarginPct,
    costPerSqm,
    autoProgressPct
  };
}

export type ContractReportStatus = 'បញ្ចប់' | 'កំពុងសាង' | 'ផ្អាក' | '';

export interface ContractReportRecord {
  id: number;
  projectCode: string;
  customerCode: string;
  customerName: string;
  constructionCode: string;
  workNameEn: string;
  contractWorkKh: string;
  category: string;
  saleName: string;
  unit: string;
  qty: number | '';
  unitSize: number | '';
  contractValueUsd: number;
  receivedUsd: number;
  commissionUsd: number;
  commissionPaidUsd: number;
  constructionCostUsd: number;
  contractDate: string; // YYYY-MM-DD
  etdDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  status: ContractReportStatus;
  contractType: string;
  isOverhead?: boolean;
  notes: string;
}

export const DEFAULT_CONTRACT_REPORTS: ContractReportRecord[] = [
  {
    id: 9001,
    projectCode: 'PRJ-2026-OH-001',
    customerCode: 'CUS-0001',
    customerName: 'SNT&SW',
    constructionCode: '',
    workNameEn: '',
    contractWorkKh: 'ចំណាយប្រតិបត្តិការក្រុមហ៊ុន',
    category: '',
    saleName: '',
    unit: '',
    qty: '',
    unitSize: '',
    contractValueUsd: 0,
    receivedUsd: 0,
    commissionUsd: 0,
    commissionPaidUsd: 0,
    constructionCostUsd: 7156.23,
    contractDate: '',
    etdDate: '',
    endDate: '',
    status: '',
    contractType: '',
    isOverhead: true,
    notes: 'ចំណាយប្រតិបត្តិ មិនមែនកិច្ចសន្យា'
  },
  {
    id: 9002,
    projectCode: 'PRJ-2026-INF-001',
    customerCode: 'CUS-0002',
    customerName: 'អ៊ឹង ប៉ូលរតនៈ',
    constructionCode: 'PRJ-INF-001',
    workNameEn: 'Wall',
    contractWorkKh: 'របងជញ្ជាំង',
    category: 'ហេដ្ឋារចនាសម្ព័ន្ធ',
    saleName: 'អ៊ុក សារុន',
    unit: 'ម៉ែត',
    qty: 1,
    unitSize: 269.6,
    contractValueUsd: 7150.6,
    receivedUsd: 7150.6,
    commissionUsd: 0,
    commissionPaidUsd: 0,
    constructionCostUsd: 6740.04,
    contractDate: '2026-05-30',
    etdDate: '2026-06-30',
    endDate: '2026-06-30',
    status: 'បញ្ចប់',
    contractType: 'អតិថិជនខាងក្រៅ',
    isOverhead: false,
    notes: ''
  },
  {
    id: 9003,
    projectCode: 'PRJ-2026-INF-002',
    customerCode: 'CUS-0003',
    customerName: 'កុសល ស្រីពេជ្រ',
    constructionCode: 'PRJ-INF-001',
    workNameEn: 'Wall',
    contractWorkKh: 'របងជញ្ជាំង',
    category: 'ហេដ្ឋារចនាសម្ព័ន្ធ',
    saleName: 'អ៊ុក សារុន',
    unit: 'ម៉ែត',
    qty: 1,
    unitSize: 200,
    contractValueUsd: 880,
    receivedUsd: 880,
    commissionUsd: 0,
    commissionPaidUsd: 0,
    constructionCostUsd: 100,
    contractDate: '2026-07-22',
    etdDate: '2026-08-30',
    endDate: '2026-08-30',
    status: 'បញ្ចប់',
    contractType: 'អតិថិជនខាងក្រៅ',
    isOverhead: false,
    notes: ''
  },
  {
    id: 9004,
    projectCode: 'PRJ-2026-INF-003',
    customerCode: 'CUS-0004',
    customerName: 'ណេត ធារ៉ា',
    constructionCode: 'PRJ-INF-002',
    workNameEn: 'Gate',
    contractWorkKh: 'ទ្វារ',
    category: 'ហេដ្ឋារចនាសម្ព័ន្ធ',
    saleName: 'ម៉ី សាវុធ',
    unit: 'ម៉ែត',
    qty: 1,
    unitSize: 13.51,
    contractValueUsd: 940,
    receivedUsd: 940,
    commissionUsd: 0,
    commissionPaidUsd: 0,
    constructionCostUsd: 797.91,
    contractDate: '2026-10-20',
    etdDate: '2026-10-30',
    endDate: '2026-10-30',
    status: 'បញ្ចប់',
    contractType: 'អតិថិជនខាងក្រៅ',
    isOverhead: false,
    notes: ''
  },
  {
    id: 9005,
    projectCode: 'PRJ-2026-RES-001',
    customerCode: 'CUS-0005',
    customerName: 'លៀង សាលី',
    constructionCode: 'PRJ-RES-007',
    workNameEn: 'Rent House',
    contractWorkKh: 'ផ្ទះជួល',
    category: 'អគារលំនៅដ្ឋាន',
    saleName: 'អ៊ុក សារុន',
    unit: 'បន្ទប់',
    qty: 10,
    unitSize: 150,
    contractValueUsd: 31101.5,
    receivedUsd: 24471.6,
    commissionUsd: 375,
    commissionPaidUsd: 375,
    constructionCostUsd: 18692.34,
    contractDate: '2026-09-25',
    etdDate: '2026-12-31',
    endDate: '',
    status: 'កំពុងសាង',
    contractType: 'អតិថិជនខាងក្រៅ',
    isOverhead: false,
    notes: ''
  },
  {
    id: 9006,
    projectCode: 'PRJ-2026-INF-004',
    customerCode: 'CUS-0006',
    customerName: 'កុយ លីហួ',
    constructionCode: 'PRJ-INF-001',
    workNameEn: 'Wall',
    contractWorkKh: 'របងជញ្ជាំង',
    category: 'ហេដ្ឋារចនាសម្ព័ន្ធ',
    saleName: 'ម៉ី សាវុធ',
    unit: 'ម៉ែត',
    qty: 1,
    unitSize: 125,
    contractValueUsd: 2400,
    receivedUsd: 1414.93,
    commissionUsd: 0,
    commissionPaidUsd: 0,
    constructionCostUsd: 1385.48,
    contractDate: '2026-12-09',
    etdDate: '2026-12-25',
    endDate: '',
    status: 'កំពុងសាង',
    contractType: 'អតិថិជនខាងក្រៅ',
    isOverhead: false,
    notes: ''
  }
];

export function computeContractReportRow(row: ContractReportRecord) {
  const isOverhead =
    Boolean(row.isOverhead) || String(row.projectCode || '').toUpperCase().includes('-OH-');
  const contractVal = Number(row.contractValueUsd || 0);
  const received = Number(row.receivedUsd || 0);
  const commission = Number(row.commissionUsd || 0);
  const commissionPaid = Number(row.commissionPaidUsd || 0);
  const cost = Number(row.constructionCostUsd || 0);

  const balanceUsd = Math.round((contractVal - received) * 100) / 100;
  const commissionBalanceUsd = Math.round((commission - commissionPaid) * 100) / 100;
  const grossProfitUsd = isOverhead ? null : Math.round((contractVal - cost) * 100) / 100;
  const grossMarginPct =
    !isOverhead && contractVal > 0 && grossProfitUsd !== null
      ? Math.round((grossProfitUsd / contractVal) * 1000) / 10
      : null;

  let durationDays: number | null = null;
  const targetDate = row.endDate || row.etdDate;
  if (row.contractDate && targetDate) {
    const start = new Date(row.contractDate + 'T00:00:00');
    const end = new Date(targetDate + 'T00:00:00');
    if (!Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime())) {
      durationDays = Math.round((end.getTime() - start.getTime()) / 86400000);
    }
  }

  return {
    isOverhead,
    balanceUsd,
    commissionBalanceUsd,
    grossProfitUsd,
    grossMarginPct,
    durationDays
  };
}

export type ReportReceiptStatus = 'បានទទួល' | 'មិនទាន់ទទួល';

export interface ReportReceiptRecord {
  id: number;
  projectCode: string; // Links to ContractReportRecord.projectCode
  amountUsd: number;
  status: ReportReceiptStatus;
  receivedDate: string; // YYYY-MM-DD (blank if មិនទាន់ទទួល)
  description: string;
  notes: string;
}

export const DEFAULT_REPORT_RECEIPTS: ReportReceiptRecord[] = [
  {
    id: 9501,
    projectCode: 'PRJ-2026-INF-001',
    amountUsd: 3365.6,
    status: 'បានទទួល',
    receivedDate: '2026-05-30',
    description: 'បានសាងសង់បញ្ចប់',
    notes: ''
  },
  {
    id: 9502,
    projectCode: 'PRJ-2026-INF-001',
    amountUsd: 3785,
    status: 'បានទទួល',
    receivedDate: '2026-06-30',
    description: 'បានសាងសង់បញ្ចប់',
    notes: ''
  },
  {
    id: 9503,
    projectCode: 'PRJ-2026-INF-002',
    amountUsd: 880,
    status: 'បានទទួល',
    receivedDate: '2026-07-22',
    description: 'បានសាងសង់បញ្ចប់',
    notes: ''
  },
  {
    id: 9504,
    projectCode: 'PRJ-2026-RES-001',
    amountUsd: 7000,
    status: 'បានទទួល',
    receivedDate: '2026-09-25',
    description: 'ចុះកុងត្រាដាក់សម្ភារៈ',
    notes: ''
  },
  {
    id: 9505,
    projectCode: 'PRJ-2026-RES-001',
    amountUsd: 5200,
    status: 'បានទទួល',
    receivedDate: '2026-10-30',
    description: 'ការងារគ្រឿងបង្គុំបេតុងរួចរាល់ (របង និង អាគារ)',
    notes: ''
  },
  {
    id: 9506,
    projectCode: 'PRJ-2026-RES-001',
    amountUsd: 1000,
    status: 'បានទទួល',
    receivedDate: '2026-11-04',
    description: 'កក់ធ្វើ២បន្ទប់បន្ថែម',
    notes: ''
  },
  {
    id: 9507,
    projectCode: 'PRJ-2026-RES-001',
    amountUsd: 800,
    status: 'បានទទួល',
    receivedDate: '2026-11-10',
    description: 'ការងាររៀបឥដ្ឋ បូក តបណ្តាញទឹកភ្លើង រួចរាល់ ក្រោមដី និងតាមបន្ទប់នីមួយ',
    notes: ''
  },
  {
    id: 9508,
    projectCode: 'PRJ-2026-RES-001',
    amountUsd: 10471.6,
    status: 'បានទទួល',
    receivedDate: '2026-11-22',
    description: 'ដំឡើងដំបូលដែក និងប្រកស័ង្កសី បៀកនិងលាបថ្នាំ ក្នុង+ក្រៅ ឡៅតឿនិងតា',
    notes: ''
  },
  {
    id: 9509,
    projectCode: 'PRJ-2026-RES-001',
    amountUsd: 6629.9,
    status: 'មិនទាន់ទទួល',
    receivedDate: '',
    description: 'បញ្ចប់ការងារ ផ្តិតមេដៃប្រគល់ ទទួលផ្ទះ',
    notes: ''
  },
  {
    id: 9510,
    projectCode: 'PRJ-2026-INF-003',
    amountUsd: 400,
    status: 'បានទទួល',
    receivedDate: '2026-10-18',
    description: 'ចុះកុងត្រាដាក់សម្ភារៈ',
    notes: ''
  },
  {
    id: 9511,
    projectCode: 'PRJ-2026-INF-003',
    amountUsd: 540,
    status: 'បានទទួល',
    receivedDate: '2026-11-22',
    description: 'បញ្ចប់ការងារ ផ្តិតមេដៃប្រគល់',
    notes: ''
  },
  {
    id: 9512,
    projectCode: 'PRJ-2026-INF-004',
    amountUsd: 1414.93,
    status: 'បានទទួល',
    receivedDate: '2026-12-09',
    description: 'ចុះកុងត្រាដាក់សម្ភារៈ',
    notes: ''
  }
];

export function formatYearMonth(isoDate: string): string {
  const m = /^(\d{4})-(\d{2})-\d{2}$/.exec(String(isoDate || '').trim());
  if (!m) return '';
  return `${m[1]}/${m[2]}`;
}

export function sumReceivedByProjectCode(
  receipts: ReportReceiptRecord[]
): Record<string, number> {
  const map: Record<string, number> = {};
  for (const r of receipts) {
    if (r.status !== 'បានទទួល') continue;
    const code = String(r.projectCode || '').trim();
    if (!code) continue;
    map[code] = Math.round(((map[code] || 0) + Number(r.amountUsd || 0)) * 100) / 100;
  }
  return map;
}



