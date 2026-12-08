import React, { useState, useEffect, useRef } from 'react';
import {
  Home,
  Building2,
  Compass,
  Box,
  Calculator,
  Info,
  PhoneCall,
  ArrowRight,
  Play,
  Users,
  Trophy,
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Headphones,
  Handshake,
  Clock,
  X,
  CheckCircle2,
  Sun,
  Moon,
  Eye,
  Database,
  Server,
  Code2,
  Sparkles,
  Phone,
  Mail,
  Send,
  Menu,
  Sliders,
  BookOpen,
  Check,
  Layers,
  Ruler,
  Hammer,
  Camera,
  Scale,
  Lock,
  LayoutDashboard,
  FileText,
  DollarSign,
  Settings,
  Plus,
  Trash2,
  Edit3,
  LogOut,
  Save
} from 'lucide-react';

// ============================================================================
// [FILE 1: src/data/skyworldData.js] - ទិន្នន័យគម្រោង សេវាកម្ម និងសម្ភារៈសំណង់
// ============================================================================
const INITIAL_HERO_SLIDES = [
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
  },
  {
    id: 2,
    eyebrow: 'ARCHITECTURAL EXCELLENCE',
    khEyebrow: 'ឧត្តមភាពនៃស្ថាបត្យកម្មទំនើប',
    titleMain: 'Luxury Modern',
    khTitleMain: 'វីឡាទំនើប',
    titleHighlight: 'Villas',
    khTitleHighlight: 'ប្រណីតឥតខ្ចោះ',
    khmerSub: 'រចនាបថទំនើប សំណង់រឹងមាំ ប្រណីតភាពឥតខ្ចោះ',
    tagline: '3D BIM Visualization • Turnkey Construction • Phnom Penh',
    khTagline: 'បង្ហាញគំរូ 3D • សាងសង់រួចរាល់ ១០០% • រាជធានីភ្នំពេញ',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=90'
  },
  {
    id: 3,
    eyebrow: 'TRUSTED ACROSS CAMBODIA',
    khEyebrow: 'ទទួលបានទំនុកចិត្តទូទាំងប្រទេសកម្ពុជា',
    titleMain: 'Smart Family',
    khTitleMain: 'គេហដ្ឋានគ្រួសារ',
    titleHighlight: 'Residences',
    khTitleHighlight: 'ទាន់សម័យ',
    khmerSub: 'សាងសង់ដោយវិស្វករជំនាញ និងធានាគុណភាពខ្ពស់',
    tagline: 'On-Time Delivery • Transparent Budget • 24/7 Support',
    khTagline: 'ប្រគល់ជូនទាន់ពេលវេលា • តម្លៃច្បាស់លាស់ • គាំទ្រ 24/7',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=90'
  }
];

const DEFAULT_MATERIALS = [
  {
    category: 'Structure & Concrete',
    khCategory: 'គ្រឿងបង្គុំ និងបេតុង',
    item: 'B35 Ready-Mix Concrete & SD390 Deformed Steel',
    khItem: 'បេតុងលាយស្រេច B35 និងដែកថ្នាំងអំពៅ SD390 រឹងមាំខ្ពស់',
    origin: 'SCG / Certified Standard',
    khOrigin: 'ស្តង់ដារ SCG / អន្តរជាតិ',
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=85',
    warranty: 'ធានាគុណភាពគ្រឿងបង្គុំរឹងមាំរយៈពេល ១៥ ឆ្នាំ (15-Year Structural Warranty)',
    subItems: [
      {
        name: 'បេតុងលាយស្រេចកម្រិត B35 (Ready-Mix Concrete)',
        spec: 'កម្លាំងសង្កត់ 35 MPa សម្រាប់គ្រឹះ និងសសរធ្នឹម',
        img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ដែកថ្នាំងអំពៅ SD390 / SD400 (Deformed Steel Bars)',
        spec: 'ដែកស្តង់ដារ JIS ធន់នឹងកម្លាំងទាញ និងរញ្ជួយ',
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ស៊ីម៉ង់ត៍ SCG Super Cement',
        spec: 'សាច់ម៉ដ្ឋ រឹងមាំ មិនងាយប្រេះស្រាំ',
        img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ឥដ្ឋក្រហម និងឥដ្ឋប្លុកស្រាល AAC',
        spec: 'កាត់បន្ថយកម្តៅ និងទប់សំឡេងពីខាងក្រៅបានល្អ',
        img: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=700&q=85'
      }
    ]
  },
  {
    category: 'Flooring & Wall Tiles',
    khCategory: 'ឥដ្ឋការ៉ូ និងកម្រាលឈើ',
    item: '60×120cm Anti-Slip Marble Porcelain & Burmese Teak',
    khItem: 'ការ៉ូថ្មម៉ាប 60×120cm មិនរអិល និងឈើប្រណីត',
    origin: 'Italy / Thailand',
    khOrigin: 'នាំចូលពី អ៊ីតាលី / ថៃ',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=85',
    warranty: 'ធានាគុណភាពពណ៌ និងភាពធន់ ១០ ឆ្នាំ',
    subItems: [
      {
        name: 'ការ៉ូថ្មម៉ាប Porcelain 60×120cm (បន្ទប់ទទួលភ្ញៀវ)',
        spec: 'ផ្ទៃរលោងភ្លឺចែងចាំង ធន់នឹងការឆ្កូត',
        img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'កម្រាលឈើប្រណីត Engineered Burmese Teak (បន្ទប់គេង)',
        spec: 'ផ្តល់ភាពកក់ក្តៅ មិនងាយសឹករេចរឹល និងការពារសត្វល្អិត',
        img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ការ៉ូប្រឆាំងការរអិល Anti-Slip R11 (បន្ទប់ទឹក និងអាងហែលទឹក)',
        spec: 'សុវត្ថិភាពខ្ពស់ពេលសើមទឹក',
        img: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'កាវបិទការ៉ូ Weber Tile Adhesive & Grout',
        spec: 'ស្អិតជាប់រឹងមាំ ការពារការរបើកឬផតការ៉ូ',
        img: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=700&q=85'
      }
    ]
  },
  {
    category: 'Glass & Windows',
    khCategory: 'កញ្ចក់ និងទ្វារបង្អួច',
    item: '12mm Tempered Low-E Double Glazed Acoustic Glass',
    khItem: 'កញ្ចក់ការពារកម្តៅ និងសំឡេង Low-E កម្រាស់ 12mm',
    origin: 'Euro-Spec Aluminum',
    khOrigin: 'ស៊ុមអាលុយមីញ៉ូមស្តង់ដារអឺរ៉ុប',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=85',
    warranty: 'ធានាប្រព័ន្ធស៊ុម និងកៅស៊ូការពារទឹកភ្លៀង ១០ ឆ្នាំ',
    subItems: [
      {
        name: 'កញ្ចក់ Low-E Double Glazed 12mm',
        spec: 'កាត់បន្ថយកម្តៅព្រះអាទិត្យបាន ៧០% និងកាត់បន្ថយសំឡេងរំខាន',
        img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ស៊ុមអាលុយមីញ៉ូម Euro-Profile កម្រាស់ 2.0mm',
        spec: 'បាញ់ថ្នាំ Powder Coating មិនងាយហើរពណ៌ឬច្រែះ',
        img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'គ្រឿងបន្លាស់សោ និងត្រចៀកទ្វារ Kinlong / Hafele',
        spec: 'បិទបើករលូន ស្ងាត់ល្អ និងមានសុវត្ថិភាពខ្ពស់',
        img: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'កៅស៊ូ EPDM ការពារជម្រាបទឹក និងធូលី',
        spec: 'ការពារទឹកភ្លៀង និងខ្យល់បក់ខ្លាំង ១០០%',
        img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=85'
      }
    ]
  },
  {
    category: 'Paint & Waterproofing',
    khCategory: 'ថ្នាំលាប និងការពារជម្រាបទឹក',
    item: 'Jotun Jotashield Extreme Weather-Resistant Coating',
    khItem: 'ថ្នាំលាប Jotun Jotashield ធន់នឹងអាកាសធាតុ និងការពារជម្រាបទឹក',
    origin: 'Norway / Malaysia',
    khOrigin: 'ផលិតផល ន័រវែស / ម៉ាឡេស៊ី',
    image:
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=85',
    warranty: 'ធានាគុណភាពពណ៌មិនរបក ឬស្លេករយៈពេល ៨ ឆ្នាំ (Jotun Certified)',
    subItems: [
      {
        name: 'ថ្នាំលាបផ្នែកខាងក្រៅ Jotun Jotashield AntiFade',
        spec: 'ការពារកម្តៅ UV ធន់នឹងភ្លៀងខ្លាំង មិនងាយកាន់ស្លែឬធូលី',
        img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ថ្នាំលាបផ្នែកខាងក្នុង Jotun Majestic True Beauty',
        spec: 'សាច់ម៉ដ្ឋរលោង គ្មានក្លិនឈួល និងងាយស្រួលជូតសម្អាត',
        img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ថ្នាំទ្រនាប់ការពារជាតិក្បុង Jotun Ultra Primer',
        spec: 'ជួយឱ្យថ្នាំពណ៌ស្អិតជាប់ជញ្ជាំងបានយូរអង្វែង',
        img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=700&q=85'
      },
      {
        name: 'ម្សៅបៀក Skim Coat & ថ្នាំការពារជម្រាបទឹក Sika TopSeal-107',
        spec: 'លាបការពារជម្រាបទឹកដំបូល បន្ទប់ទឹក និងជញ្ជាំងខាងក្រៅ',
        img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=85'
      }
    ]
  }
];

const INITIAL_PROJECTS = [
  {
    id: 1,
    tag: 'Luxury Villa',
    khTag: 'វីឡាប្រណីត',
    title: 'Modern Villa',
    khTitle: 'វីឡាទំនើបប្រណីត',
    price: 120000,
    priceFormatted: '$120,000',
    width: '10m',
    length: '16m',
    area: '320 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 5,
    location: 'Chroy Changvar, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
    exteriorViews: [
      {
        angle: 'Front Facade (ផ្នែកខាងមុខ)',
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Side & Pool View (ផ្នែកចំហៀង និងអាងហែលទឹក)',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Rear Garden Terrace (ផ្នែកខាងក្រោយផ្ទះ)',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Evening Lighting (ទិដ្ឋភាពពេលរាត្រី)',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    interiorGallery: [
      {
        room: 'Living Room (បន្ទប់ទទួលភ្ញៀវ)',
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Modern Kitchen (ផ្ទះបាយទំនើប)',
        url: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Master Bedroom (បន្ទប់គេងមេគ្រួសារ)',
        url: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Luxury Bathroom (បន្ទប់ទឹកប្រណីត)',
        url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    roomSpecs: [
      {
        id: 'living',
        name: 'Living Room',
        khName: 'បន្ទប់ទទួលភ្ញៀវ',
        dimensions: '7.5m × 5.8m',
        area: '43.5 m²',
        floor: 'Ground Floor (E0)',
        details: 'ពិដានខ្ពស់ 6.5m ភ្ជាប់កញ្ចក់ Low-E ទទួលពន្លឺធម្មជាតិ និងមើលឃើញអាងហែលទឹក។'
      },
      {
        id: 'kitchen',
        name: 'Modern Kitchen',
        khName: 'ផ្ទះបាយ និងកន្លែងញ៉ាំអាហារ',
        dimensions: '5.5m × 4.2m',
        area: '23.1 m²',
        floor: 'Ground Floor (E0)',
        details: 'បំពាក់តុថ្មម៉ាប Island និងទូផ្ទះបាយប្រណីតស្តង់ដារអឺរ៉ុប។'
      },
      {
        id: 'master',
        name: 'Master Bedroom',
        khName: 'បន្ទប់គេងមេគ្រួសារ',
        dimensions: '6.2m × 5.0m',
        area: '31.0 m²',
        floor: 'Second Floor (E1)',
        details: 'មានយ៉រលំហែឯកជន បន្ទប់ទឹកប្រណីត និងទូសម្លៀកបំពាក់ Walk-in Closet។'
      },
      {
        id: 'bath',
        name: 'Luxury Bathroom',
        khName: 'បន្ទប់ទឹកប្រណីត',
        dimensions: '3.6m × 2.8m',
        area: '10.1 m²',
        floor: 'Second Floor (E1)',
        details: 'ការ៉ូថ្មម៉ាបមិនរអិល អាងងូតទឹក និងឧបករណ៍បន្ទប់ទឹកម៉ាក Kohler/TOTO។'
      }
    ],
    description:
      'Double-height glass facade luxury villa with cantilevered timber soffits, infinity reflecting pool, and warm architectural LED illumination.',
    specs: [
      'Reinforced Concrete Frame',
      'Low-E Tempered Glass',
      'Smart Home Automation',
      'Teak Wood Accents'
    ],
    modelConfig: { width: 7.5, depth: 5.5, floors: 2, hasPool: true, accentColor: 0xe5b95c }
  },
  {
    id: 2,
    tag: 'Family House',
    khTag: 'ផ្ទះគ្រួសារ',
    title: 'Family House',
    khTitle: 'ផ្ទះគ្រួសារទាន់សម័យ',
    price: 85000,
    priceFormatted: '$85,000',
    width: '8m',
    length: '15m',
    area: '240 m²',
    floors: 2,
    bedrooms: 3,
    bathrooms: 4,
    location: 'Sen Sok, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85',
    exteriorViews: [
      {
        angle: 'Front Facade (ផ្នែកខាងមុខ)',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Side View (ផ្នែកចំហៀង)',
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Rear View (ផ្នែកខាងក្រោយ)',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    interiorGallery: [
      {
        room: 'Living Room (បន្ទប់ទទួលភ្ញៀវ)',
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Dining & Kitchen (ផ្ទះបាយ និងកន្លែងញ៉ាំអាហារ)',
        url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Family Bedroom (បន្ទប់គេង)',
        url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    roomSpecs: [
      {
        id: 'living',
        name: 'Living Room',
        khName: 'បន្ទប់ទទួលភ្ញៀវ',
        dimensions: '6.5m × 4.8m',
        area: '31.2 m²',
        floor: 'Ground Floor (E0)',
        details: 'បន្ទប់ទទួលភ្ញៀវធំទូលាយ មានខ្យល់ចេញចូលធម្មជាតិគ្រប់គ្រាន់។'
      },
      {
        id: 'kitchen',
        name: 'Dining & Kitchen',
        khName: 'ផ្ទះបាយ និងកន្លែងញ៉ាំអាហារ',
        dimensions: '5.0m × 4.0m',
        area: '20.0 m²',
        floor: 'Ground Floor (E0)',
        details: 'ផ្ទះបាយបើកទូលាយ ងាយស្រួលរៀបចំអាហារជុំគ្រួសារ។'
      },
      {
        id: 'master',
        name: 'Family Bedroom',
        khName: 'បន្ទប់គេងគ្រួសារ',
        dimensions: '5.4m × 4.5m',
        area: '24.3 m²',
        floor: 'Second Floor (E1)',
        details: 'បន្ទប់គេងធំមានបង្អួចកញ្ចក់ធំ និងបន្ទប់ទឹកផ្ទាល់ខ្លួន។'
      }
    ],
    description:
      'Spacious modern tropical family residence engineered for natural cross-ventilation, shaded sky terraces, and multi-generational comfort.',
    specs: [
      'Thermal Insulated Roof',
      '2-Car Covered Garage',
      'Open-Concept Kitchen',
      '10-Year Structural Warranty'
    ],
    modelConfig: { width: 6.2, depth: 5.0, floors: 2, hasPool: false, accentColor: 0xd4af37 }
  },
  {
    id: 3,
    tag: 'Modern House',
    khTag: 'ផ្ទះទំនើប',
    title: 'Modern House',
    khTitle: 'ផ្ទះម៉ូតទំនើប ស៊ីវិល័យ',
    price: 65000,
    priceFormatted: '$65,000',
    width: '7m',
    length: '13m',
    area: '185 m²',
    floors: 2,
    bedrooms: 3,
    bathrooms: 3,
    location: 'Chbar Ampov, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
    exteriorViews: [
      {
        angle: 'Front Facade (ផ្នែកខាងមុខ)',
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Side Angle (ផ្នែកចំហៀង)',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    interiorGallery: [
      {
        room: 'Living Area (កន្លែងទទួលភ្ញៀវ)',
        url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Compact Kitchen (ផ្ទះបាយ)',
        url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Cozy Bedroom (បន្ទប់គេង)',
        url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    roomSpecs: [
      {
        id: 'living',
        name: 'Living Area',
        khName: 'កន្លែងទទួលភ្ញៀវ',
        dimensions: '5.5m × 4.2m',
        area: '23.1 m²',
        floor: 'Ground Floor (E0)',
        details: 'រចនាបែប Minimalist ទំនើប សន្សំសំចៃទីធ្លា និងភ្លឺស្រឡះ។'
      },
      {
        id: 'kitchen',
        name: 'Compact Kitchen',
        khName: 'ផ្ទះបាយទាន់សម័យ',
        dimensions: '4.2m × 3.5m',
        area: '14.7 m²',
        floor: 'Ground Floor (E0)',
        details: 'ផ្ទះបាយបំពាក់ទូជញ្ជាំងពេញលេញ និងប្រព័ន្ធបឺតផ្សែង។'
      },
      {
        id: 'master',
        name: 'Cozy Bedroom',
        khName: 'បន្ទប់គេង',
        dimensions: '4.8m × 4.0m',
        area: '19.2 m²',
        floor: 'Second Floor (E1)',
        details: 'បន្ទប់គេងផាសុកភាព មានយ៉រខាងមុខស្រូបខ្យល់អាកាស។'
      }
    ],
    description:
      'Contemporary geometric silhouette combining crisp white stucco, wrap-around glass balconies, and warm evening exterior lighting.',
    specs: [
      'Natural Stone Cladding',
      'Frameless Glass Railings',
      'Solar-Ready Rooftop',
      'Custom Cabinetry'
    ],
    modelConfig: { width: 5.6, depth: 4.6, floors: 2, hasPool: false, accentColor: 0xf3c669 }
  },
  {
    id: 4,
    tag: 'Luxury Villa',
    khTag: 'វីឡាប្រណីត',
    title: 'Luxury Villa',
    khTitle: 'វីឡាប្រណីត ស្កាយវើល',
    price: 95000,
    priceFormatted: '$95,000',
    width: '9m',
    length: '15.5m',
    area: '275 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 4,
    location: 'Mean Chey, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85',
    exteriorViews: [
      {
        angle: 'Front Facade (ផ្នែកខាងមុខ)',
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Side Courtyard (ផ្នែកចំហៀង)',
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    interiorGallery: [
      {
        room: 'Grand Living Hall (បន្ទប់ទទួលភ្ញៀវធំ)',
        url: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Island Kitchen (ផ្ទះបាយបែបអឺរ៉ុប)',
        url: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Suite Bedroom (បន្ទប់គេង)',
        url: 'https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    roomSpecs: [
      {
        id: 'living',
        name: 'Grand Living Hall',
        khName: 'បន្ទប់ទទួលភ្ញៀវធំ',
        dimensions: '7.0m × 5.2m',
        area: '36.4 m²',
        floor: 'Ground Floor (E0)',
        details: 'បន្ទប់ទទួលភ្ញៀវបែបប្រណីត ភ្ជាប់សួនច្បារខាងមុខផ្ទះ។'
      },
      {
        id: 'kitchen',
        name: 'Island Kitchen',
        khName: 'ផ្ទះបាយបែបអឺរ៉ុប',
        dimensions: '5.2m × 4.0m',
        area: '20.8 m²',
        floor: 'Ground Floor (E0)',
        details: 'បំពាក់គ្រឿងបរិក្ខារទំនើប និងតុថ្មម៉ាបធំទូលាយ។'
      },
      {
        id: 'master',
        name: 'Suite Bedroom',
        khName: 'បន្ទប់គេងប្រណីត',
        dimensions: '5.8m × 4.8m',
        area: '27.8 m²',
        floor: 'Second Floor (E1)',
        details: 'បន្ទប់គេងធំទូលាយ បំពាក់ភ្លើង LED ទន់ភ្លន់។'
      }
    ],
    description:
      'Executive contemporary villa featuring private courtyard terrace, double-volume living hall, and bespoke warm gold architectural trims.',
    specs: [
      '2-Story Steel & Concrete',
      'Private Landscaped Garden',
      'High-Efficiency Glazing',
      'Full Smart Security'
    ],
    modelConfig: { width: 6.8, depth: 5.2, floors: 2, hasPool: true, accentColor: 0xe5b95c }
  },
  {
    id: 5,
    tag: 'Executive Villa',
    khTag: 'ភូមិគ្រឹះប្រណីត',
    title: 'Skyworld Grand Mansion',
    khTitle: 'ភូមិគ្រឹះ ស្កាយវើល ហ្គ្រេន',
    price: 210000,
    priceFormatted: '$210,000',
    width: '12m',
    length: '20m',
    area: '480 m²',
    floors: 3,
    bedrooms: 5,
    bathrooms: 6,
    location: 'BKK1, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=85',
    exteriorViews: [
      {
        angle: 'Front Mansion Facade (ផ្នែកខាងមុខភូមិគ្រឹះ)',
        url: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Poolside Pavilion (អាងហែលទឹក និងចំហៀង)',
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    interiorGallery: [
      {
        room: 'Royal Living Lounge (បន្ទប់ទទួលភ្ញៀវប្រណីត)',
        url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Chef Kitchen (ផ្ទះបាយធំទូលាយ)',
        url: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Penthouse Bedroom (បន្ទប់គេងជាន់លើ)',
        url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    roomSpecs: [
      {
        id: 'living',
        name: 'Royal Living Lounge',
        khName: 'បន្ទប់ទទួលភ្ញៀវធំលំដាប់អភិជន',
        dimensions: '9.0m × 6.5m',
        area: '58.5 m²',
        floor: 'Ground Floor (E0)',
        details: 'សាលទទួលភ្ញៀវធំបំផុត តុបតែងថ្មម៉ាបធម្មជាតិ និងជណ្តើរយន្តឯកជន។'
      },
      {
        id: 'kitchen',
        name: 'Chef Kitchen',
        khName: 'ផ្ទះបាយធំទូលាយ',
        dimensions: '6.5m × 4.8m',
        area: '31.2 m²',
        floor: 'Ground Floor (E0)',
        details: 'បែងចែកផ្ទះបាយសើម និងផ្ទះបាយស្ងួតដាច់ដោយឡែក។'
      },
      {
        id: 'master',
        name: 'Penthouse Bedroom',
        khName: 'បន្ទប់គេងជាន់ទី ៣',
        dimensions: '8.0m × 6.0m',
        area: '48.0 m²',
        floor: 'Third Floor (E2)',
        details: 'បន្ទប់គេងជាន់កំពូល មានសួនលើដំបូល និងអាងត្រាំទឹក Jacuzzi។'
      }
    ],
    description:
      'Three-story flagship residence featuring private rooftop lounge, resort lap pool, double-volume living hall, and bespoke marble finishes.',
    specs: [
      '3-Story Structural Frame',
      'Private Elevator Shaft',
      'Resort Lap Pool',
      'Full Smart Home'
    ],
    modelConfig: { width: 8.5, depth: 6.0, floors: 3, hasPool: true, accentColor: 0xe5b95c }
  },
  {
    id: 6,
    tag: 'Resort Residence',
    khTag: 'វីឡាលំហែ',
    title: 'Siem Reap Courtyard Villa',
    khTitle: 'វីឡាលំហែ បែបរីសត',
    price: 145000,
    priceFormatted: '$145,000',
    width: '11m',
    length: '18m',
    area: '360 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 5,
    location: 'Siem Reap, Cambodia',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
    exteriorViews: [
      {
        angle: 'Resort Courtyard Front (ផ្នែកខាងមុខ)',
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85'
      },
      {
        angle: 'Tropical Garden Side (សួនច្បារចំហៀង)',
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    interiorGallery: [
      {
        room: 'Open Tropical Living (កន្លែងទទួលភ្ញៀវបែបរីសត)',
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Teak & Marble Kitchen (ផ្ទះបាយឈើប្រណីត)',
        url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=85'
      },
      {
        room: 'Garden View Bedroom (បន្ទប់គេងមើលឃើញសួន)',
        url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    roomSpecs: [
      {
        id: 'living',
        name: 'Open Tropical Living',
        khName: 'កន្លែងទទួលភ្ញៀវបែបរីសត',
        dimensions: '7.8m × 5.5m',
        area: '42.9 m²',
        floor: 'Ground Floor (E0)',
        details: 'បើកចំហរទទួលខ្យល់អាកាសបរិសុទ្ធ និងទេសភាពសួនត្រូពិច។'
      },
      {
        id: 'kitchen',
        name: 'Teak & Marble Kitchen',
        khName: 'ផ្ទះបាយឈើប្រណីត',
        dimensions: '5.5m × 4.2m',
        area: '23.1 m²',
        floor: 'Ground Floor (E0)',
        details: 'រួមបញ្ចូលឈើប្រណីតខ្មែរ និងថ្មម៉ាបទំនើប។'
      },
      {
        id: 'master',
        name: 'Garden View Bedroom',
        khName: 'បន្ទប់គេងមើលឃើញសួន',
        dimensions: '6.0m × 5.0m',
        area: '30.0 m²',
        floor: 'Second Floor (E1)',
        details: 'បន្ទប់គេងស្ងប់ស្ងាត់ ហ៊ុមព័ទ្ធដោយដើមឈើបៃតង។'
      }
    ],
    description:
      'Inspired by Khmer tropical modernism with deep cantilevered eaves, lush courtyard gardens, and indoor-outdoor living pavilions.',
    specs: [
      'Tropical Deep Overhangs',
      'Saltwater Pool',
      'Hardwood Louvers',
      'Rainwater Harvesting'
    ],
    modelConfig: { width: 7.8, depth: 5.6, floors: 2, hasPool: true, accentColor: 0xd4af37 }
  }
];

const INITIAL_BLOG_POSTS = [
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
  },
  {
    id: 3,
    category: 'Tropical Modernism',
    date: 'Nov 15, 2026',
    title: 'Designing Cool, Sun-Shaded Luxury Villas for Cambodia’s Climate',
    khTitle: 'តិចនិករចនាវីឡាទំនើបឱ្យត្រជាក់ស្រួល និងមានពន្លឺធម្មជាតិគ្រប់គ្រាន់',
    excerpt:
      'Cantilevered overhangs, Low-E insulated glass, and natural cross-ventilation principles engineered for Phnom Penh & Siem Reap homes.',
    image:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80'
  }
];

const INITIAL_SERVICES_LIST = [
  { id: 1, en: 'House Construction', km: 'សាងសង់លំនៅដ្ឋាន' },
  { id: 2, en: 'Renovation & Remodeling', km: 'ជួសជុល និងកែលម្អផ្ទះ' },
  { id: 3, en: 'Interior Design', km: 'រចនាផ្នែកខាងក្នុង' },
  { id: 4, en: 'Architectural Design', km: 'រចនាស្ថាបត្យកម្ម' },
  { id: 5, en: 'Building Material Supply', km: 'ផ្គត់ផ្គង់សម្ភារៈសំណង់' }
];

// ============================================================================
// [FILE 2: src/components/BrandLogo.jsx] - ឡូហ្គោ Skyworld Cambodia
// ============================================================================
const BrandLogo = ({
  size = 'md',
  brandTitle = 'SKYWORLD',
  brandHighlight = 'CAMBODIA',
  brandTagline = 'Build Your Dream'
}) => {
  const scale = size === 'sm' ? 'h-8' : 'h-8 sm:h-11';
  return (
    <div className="inline-flex items-center gap-2 sm:gap-2.5 select-none">
      <div
        className={`${scale} aspect-square rounded-xl bg-gradient-to-br from-[#F3D184] via-[#E8BE68] to-[#B6842B] p-[1.5px] shadow-[0_0_20px_rgba(232,190,104,0.3)] shrink-0`}
      >
        <div className="w-full h-full rounded-[10px] bg-[#0B0D11] flex items-center justify-center">
          <svg viewBox="0 0 40 40" className="w-5 h-5 sm:w-6 sm:h-6 text-[#E8BE68]" fill="none">
            <path
              d="M6 20L20 8L34 20"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11 18V32H29V18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <rect x="17" y="23" width="6" height="9" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </div>
      </div>
      <div className="leading-tight">
        <div className="text-xs sm:text-base font-extrabold tracking-wide text-white whitespace-nowrap">
          {brandTitle} <span className="text-[#E8BE68]">{brandHighlight}</span>
        </div>
        <div className="text-[9px] sm:text-[10px] font-semibold tracking-widest text-[#E8BE68]/90 uppercase">
          {brandTagline}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// [FILE 3: src/components/Room360Viewer.jsx] - មុខងារមើលបន្ទប់ 360°
// ============================================================================
const Room360Viewer = ({ rooms = [], activeIdx = 0, onSelectIdx }) => {
  const [panX, setPanX] = useState(50);
  const [zoom, setZoom] = useState(1.22);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);

  const currentRoom = rooms[activeIdx] || rooms[0];

  const handlePointerDown = (e) => {
    setDragging(true);
    startXRef.current = e.clientX;
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = e.clientX;
    setPanX((prev) => Math.max(0, Math.min(100, prev - dx * 0.16)));
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  return (
    <div className="p-3.5 sm:p-4 space-y-3 select-none">
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ touchAction: 'none' }}
        className="relative h-60 sm:h-72 rounded-xl overflow-hidden border border-[#E5B95C]/45 cursor-grab active:cursor-grabbing bg-black"
      >
        {currentRoom && (
          <img
            src={currentRoom.url}
            alt={currentRoom.room}
            draggable={false}
            style={{
              objectPosition: `${panX}% 50%`,
              transform: `scale(${zoom})`
            }}
            className="w-full h-full object-cover transition-transform duration-150 pointer-events-none"
          />
        )}

        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#E5B95C]/50 text-[11px] font-bold text-[#E5B95C] flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '9s' }} />
          <span>360° Panoramic Room Tour • អូសឆ្វេង-ស្តាំដើម្បីមើលជុំវិញបន្ទប់</span>
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/80 backdrop-blur-md border border-white/15 rounded-full p-1">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(1.05, Number((z - 0.15).toFixed(2))))}
            className="w-6 h-6 rounded-full hover:bg-white/15 text-xs font-bold text-white cursor-pointer"
          >
            -
          </button>
          <span className="text-[10px] font-bold text-[#E5B95C] px-1">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.15).toFixed(2))))}
            className="w-6 h-6 rounded-full hover:bg-white/15 text-xs font-bold text-white cursor-pointer"
          >
            +
          </button>
        </div>

        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-3 py-1 rounded-full bg-black/85 border border-[#E5B95C]/40 text-xs font-bold text-white">
            {currentRoom?.room}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-black/75 text-[10px] text-gray-300">
            Angle: {Math.round((panX / 100) * 360)}°
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {rooms.map((r, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              onSelectIdx(idx);
              setPanX(50);
            }}
            className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer ${
              activeIdx === idx
                ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black shadow'
                : 'bg-white/[0.06] text-gray-300 hover:bg-white/[0.12]'
            }`}
          >
            {r.room.split('(')[0].trim()}
          </button>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// [FILE 4: src/components/ThreeHouseViewer.jsx] - មុខងារមើលផ្ទះ 3D (Three.js)
// ============================================================================
const ThreeHouseViewer = ({ compact = false, lang = 'en' }) => {
  const mountRef = useRef(null);
  const cameraRef = useRef(null);
  const [daylight, setDaylight] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [cameraPreset, setCameraPreset] = useState('exterior');
  const [loadingModel, setLoadingModel] = useState(true);

  useEffect(() => {
    if (!cameraRef.current) return;
    const presets = {
      exterior: [11, 7.5, 12],
      aerial: [0, 15, 11],
      poolside: [-11, 5.5, 10]
    };
    const [cx, cy, cz] = presets[cameraPreset] || presets.exterior;
    cameraRef.current.position.set(cx, cy, cz);
    cameraRef.current.lookAt(0, 1.5, 0);
  }, [cameraPreset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId;
    let renderer;
    let scene;
    let camera;
    let modelGroup;
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let targetRotation = { x: 0.25, y: -0.55 };
    let currentRotation = { x: 0.25, y: -0.55 };

    const buildProceduralVilla = (THREE, group) => {
      const wallMat = new THREE.MeshStandardMaterial({
        color: 0xf4f1ea,
        roughness: 0.4,
        wireframe
      });
      const darkAccentMat = new THREE.MeshStandardMaterial({
        color: 0x1c222d,
        roughness: 0.5,
        wireframe
      });
      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xe8be68,
        metalness: 0.65,
        roughness: 0.25,
        wireframe
      });
      const glassMat = new THREE.MeshPhysicalMaterial({
        color: 0x88c0d0,
        transparent: true,
        opacity: 0.48,
        roughness: 0.1,
        wireframe
      });
      const poolMat = new THREE.MeshStandardMaterial({
        color: 0x1ca3ec,
        roughness: 0.15,
        wireframe
      });

      const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 7.2), darkAccentMat);
      plinth.position.set(0, 0.175, 0);
      group.add(plinth);

      const gfBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.5, 4.8), wallMat);
      gfBody.position.set(-0.6, 1.6, -0.4);
      group.add(gfBody);

      const gfGlass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.1, 0.15), glassMat);
      gfGlass.position.set(-0.6, 1.5, 2.02);
      group.add(gfGlass);

      const sfBody = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.4, 5.2), wallMat);
      sfBody.position.set(-0.2, 4.1, -0.1);
      group.add(sfBody);

      const sfGlass = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.9, 0.15), glassMat);
      sfGlass.position.set(-0.2, 4.1, 2.52);
      group.add(sfGlass);

      const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.3, 6.0), darkAccentMat);
      roofSlab.position.set(-0.1, 5.45, 0.1);
      group.add(roofSlab);

      const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.12, 6.1), goldMat);
      goldTrim.position.set(-0.1, 5.62, 0.1);
      group.add(goldTrim);

      const pool = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.25, 4.6), poolMat);
      pool.position.set(3.2, 0.32, 0.8);
      group.add(pool);
    };

    const initScene = (THREE) => {
      scene = new THREE.Scene();
      scene.background = new THREE.Color(daylight ? 0x101726 : 0x07090f);

      const width = container.clientWidth || 640;
      const height = container.clientHeight || 380;
      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(11, 7.5, 12);
      camera.lookAt(0, 1.5, 0);
      cameraRef.current = camera;

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(
        daylight ? 0xffffff : 0x6b84b8,
        daylight ? 1.15 : 0.75
      );
      scene.add(ambientLight);

      const dirLight = new THREE.DirectionalLight(
        daylight ? 0xfff3dc : 0xe8be68,
        daylight ? 1.4 : 1.1
      );
      dirLight.position.set(9, 14, 8);
      scene.add(dirLight);

      const groundGeo = new THREE.PlaneGeometry(28, 28);
      const groundMat = new THREE.MeshLambertMaterial({
        color: daylight ? 0x1b2432 : 0x0d1017,
        wireframe
      });
      const ground = new THREE.Mesh(groundGeo, groundMat);
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -0.05;
      scene.add(ground);

      modelGroup = new THREE.Group();
      scene.add(modelGroup);

      if (THREE.OBJLoader) {
        const loader = new THREE.OBJLoader();
        setLoadingModel(true);
        loader.load(
          '/base.obj',
          (obj) => {
            const box = new THREE.Box3().setFromObject(obj);
            const size = box.getSize(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const scale = 7.5 / maxDim;
            obj.scale.setScalar(scale);

            const scaledBox = new THREE.Box3().setFromObject(obj);
            const center = scaledBox.getCenter(new THREE.Vector3());
            obj.position.x -= center.x;
            obj.position.z -= center.z;
            obj.position.y -= scaledBox.min.y;

            const mat = new THREE.MeshStandardMaterial({
              color: 0xe8be68,
              roughness: 0.35,
              metalness: 0.3,
              wireframe
            });
            obj.traverse((child) => {
              if (child.isMesh) {
                child.material = mat;
              }
            });

            modelGroup.add(obj);
            setLoadingModel(false);
          },
          undefined,
          () => {
            buildProceduralVilla(THREE, modelGroup);
            setLoadingModel(false);
          }
        );
      } else {
        buildProceduralVilla(THREE, modelGroup);
        setLoadingModel(false);
      }

      const onPointerDown = (e) => {
        isDragging = true;
        prevPointer = { x: e.clientX, y: e.clientY };
      };
      const onPointerMove = (e) => {
        if (!isDragging) return;
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        targetRotation.y += dx * 0.008;
        targetRotation.x = Math.max(-0.2, Math.min(1.1, targetRotation.x + dy * 0.006));
        prevPointer = { x: e.clientX, y: e.clientY };
      };
      const onPointerUp = () => {
        isDragging = false;
      };

      const domEl = renderer.domElement;
      domEl.style.touchAction = 'none';
      domEl.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);

      const onResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth || 640;
        const h = container.clientHeight || 380;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };
      window.addEventListener('resize', onResize);

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (!isDragging) {
          targetRotation.y += 0.003;
        }
        currentRotation.x += (targetRotation.x - currentRotation.x) * 0.08;
        currentRotation.y += (targetRotation.y - currentRotation.y) * 0.08;
        if (modelGroup) {
          modelGroup.rotation.y = currentRotation.y;
          modelGroup.rotation.x = currentRotation.x * 0.35;
        }
        renderer.render(scene, camera);
      };
      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        domEl.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('resize', onResize);
        renderer.dispose();
      };
    };

    const loadScript = (src) =>
      new Promise((resolve, reject) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          resolve();
          return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.async = true;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });

    let cleanupFn;
    const setupThree = async () => {
      try {
        if (!window.THREE) {
          await loadScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
        }
        if (!window.THREE.OBJLoader) {
          await loadScript(
            'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/OBJLoader.js'
          );
        }
        cleanupFn = initScene(window.THREE);
      } catch (err) {
        if (window.THREE) {
          cleanupFn = initScene(window.THREE);
        } else {
          setLoadingModel(false);
        }
      }
    };

    setupThree();

    return () => {
      if (typeof cleanupFn === 'function') cleanupFn();
    };
  }, [daylight, wireframe]);

  const presetLabels = {
    exterior: lang === 'km' ? 'ខាងក្រៅ' : 'Exterior',
    aerial: lang === 'km' ? 'ពីលើអាកាស' : 'Aerial',
    poolside: lang === 'km' ? 'អាងហែលទឹក' : 'Poolside'
  };

  return (
    <div className="relative w-full h-full bg-[#0B0F17] select-none overflow-hidden">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      {loadingModel && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-semibold text-[#E8BE68] pointer-events-none">
          {lang === 'km' ? 'កំពុងទាញយកគំរូផ្ទះ 3D...' : 'Loading 3D Villa Model...'}
        </div>
      )}
      {!compact && (
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-1 pointer-events-auto bg-black/75 backdrop-blur-md border border-white/15 rounded-full p-1">
            {['exterior', 'aerial', 'poolside'].map((view) => (
              <button
                key={view}
                type="button"
                onClick={() => setCameraPreset(view)}
                className={`px-2.5 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold transition-all cursor-pointer ${
                  cameraPreset === view
                    ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold shadow'
                    : 'text-gray-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {presetLabels[view]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => setDaylight(!daylight)}
              className="px-3 py-1.5 rounded-full bg-black/75 hover:bg-black/90 border border-white/15 hover:border-[#E8BE68] text-[10px] sm:text-[11px] font-semibold text-white flex items-center gap-1.5 transition cursor-pointer"
            >
              {daylight ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E8BE68]" />
                  <span>{lang === 'km' ? 'ពេលថ្ងៃ' : 'Daylight'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#E8BE68]" />
                  <span>{lang === 'km' ? 'ពេលរាត្រី' : 'Twilight'}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setWireframe(!wireframe)}
              className={`px-3 py-1.5 rounded-full border text-[10px] sm:text-[11px] font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                wireframe
                  ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black border-[#E8BE68] font-bold'
                  : 'bg-black/75 text-white border-white/15 hover:border-[#E8BE68]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{lang === 'km' ? 'ប្លង់គ្រោង' : 'Wireframe'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// [FILE 5: src/AdminPanel.jsx] - ផ្ទាំងគ្រប់គ្រង ADMIN PANEL ដាច់ដោយឡែក (/admin)
// ============================================================================
const AdminPanel = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [saveToast, setSaveToast] = useState('');

  const [projects, setProjects] = useState(INITIAL_PROJECTS.slice(0, 3));
  const [quotes, setQuotes] = useState([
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
  ]);
  const [rates, setRates] = useState({
    economy: 280,
    standard: 375,
    luxury: 520,
    pool: 14500
  });
  const [siteInfo, setSiteInfo] = useState({
    companyName: 'SKYWORLD CAMBODIA',
    phone: '+855 12 345 678',
    email: 'info@skyworld.com',
    address: 'Phnom Penh, Cambodia',
    completedProjects: '500+',
    happyClients: '1,000+'
  });

  const [editingId, setEditingId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    tag: 'Luxury Villa',
    title: '',
    khTitle: '',
    price: '',
    width: '10m',
    length: '16m',
    area: '300 m²',
    floors: 2,
    location: 'Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85'
  });

  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem('skyworld_admin_projects');
      const savedQuotes = localStorage.getItem('skyworld_admin_quotes');
      const savedRates = localStorage.getItem('skyworld_admin_rates');
      const savedSite = localStorage.getItem('skyworld_admin_site');

      if (savedProjects) setProjects(JSON.parse(savedProjects));
      if (savedQuotes) setQuotes(JSON.parse(savedQuotes));
      if (savedRates) setRates(JSON.parse(savedRates));
      if (savedSite) setSiteInfo(JSON.parse(savedSite));
    } catch (e) {
      // Ignore storage error
    }
  }, []);

  const showToast = (msg) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 3000);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123' || password === 'skyworld2026') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('លេខសម្ងាត់មិនត្រឹមត្រូវទេ! (សាកល្បង៖ admin123)');
    }
  };

  const handleSaveProject = (e) => {
    e.preventDefault();
    const priceNum = Number(projectForm.price) || 95000;
    let updatedList;

    if (editingId) {
      updatedList = projects.map((p) =>
        p.id === editingId ? { ...projectForm, id: editingId, price: priceNum } : p
      );
      setEditingId(null);
      showToast('បានកែប្រែគម្រោងផ្ទះដោយជោគជ័យ!');
    } else {
      const newProj = {
        ...projectForm,
        id: Date.now(),
        price: priceNum
      };
      updatedList = [newProj, ...projects];
      showToast('បានបន្ថែមម៉ូដែលផ្ទះថ្មីដោយជោគជ័យ!');
    }

    setProjects(updatedList);
    localStorage.setItem('skyworld_admin_projects', JSON.stringify(updatedList));
    setProjectForm({
      tag: 'Luxury Villa',
      title: '',
      khTitle: '',
      price: '',
      width: '10m',
      length: '16m',
      area: '300 m²',
      floors: 2,
      location: 'Phnom Penh',
      image:
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85'
    });
  };

  const handleEditClick = (proj) => {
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
      location: proj.location,
      image: proj.image
    });
  };

  const handleDeleteProject = (id) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    localStorage.setItem('skyworld_admin_projects', JSON.stringify(updated));
    showToast('បានលុបគម្រោងផ្ទះរួចរាល់!');
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = quotes.map((q) => (q.id === id ? { ...q, status: newStatus } : q));
    setQuotes(updated);
    localStorage.setItem('skyworld_admin_quotes', JSON.stringify(updated));
    showToast('បានប្តូរស្ថានភាពអតិថិជន!');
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
            ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យវេបសាយ (ដាច់ដោយឡែកពីទំព័រមុខ)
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

            <a
              href="/"
              className="block text-center text-xs text-gray-400 hover:text-[#E8BE68] pt-2"
            >
              ← ត្រឡប់ទៅកាន់ទំព័រមុខវេបសាយ (Back to Website)
            </a>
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

      <aside className="w-full md:w-64 bg-[#11151E] border-b md:border-b-0 md:border-r border-white/10 p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-white/10">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F6D992] to-[#C89436] text-black font-extrabold flex items-center justify-center">
              SW
            </div>
            <div>
              <div className="text-sm font-extrabold text-white">SKYWORLD CMS</div>
              <div className="text-[10px] text-[#E8BE68]">Standalone Admin</div>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'dashboard', label: 'ទិដ្ឋភាពទូទៅ (Dashboard)', icon: LayoutDashboard },
              { id: 'projects', label: 'គ្រប់គ្រងម៉ូដែលផ្ទះ (Projects)', icon: Building2 },
              { id: 'quotes', label: 'អតិថិជនសុំតម្លៃ (Quotes)', icon: FileText },
              { id: 'pricing', label: 'តម្លៃគណនា (Calculator)', icon: DollarSign },
              { id: 'settings', label: 'ព័ត៌មានក្រុមហ៊ុន (Settings)', icon: Settings }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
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

        <div className="space-y-2 mt-6">
          <a
            href="/"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 text-xs font-bold flex items-center justify-center gap-2"
          >
            <span>មើលវេបសាយផ្ទាល់ (View Site)</span>
          </a>
          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>ចាកចេញ (Logout)</span>
          </button>
        </div>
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
                <label className="block text-xs text-gray-400 mb-1">ទទឹងផ្ទះ (Width)</label>
                <input
                  type="text"
                  value={projectForm.width}
                  onChange={(e) => setProjectForm({ ...projectForm, width: e.target.value })}
                  placeholder="10m"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">បណ្តោយផ្ទះ (Length)</label>
                <input
                  type="text"
                  value={projectForm.length}
                  onChange={(e) => setProjectForm({ ...projectForm, length: e.target.value })}
                  placeholder="16m"
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-400 mb-1">តំណភ្ជាប់រូបភាព (Image URL)</label>
                <input
                  type="text"
                  value={projectForm.image}
                  onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-[#0B0D11] border border-white/15 text-xs text-white"
                />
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
                    onClick={() => setEditingId(null)}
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
                        ទទឹង {p.width} × បណ្តោយ {p.length} • {p.location}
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="max-w-xl space-y-4">
            <h2 className="text-2xl font-extrabold text-white">
              កំណត់តម្លៃសាងសង់ក្នុង ១ ម៉ែត្រការ៉េ ($/m²)
            </h2>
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
                  localStorage.setItem('skyworld_admin_rates', JSON.stringify(rates));
                  showToast('បានរក្សាទុកតម្លៃគណនាថ្មី!');
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> រក្សាទុកតម្លៃ (Save Rates)
              </button>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-xl space-y-4">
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
                  localStorage.setItem('skyworld_admin_site', JSON.stringify(siteInfo));
                  showToast('បានរក្សាទុកព័ត៌មានក្រុមហ៊ុន!');
                }}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> រក្សាទុកការកំណត់
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

// ============================================================================
// [FILE 6: src/App.jsx] - កម្មវិធីមេនៃគេហទំព័រ (ភ្ជាប់គ្រប់ផ្នែកទាំងអស់ចូលគ្នា)
// ============================================================================
export default function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname.replace(/\/+$/, '') === '/admin';
    }
    return false;
  });

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminRoute(window.location.pathname.replace(/\/+$/, '') === '/admin');
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const [activeRoute, setActiveRoute] = useState('home');
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('en');

  const [heroSlides, setHeroSlides] = useState(INITIAL_HERO_SLIDES);
  const [projects, setProjects] = useState(INITIAL_PROJECTS);
  const [servicesList, setServicesList] = useState(INITIAL_SERVICES_LIST);
  const [blogPosts, setBlogPosts] = useState(INITIAL_BLOG_POSTS);
  const [tierRates, setTierRates] = useState({
    economy: { rate: 280, kh: 'ស្តង់ដារសន្សំសំចៃ' },
    standard: { rate: 375, kh: 'ស្តង់ដារទំនើបគុណភាពខ្ពស់' },
    luxury: { rate: 520, kh: 'ប្រណីតភាពកម្រិតកំពូល' }
  });
  const [poolPrice, setPoolPrice] = useState(14500);
  const [siteSettings, setSiteSettings] = useState({
    brandTitle: 'SKYWORLD',
    brandHighlight: 'CAMBODIA',
    brandTagline: 'Build Your Dream',
    phone: '+855 12 345 678',
    email: 'info@skyworld.com',
    address: 'Phnom Penh, Cambodia',
    statProjects: '500+',
    statClients: '1,000+',
    statYears: '15+',
    statLocation: 'Phnom Penh'
  });

  useEffect(() => {
    try {
      const savedProjects = localStorage.getItem('skyworld_admin_projects');
      const savedRates = localStorage.getItem('skyworld_admin_rates');
      const savedSite = localStorage.getItem('skyworld_admin_site');

      if (savedProjects) {
        const parsed = JSON.parse(savedProjects);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects((prev) =>
            parsed.map((item, idx) => ({
              ...prev[idx % prev.length],
              ...item,
              priceFormatted: `$${Number(item.price).toLocaleString()}`
            }))
          );
        }
      }
      if (savedRates) {
        const r = JSON.parse(savedRates);
        setTierRates({
          economy: { rate: Number(r.economy) || 280, kh: 'ស្តង់ដារសន្សំសំចៃ' },
          standard: { rate: Number(r.standard) || 375, kh: 'ស្តង់ដារទំនើបគុណភាពខ្ពស់' },
          luxury: { rate: Number(r.luxury) || 520, kh: 'ប្រណីតភាពកម្រិតកំពូល' }
        });
        if (r.pool) setPoolPrice(Number(r.pool));
      }
      if (savedSite) {
        const s = JSON.parse(savedSite);
        setSiteSettings((prev) => ({
          ...prev,
          phone: s.phone || prev.phone,
          email: s.email || prev.email,
          address: s.address || prev.address,
          statProjects: s.completedProjects || prev.statProjects,
          statClients: s.happyClients || prev.statClients
        }));
      }
    } catch (e) {
      // Ignore storage parsing issues
    }
  }, []);

  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState('interior');
  const [activeInteriorIdx, setActiveInteriorIdx] = useState(0);
  const [activeExteriorIdx, setActiveExteriorIdx] = useState(0);
  const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
  const [selectedMaterialIdx, setSelectedMaterialIdx] = useState(0);
  const [compareIds, setCompareIds] = useState([1, 2, 3]);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [dbInspectorOpen, setDbInspectorOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);
  const [quickHouseType, setQuickHouseType] = useState('');
  const [quickSize, setQuickSize] = useState('');
  const [quickLocation, setQuickLocation] = useState('Phnom Penh');

  const [calcArea, setCalcArea] = useState(240);
  const [calcFloors, setCalcFloors] = useState(2);
  const [calcTier, setCalcTier] = useState('standard');
  const [calcIncludePool, setCalcIncludePool] = useState(false);
  const [calcSavedToast, setCalcSavedToast] = useState(false);

  const [quoteForm, setQuoteForm] = useState({
    client_name: '',
    phone: '',
    project_type: 'Modern Villa',
    budget_usd: '120000',
    location: 'Phnom Penh, Cambodia'
  });

  const [mysqlQuotes, setMysqlQuotes] = useState([
    {
      id: 101,
      client_name: 'Sophea Rith',
      phone: '+855 0962477484',
      project_type: 'Modern Villa',
      budget_usd: 120000,
      location: 'Chroy Changvar, Phnom Penh'
    },
    {
      id: 102,
      client_name: 'Dara Pich',
      phone: '+855 96 442 719',
      project_type: 'Family House',
      budget_usd: 85000,
      location: 'Sen Sok, Phnom Penh'
    }
  ]);

  const openProjectModal = (project, defaultTab = 'interior') => {
    setSelectedProject(project);
    setModalTab(defaultTab);
    setActiveInteriorIdx(0);
    setActiveExteriorIdx(0);
    setSelectedRoomIdx(0);
    setSelectedMaterialIdx(0);
    setCompareIds((prev) => {
      if (prev.includes(project.id)) return prev;
      return [project.id, ...prev.slice(0, 2)];
    });
  };

  const toggleCompareProject = (projId) => {
    setCompareIds((prev) => {
      if (prev.includes(projId)) {
        return prev.length > 1 ? prev.filter((id) => id !== projId) : prev;
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), projId];
      }
      return [...prev, projId];
    });
  };

  const navigateTo = (route) => {
    setActiveRoute(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'km' : 'en'));
  };

  const uiText = {
    en: {
      home: 'Home',
      projects: 'Projects',
      services: 'Services',
      about: 'About',
      calculator: 'Calculator',
      blog: 'Blog',
      contact: 'Contact',
      tour3d: '3D Tour',
      getQuote: 'Quote',
      langBtn: 'ខ្មែរ',
      exploreProjects: 'Explore Projects',
      watchVideo: 'Watch Video',
      dreamHomeTop: 'Your Dream Home',
      dreamHomeSub: 'Our Mission',
      completedProjects: 'Completed Projects',
      happyClients: 'Happy Clients',
      yearsExperience: 'Years Experience',
      phnomPenhSub: '& Surrounding',
      ourServicesTitle: 'Our Services',
      ourServicesSub: 'Professional construction services',
      viewAllServices: 'View All Services',
      popularProjects: 'Popular Projects',
      viewAllProjects: 'View All Projects',
      whyChooseUs: 'Why Choose Us?',
      whyChooseUsSub: 'Your trusted partner in construction',
      calcTitle: 'Construction Cost Calculator',
      calcSub: 'Estimate your dream home cost',
      selectHouseType: 'Select House Type',
      selectSize: 'Select Size',
      estimatedCostLabel: 'Estimated Cost',
      lockQuoteBtn: 'Lock Quote →',
      interiorAnd3d: 'Interior & 3D',
      orderBuild: 'Order Build',
      floorsLabel: 'Floors',
      widthLabel: 'Width',
      lengthLabel: 'Length',
      getQuoteForVilla: 'Get Quote for This Villa',
      includedSpecs: 'Included Specifications'
    },
    km: {
      home: 'ទំព័រដើម',
      projects: 'គម្រោង',
      services: 'សេវាកម្ម',
      about: 'អំពីយើង',
      calculator: 'គណនា',
      blog: 'អត្ថបទ',
      contact: 'ទំនាក់ទំនង',
      tour3d: 'មើល 3D',
      getQuote: 'សុំសម្រង់តម្លៃ',
      langBtn: 'EN',
      exploreProjects: 'មើលគម្រោង',
      watchVideo: 'ទស្សនាវីដេអូ',
      dreamHomeTop: 'ផ្ទះក្នុងក្តីស្រមៃរបស់អ្នក',
      dreamHomeSub: 'គឺជាបេសកកម្មរបស់យើង',
      completedProjects: 'គម្រោងបានបញ្ចប់',
      happyClients: 'អតិថិជនពេញចិត្ត',
      yearsExperience: 'ឆ្នាំនៃបទពិសោធន៍',
      phnomPenhSub: 'និងតំបន់ជុំវិញ',
      ourServicesTitle: 'សេវាកម្មរបស់យើង',
      ourServicesSub: 'សេវាកម្មសាងសង់ប្រកបដោយវិជ្ជាជីវៈ',
      viewAllServices: 'មើលសេវាកម្មទាំងអស់',
      popularProjects: 'គម្រោងពេញនិយម',
      viewAllProjects: 'មើលគម្រោងទាំងអស់',
      whyChooseUs: 'ហេតុអ្វីជ្រើសរើសយើង?',
      whyChooseUsSub: 'ដៃគូសាងសង់ដែលអ្នកអាចទុកចិត្តបាន',
      calcTitle: 'ម៉ាស៊ីនគណនាតម្លៃសាងសង់',
      calcSub: 'ប៉ាន់ស្មានថវិកាសាងសង់ផ្ទះក្នុងក្តីស្រមៃ',
      selectHouseType: 'ជ្រើសរើសប្រភេទផ្ទះ',
      selectSize: 'ជ្រើសរើសទំហំផ្ទះ',
      estimatedCostLabel: 'តម្លៃប៉ាន់ស្មានសរុប',
      lockQuoteBtn: 'កក់សម្រង់តម្លៃ →',
      interiorAnd3d: 'រូបខាងក្នុង & 3D',
      orderBuild: 'កុម្ម៉ង់សាងសង់',
      floorsLabel: 'ជាន់',
      widthLabel: 'ទទឹង',
      lengthLabel: 'បណ្តោយ',
      getQuoteForVilla: 'សុំសម្រង់តម្លៃសម្រាប់ផ្ទះនេះ',
      includedSpecs: 'លក្ខណៈបច្ចេកទេសដែលរួមបញ្ចូល'
    }
  };

  const t = uiText[lang] || uiText.en;

  const houseTypeLabels = {
    'Modern Villa': lang === 'km' ? 'វីឡាទំនើបប្រណីត (Modern Villa)' : 'Modern Villa',
    'Family House': lang === 'km' ? 'ផ្ទះគ្រួសារទាន់សម័យ (Family House)' : 'Family House',
    'Modern House': lang === 'km' ? 'ផ្ទះម៉ូតទំនើប (Modern House)' : 'Modern House',
    'Luxury Villa': lang === 'km' ? 'វីឡាប្រណីត (Luxury Villa)' : 'Luxury Villa'
  };

  const locationLabels = {
    'Phnom Penh': lang === 'km' ? 'រាជធានីភ្នំពេញ' : 'Phnom Penh',
    'Siem Reap': lang === 'km' ? 'ខេត្តសៀមរាប' : 'Siem Reap',
    Kampot: lang === 'km' ? 'ខេត្តកំពត' : 'Kampot',
    Sihanoukville: lang === 'km' ? 'ខេត្តព្រះសីហនុ' : 'Sihanoukville'
  };

  const categoryLabels = {
    All: lang === 'km' ? 'ទាំងអស់' : 'All',
    'Luxury Villa': lang === 'km' ? 'វីឡាប្រណីត' : 'Luxury Villa',
    'Family House': lang === 'km' ? 'ផ្ទះគ្រួសារ' : 'Family House',
    'Modern House': lang === 'km' ? 'ផ្ទះទំនើប' : 'Modern House',
    'Executive Villa': lang === 'km' ? 'ភូមិគ្រឹះប្រណីត' : 'Executive Villa',
    'Resort Residence': lang === 'km' ? 'វីឡាលំហែ' : 'Resort Residence'
  };

  const prevSlide = () => {
    setHeroSlideIdx((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setHeroSlideIdx((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const currentSlide = heroSlides[heroSlideIdx] || heroSlides[0];

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'projects', label: t.projects, icon: Building2 },
    { id: 'services', label: t.services, icon: Compass },
    { id: 'about', label: t.about, icon: Info },
    { id: 'calculator', label: t.calculator, icon: Calculator },
    { id: 'blog', label: t.blog, icon: BookOpen },
    { id: 'contact', label: t.contact, icon: PhoneCall }
  ];

  const aboutServicesChecklist = [
    { en: 'House Construction', km: 'ការសាងសង់លំនៅដ្ឋាន និងវីឡា' },
    { en: 'Architectural Design', km: 'ការរចនាស្ថាបត្យកម្ម និងប្លង់សំណង់' },
    { en: 'Interior & Exterior Design', km: 'ការរចនាផ្នែកខាងក្នុង និងខាងក្រៅ' },
    { en: 'Renovation & Remodeling', km: 'ការជួសជុល និងកែលម្អសំណង់' },
    { en: '3D BIM Visualization', km: 'ការបង្ហាញគំរូ 3D និង BIM' },
    { en: 'Engineering Consultation', km: 'ការពិគ្រោះយោបល់ផ្នែកវិស្វកម្ម' }
  ];

  const aboutWorkProcess = [
    {
      step: '01',
      title: 'Consultation',
      kmTitle: 'ពិគ្រោះយោបល់ជាមួយអតិថិជន',
      desc: 'សិក្សាពីតម្រូវការ របៀបរស់នៅ ទីតាំងដី និងថវិកាផ្ទាល់ខ្លួនរបស់អតិថិជន។'
    },
    {
      step: '02',
      title: 'Design',
      kmTitle: 'រៀបចំប្លង់ និង 3D Design',
      desc: 'គូរប្លង់ស្ថាបត្យកម្ម ប្លង់គ្រឿងបង្គុំ និងបង្ហាញគំរូ 3D ឱ្យឃើញច្បាស់មុនសាងសង់។'
    },
    {
      step: '03',
      title: 'Planning',
      kmTitle: 'រៀបចំថវិកា និងសម្ភារៈ',
      desc: 'កំណត់បញ្ជីបរិមាណសម្ភារៈ (BoQ) តម្លៃច្បាស់លាស់ និងកាលវិភាគសាងសង់លម្អិត។'
    },
    {
      step: '04',
      title: 'Construction',
      kmTitle: 'ចាប់ផ្តើមសាងសង់',
      desc: 'អនុវត្តការសាងសង់តាមស្តង់ដារវិស្វកម្ម ដោយមានវិស្វករត្រួតពិនិត្យប្រចាំការដ្ឋាន។'
    },
    {
      step: '05',
      title: 'Handover',
      kmTitle: 'ប្រគល់សំណង់ជូនអតិថិជន',
      desc: 'ត្រួតពិនិត្យគុណភាពចុងក្រោយ សម្អាតប្រគល់សំណង់ និងផ្តល់ការធានាគុណភាពច្បាស់លាស់។'
    }
  ];

  const aboutWhyChooseUs = [
    {
      title: 'Quality Construction',
      kmTitle: 'គុណភាពសំណង់រឹងមាំ',
      desc: 'ប្រើប្រាស់សម្ភារៈស្តង់ដារ គ្រឿងបង្គុំច្បាស់លាស់ និងធានាគុណភាពរយៈពេលវែង។'
    },
    {
      title: 'Professional Engineering',
      kmTitle: 'វិស្វកម្មប្រកបដោយវិជ្ជាជីវៈ',
      desc: 'គណនាគ្រឿងបង្គុំ និងរៀបចំប្លង់ដោយវិស្វករ និងស្ថាបត្យករមានបទពិសោធន៍។'
    },
    {
      title: 'Transparent Pricing',
      kmTitle: 'តម្លៃច្បាស់លាស់ តម្លាភាព',
      desc: 'សម្រង់តម្លៃលម្អិតជាក់លាក់ កាត់បន្ថយការចំណាយលើសដែលមិនចាំបាច់។'
    },
    {
      title: 'Modern Technology',
      kmTitle: 'បច្ចេកវិទ្យាទំនើប (3D / BIM)',
      desc: 'មើលគំរូផ្ទះ 3D 360° និងប្លង់ 2D មុនចាប់ផ្តើមសាងសង់ដើម្បីកាត់បន្ថយកំហុស។'
    },
    {
      title: 'On-site Supervision',
      kmTitle: 'ត្រួតពិនិត្យដល់ការដ្ឋានផ្ទាល់',
      desc: 'មានវិស្វករ និងអ្នកគ្រប់គ្រងតាមដានរាល់ដំណាក់កាលសាងសង់នៅការដ្ឋាន។'
    }
  ];

  const clientTestimonials = [
    {
      client: 'លោក ហេង សុភា (Heng Sophea)',
      project: 'Modern Villa • ជ្រោយចង្វារ, ភ្នំពេញ',
      rating: '★★★★★',
      quote:
        'ក្រុមការងារ Skyworld Cambodia រៀបចំប្លង់ 3D បានស្អាត និងច្បាស់លាស់តាំងពីដំបូង។ ពេលសាងសង់ជាក់ស្តែង វិស្វករតាមដានជាប្រចាំ ថវិកាច្បាស់លាស់ ហើយប្រគល់ផ្ទះជូនបានទាន់ពេល។'
    },
    {
      client: 'អ្នកស្រី លឹម ដាលីន (Lim Dalin)',
      project: 'Family House • សែនសុខ, ភ្នំពេញ',
      rating: '★★★★★',
      quote:
        'ពេញចិត្តខ្លាំងលើការប្រឹក្សាយោបល់ និងការរៀបចំបន្ទប់ឱ្យមានខ្យល់ចេញចូលល្អ និងពន្លឺគ្រប់គ្រាន់។ រាល់សំណួរត្រូវបានឆ្លើយតបរហ័ស និងមានទំនួលខុសត្រូវខ្ពស់។'
    },
    {
      client: 'លោក ជា វិបុល (Chea Vibol)',
      project: 'Courtyard Villa • ក្រុងសៀមរាប',
      rating: '★★★★★',
      quote:
        'សំណង់រឹងមាំ ការបញ្ចប់ការងារល្អ និងមានតម្លាភាពលើសម្ភារៈសំណង់។ ខ្ញុំពិតជាណែនាំ Skyworld Cambodia សម្រាប់អ្នកដែលចង់សាងសង់ផ្ទះដោយទុកចិត្ត។'
    }
  ];

  const ourServicesChecklist = servicesList.map((srv) => (lang === 'km' ? srv.km : srv.en));

  const whyChooseUsItems =
    lang === 'km'
      ? [
          { icon: ShieldCheck, line1: 'ស្តង់ដារ', line2: 'គុណភាពខ្ពស់' },
          { icon: Handshake, line1: 'ក្រុមការងារ', line2: 'ជំនាញ' },
          { icon: Clock, line1: 'ប្រគល់ជូន', line2: 'ទាន់ពេលវេលា' },
          { icon: Headphones, line1: 'គាំទ្រ 24/7', line2: 'គ្រប់ពេល' }
        ]
      : [
          { icon: ShieldCheck, line1: 'High Quality', line2: 'Standards' },
          { icon: Handshake, line1: 'Professional', line2: 'Team' },
          { icon: Clock, line1: 'On-Time', line2: 'Delivery' },
          { icon: Headphones, line1: '24/7', line2: 'Support' }
        ];

  const baseConstructionCost = calcArea * tierRates[calcTier].rate + (calcFloors - 1) * 6500;
  const design3DFee = 2500;
  const currentPoolCost = calcIncludePool ? poolPrice : 0;
  const estimatedTotal = baseConstructionCost + design3DFee + currentPoolCost;

  const quickSizeMap = {
    '120 m²': 120,
    '180 m²': 180,
    '250 m²': 250,
    '350 m²': 350
  };
  const quickLocationMult = {
    'Phnom Penh': 1.0,
    'Siem Reap': 1.05,
    Kampot: 1.03,
    Sihanoukville: 1.08
  };
  const quickHouseBase = {
    'Modern Villa': 390,
    'Family House': 340,
    'Modern House': 320,
    'Luxury Villa': 420
  };

  const hasQuickSelection = Boolean(quickHouseType || quickSize);
  const quickEstimateAmount = hasQuickSelection
    ? Math.round(
        (quickHouseBase[quickHouseType] || 360) *
          (quickSizeMap[quickSize] || 200) *
          (quickLocationMult[quickLocation] || 1.0)
      )
    : null;

  const handleSaveEstimateToQuote = () => {
    setCalcSavedToast(true);
    setQuoteForm((prev) => ({
      ...prev,
      project_type: `${calcFloors}-Story ${calcTier.toUpperCase()} Villa (${calcArea} m²)`,
      budget_usd: String(estimatedTotal)
    }));
    setTimeout(() => {
      setCalcSavedToast(false);
      setQuoteModalOpen(true);
    }, 350);
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      client_name: quoteForm.client_name || 'Guest Client',
      phone: quoteForm.phone || '+855 12 000 000',
      budget_usd: Number(quoteForm.budget_usd) || 120000,
      location: quoteForm.location || 'Phnom Penh, Cambodia'
    };

    try {
      if (typeof window !== 'undefined' && window.supabase) {
        const { data, error } = await window.supabase
          .from('consultations')
          .insert([payload])
          .select();

        if (error) {
          setToastMessage('បរាជ័យក្នុងការរក្សាទុក៖ ' + error.message);
          setTimeout(() => setToastMessage(''), 3500);
          return;
        }

        const savedRow = data?.[0] || {
          id: 100 + mysqlQuotes.length + 1,
          project_type: quoteForm.project_type || 'Modern Villa',
          ...payload
        };

        setMysqlQuotes((prev) => [
          { ...savedRow, project_type: quoteForm.project_type || 'Modern Villa' },
          ...prev
        ]);
      } else {
        setMysqlQuotes((prev) => [
          {
            id: 100 + prev.length + 1,
            project_type: quoteForm.project_type || 'Modern Villa',
            ...payload
          },
          ...prev
        ]);
      }
    } catch (err) {
      setMysqlQuotes((prev) => [
        {
          id: 100 + prev.length + 1,
          project_type: quoteForm.project_type || 'Modern Villa',
          ...payload
        },
        ...prev
      ]);
    }

    setQuoteSubmitted(true);
    setTimeout(() => {
      setQuoteSubmitted(false);
      setQuoteModalOpen(false);
    }, 1500);
  };

  const statsList = [
    { icon: Home, value: siteSettings.statProjects, label: t.completedProjects },
    { icon: Users, value: siteSettings.statClients, label: t.happyClients },
    { icon: Trophy, value: siteSettings.statYears, label: t.yearsExperience },
    {
      icon: MapPin,
      value: lang === 'km' ? 'ភ្នំពេញ' : siteSettings.statLocation,
      label: t.phnomPenhSub
    }
  ];

  if (isAdminRoute) {
    return <AdminPanel />;
  }

  const comparedProjects = projects.filter((p) => compareIds.includes(p.id));

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#0B0D11] text-white font-sans antialiased selection:bg-[#E8BE68] selection:text-black pb-16 xl:pb-0">
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 px-4 py-3 rounded-xl bg-red-950/95 border border-red-500/50 text-xs font-semibold text-white shadow-2xl">
          {toastMessage}
        </div>
      )}

      {/* ====================================================================
          1. TOP HEADER / NAVBAR
         ==================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-[#0B0D11]/95 backdrop-blur-md border-b border-[#E8BE68]/25">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left focus:outline-none min-w-0 shrink cursor-pointer"
          >
            <BrandLogo
              brandTitle={siteSettings.brandTitle}
              brandHighlight={siteSettings.brandHighlight}
              brandTagline={siteSettings.brandTagline}
            />
          </button>

          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-[#0B0D11] font-bold shadow-[0_2px_14px_rgba(232,190,104,0.3)]'
                      : 'text-gray-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle Language"
              className="px-2 sm:px-3 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1 whitespace-nowrap text-white bg-white/[0.06] hover:bg-[#E8BE68]/15 border border-[#E8BE68]/40 hover:border-[#E8BE68] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#E8BE68]/60 cursor-pointer"
            >
              <span>{t.langBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateTo('walkthrough')}
              className="group hidden sm:inline-flex px-3.5 py-2 rounded-xl text-xs font-semibold items-center gap-1.5 whitespace-nowrap text-[#E8BE68] bg-gradient-to-b from-white/[0.06] to-white/[0.02] hover:to-[#E8BE68]/15 border border-[#E8BE68]/35 hover:border-[#E8BE68] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#E8BE68]/60 cursor-pointer"
            >
              <Box className="w-3.5 h-3.5 group-hover:scale-110 transition-transform shrink-0" />
              <span>{t.tour3d}</span>
            </button>

            <button
              type="button"
              onClick={() => setDbInspectorOpen(true)}
              className="group hidden md:inline-flex px-3.5 py-2 rounded-xl text-xs font-semibold items-center gap-1.5 whitespace-nowrap text-gray-200 bg-gradient-to-b from-white/[0.06] to-white/[0.02] hover:bg-white/[0.09] border border-white/15 hover:border-[#E8BE68]/50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#E8BE68]/60 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5 text-[#E8BE68] group-hover:scale-110 transition-transform shrink-0" />
              <span>API/DB</span>
            </button>

            <a
              href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap text-gray-200 hover:text-[#E8BE68] hover:bg-white/[0.05] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>{siteSettings.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setQuoteModalOpen(true)}
              className="group relative overflow-hidden px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-gradient-to-r from-[#F6D992] via-[#E8BE68] to-[#C89436] text-[#0B0D11] font-extrabold text-[11px] sm:text-xs flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shadow-[0_4px_20px_rgba(232,190,104,0.38)] hover:brightness-110 transition duration-200 focus:outline-none focus:ring-2 focus:ring-[#F6D992] cursor-pointer"
            >
              <span className="relative">{t.getQuote}</span>
              <ArrowRight className="relative w-3 h-3 sm:w-3.5 sm:h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="xl:hidden p-1.5 sm:p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-gray-200 hover:text-[#E8BE68] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0E1118] border-t border-white/10 px-4 py-4 space-y-1.5 shadow-2xl">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`w-full px-4 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold'
                      : 'text-gray-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  <ArrowRight className="w-4 h-4 opacity-60" />
                </button>
              );
            })}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => navigateTo('walkthrough')}
                className="px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 text-[#E8BE68] bg-white/[0.04] border border-white/10 cursor-pointer"
              >
                <Box className="w-4 h-4" />
                <span>{t.tour3d}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setDbInspectorOpen(true);
                }}
                className="px-3 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 text-gray-200 bg-white/[0.04] border border-white/10 cursor-pointer"
              >
                <Database className="w-4 h-4 text-[#E8BE68]" />
                <span>API/DB</span>
              </button>
            </div>
            <a
              href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
              className="mt-2 w-full px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 text-[#E8BE68] bg-[#E8BE68]/10 border border-[#E8BE68]/30"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>
                {lang === 'km' ? 'ទូរស័ព្ទ៖' : 'Call:'} {siteSettings.phone}
              </span>
            </a>
          </div>
        )}
      </header>

      {/* ====================================================================
          MAIN ROUTE CONTENT
         ==================================================================== */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {activeRoute === 'home' && (
          <>
            {/* ==============================================================
                2. FULL-BLEED HERO BANNER
               ============================================================== */}
            <section className="relative w-full min-h-[420px] sm:min-h-[490px] lg:min-h-[545px] flex items-center overflow-hidden border-b border-[#E8BE68]/45 bg-[#0B0D11]">
              <img
                src={currentSlide.image}
                alt={currentSlide.titleMain}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-right sm:object-center transition-all duration-700"
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, #0B0D11 0%, rgba(11,13,17,0.97) 34%, rgba(11,13,17,0.72) 58%, rgba(11,13,17,0.18) 82%, rgba(11,13,17,0.05) 100%)'
                }}
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,13,17,0.35) 0%, rgba(11,13,17,0) 35%, rgba(11,13,17,0) 72%, #0B0D11 100%)'
                }}
              />

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="flex absolute left-1.5 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-gradient-to-r hover:from-[#F6D992] hover:to-[#C89436] hover:text-black border border-white/25 hover:border-transparent text-white items-center justify-center shadow-lg transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Slide"
                className="flex absolute right-1.5 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-black/65 hover:bg-gradient-to-r hover:from-[#F6D992] hover:to-[#C89436] hover:text-black border border-white/25 hover:border-transparent text-white items-center justify-center shadow-lg transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </button>

              <div className="relative z-10 max-w-[1380px] mx-auto px-9 sm:px-14 lg:px-16 w-full py-10 sm:py-12">
                <div className="text-right mb-3 sm:hidden select-none pointer-events-none transform -rotate-3 pr-1">
                  <div className="font-serif italic text-sm text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    {t.dreamHomeTop}
                  </div>
                  <div className="font-serif italic text-xs text-[#E8BE68] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                    {t.dreamHomeSub}
                  </div>
                </div>

                <div className="max-w-[78%] sm:max-w-xl relative">
                  <div className="flex items-end gap-2 sm:gap-3 mb-1.5 min-w-0">
                    <span className="text-[10px] sm:text-sm font-bold tracking-[0.14em] sm:tracking-[0.18em] text-[#E8BE68] uppercase shrink-0">
                      {lang === 'km' ? currentSlide.khEyebrow : currentSlide.eyebrow}
                    </span>
                    <svg
                      viewBox="0 0 220 46"
                      className="hidden sm:block w-28 sm:w-52 h-auto text-[#E8BE68] opacity-95 pointer-events-none -mb-0.5 sm:-mb-1 shrink"
                      fill="none"
                    >
                      <path
                        d="M0 36 H92 L146 6 L202 36 H218"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <rect
                        x="140"
                        y="20"
                        width="11"
                        height="11"
                        stroke="currentColor"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M145.5 20V31M140 25.5H151"
                        stroke="currentColor"
                        strokeWidth="1.1"
                      />
                    </svg>
                  </div>

                  <h1 className="text-[28px] sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.12] sm:leading-[1.06] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                    {lang === 'km' ? currentSlide.khTitleMain : currentSlide.titleMain}
                    <span className="block text-[#E8BE68] mt-0.5">
                      {lang === 'km' ? currentSlide.khTitleHighlight : currentSlide.titleHighlight}
                    </span>
                  </h1>

                  <p className="mt-2.5 sm:mt-3 text-sm sm:text-2xl font-bold text-white tracking-wide leading-relaxed">
                    {currentSlide.khmerSub}
                  </p>

                  <p className="mt-1.5 text-[11px] sm:text-sm text-gray-200 tracking-wide">
                    {lang === 'km' ? currentSlide.khTagline : currentSlide.tagline}
                  </p>

                  <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
                    <button
                      type="button"
                      onClick={() => navigateTo('projects')}
                      className="group relative overflow-hidden px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#F6D992] via-[#E8BE68] to-[#C89436] text-[#0B0D11] font-extrabold text-[11px] sm:text-sm inline-flex items-center justify-center gap-1.5 sm:gap-2 shadow-[0_6px_22px_rgba(232,190,104,0.35)] hover:brightness-110 transition cursor-pointer whitespace-nowrap"
                    >
                      <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span>{t.exploreProjects}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setVideoModalOpen(true)}
                      className="group px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#12151C]/90 hover:bg-[#1B202C] border border-[#E8BE68]/65 hover:border-[#F6D992] text-white font-semibold text-[11px] sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg transition cursor-pointer whitespace-nowrap"
                    >
                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#F6D992] to-[#C89436] text-[#0B0D11] flex items-center justify-center shrink-0">
                        <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                      </span>
                      <span>{t.watchVideo}</span>
                    </button>
                  </div>
                </div>

                <div className="hidden sm:block absolute top-8 right-12 lg:right-16 text-center select-none pointer-events-none transform -rotate-6">
                  <div className="font-serif italic text-2xl lg:text-3xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    {t.dreamHomeTop}
                  </div>
                  <div className="font-serif italic text-xl lg:text-2xl text-[#E8BE68] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    {t.dreamHomeSub}
                  </div>
                  <div className="mt-1 mx-auto w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#E8BE68] to-transparent" />
                </div>
              </div>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHeroSlideIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      heroSlideIdx === idx
                        ? 'w-7 bg-[#E8BE68]'
                        : 'w-2 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </section>

            {/* ==============================================================
                3. STATS STRIP (CONTINUOUS MARQUEE)
               ============================================================== */}
            <section className="w-full bg-[#11141C] border-b border-[#E8BE68]/35 overflow-hidden py-3.5 sm:py-4 relative">
              <style>{`
                @keyframes statsMarquee {
                  0% { transform: translate3d(0, 0, 0); }
                  100% { transform: translate3d(-50%, 0, 0); }
                }
                .animate-stats-marquee {
                  display: flex;
                  width: max-content;
                  will-change: transform;
                  animation: statsMarquee 18s linear infinite;
                }
                .animate-stats-marquee:hover {
                  animation-play-state: paused;
                }
              `}</style>

              <div className="animate-stats-marquee items-center">
                {[0, 1].map((loopIndex) => (
                  <div
                    key={loopIndex}
                    className="flex items-center shrink-0 gap-8 sm:gap-16 pr-8 sm:pr-16"
                  >
                    {statsList.map((st, i) => {
                      const StIcon = st.icon;
                      return (
                        <div
                          key={`${loopIndex}-${i}`}
                          className="flex items-center gap-3 sm:gap-3.5 border-l border-white/15 pl-6 sm:pl-12 shrink-0"
                        >
                          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#E8BE68]/12 border border-[#E8BE68]/35 flex items-center justify-center shrink-0">
                            <StIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#E8BE68]" />
                          </div>
                          <div className="whitespace-nowrap">
                            <div className="text-base sm:text-xl font-extrabold text-white leading-tight">
                              {st.value}
                            </div>
                            <div className="text-[11px] text-gray-400">{st.label}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </section>

            {/* ==============================================================
                4. MIDDLE SECTION (Our Services + Popular Projects)
               ============================================================== */}
            <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 rounded-2xl bg-[#12151C] border border-[#E8BE68]/30 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center shadow-xl">
                  <div className="sm:col-span-6 flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-start gap-2.5">
                        <span className="w-1 h-9 rounded-full bg-[#E8BE68] mt-0.5 shrink-0" />
                        <div>
                          <h2 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                            {t.ourServicesTitle}
                          </h2>
                          <p className="text-[11px] text-gray-400 mt-0.5">{t.ourServicesSub}</p>
                        </div>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {ourServicesChecklist.map((serviceName, idx) => (
                          <li
                            key={idx}
                            onClick={() => navigateTo('services')}
                            className="flex items-center gap-2.5 text-xs font-medium text-gray-200 hover:text-[#E8BE68] cursor-pointer transition"
                          >
                            <span className="w-4 h-4 rounded-full bg-[#E8BE68] text-black flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5 stroke-[3]" />
                            </span>
                            <span>{serviceName}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => navigateTo('services')}
                        className="group relative overflow-hidden w-full sm:w-auto justify-center px-4 py-2.5 rounded-full bg-gradient-to-r from-[#F6D992] via-[#E8BE68] to-[#C89436] text-[#0B0D11] font-bold text-xs inline-flex items-center gap-1.5 shadow-[0_4px_18px_rgba(232,190,104,0.32)] hover:shadow-[0_6px_24px_rgba(232,190,104,0.5)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F6D992] cursor-pointer"
                      >
                        <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12" />
                        <span className="relative">{t.viewAllServices}</span>
                        <ArrowRight className="relative w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>

                  <div
                    onClick={() => setVideoModalOpen(true)}
                    className="sm:col-span-6 relative h-48 sm:h-full min-h-[195px] sm:min-h-[225px] rounded-xl overflow-hidden border border-[#E8BE68]/35 cursor-pointer group"
                    title="Launch Interactive 3D Villa Walkthrough"
                  >
                    <img
                      src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85"
                      alt="Luxury Modern Living Room"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/85 group-hover:bg-gradient-to-br group-hover:from-[#F6D992] group-hover:to-[#C89436] border-2 border-white text-[#0B0D11] flex items-center justify-center shadow-[0_0_28px_rgba(0,0,0,0.65)] transition-all duration-300 group-hover:scale-110">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                      <span className="w-1.5 h-6 rounded-full bg-[#E8BE68] shrink-0" />
                      <h2 className="text-lg sm:text-2xl font-extrabold text-white truncate">
                        {t.popularProjects}
                      </h2>
                      <span className="hidden sm:inline-block w-12 h-[1.5px] bg-[#E8BE68]/65 ml-1" />
                    </div>

                    <button
                      type="button"
                      onClick={() => navigateTo('projects')}
                      className="group text-xs font-semibold text-gray-200 hover:text-[#E8BE68] flex items-center gap-1.5 shrink-0 transition cursor-pointer"
                    >
                      <span>{t.viewAllProjects}</span>
                      <span className="w-5 h-5 rounded-full bg-gradient-to-br from-[#F6D992] to-[#C89436] text-[#0B0D11] flex items-center justify-center group-hover:translate-x-0.5 transition-transform shadow">
                        <ArrowRight className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3.5 flex-1">
                    {projects.slice(0, 4).map((project) => (
                      <div
                        key={project.id}
                        onClick={() => openProjectModal(project, 'interior')}
                        className="group cursor-pointer rounded-2xl overflow-hidden bg-[#12151C] border border-[#E8BE68]/30 hover:border-[#E8BE68] transition-all duration-300 flex flex-col justify-between shadow-lg"
                      >
                        <div className="relative h-32 sm:h-40 overflow-hidden">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#12151C] via-transparent to-black/20" />

                          <span className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 px-2 sm:px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#F3D184] to-[#D4A349] text-black text-[9px] sm:text-[10px] font-bold shadow">
                            {lang === 'km' ? project.khTag : project.tag}
                          </span>
                          <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-semibold text-gray-200">
                            {project.width} × {project.length}
                          </span>
                        </div>

                        <div className="p-2.5 sm:p-3.5 pt-1.5 sm:pt-2 flex items-end justify-between gap-1.5">
                          <div className="min-w-0">
                            <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#E8BE68] transition truncate">
                              {lang === 'km' ? project.khTitle : project.title}
                            </h3>
                            <div className="text-[10px] text-gray-400 mt-0.5">
                              {t.widthLabel} {project.width} × {t.lengthLabel} {project.length}
                            </div>
                            <div className="text-sm sm:text-base font-extrabold text-[#E8BE68] mt-0.5">
                              {project.priceFormatted}
                            </div>
                          </div>

                          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br from-[#F6D992] to-[#C89436] text-[#0B0D11] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 group-hover:scale-105 transition-transform shadow">
                            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* ==============================================================
                5. BOTTOM SECTION (Left Why Choose Us?, Right Cost Calculator)
               ============================================================== */}
            <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-7">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-5 rounded-2xl bg-[#12151C] border border-[#E8BE68]/30 p-4 sm:p-5 flex flex-col justify-between shadow-xl">
                  <div className="flex items-start gap-2.5">
                    <span className="w-1 h-9 rounded-full bg-[#E8BE68] mt-0.5 shrink-0" />
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                        {t.whyChooseUs}
                      </h2>
                      <p className="text-xs text-gray-400 mt-0.5">{t.whyChooseUsSub}</p>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-2 text-center">
                    {whyChooseUsItems.map((item, idx) => {
                      const BadgeIcon = item.icon;
                      return (
                        <div
                          key={idx}
                          className="p-3 sm:p-2.5 rounded-xl bg-[#161A23] border border-white/[0.06] hover:border-[#E8BE68]/45 flex flex-col items-center justify-center gap-2 transition"
                        >
                          <BadgeIcon className="w-6 h-6 text-[#E8BE68]" />
                          <div className="text-[11px] font-semibold text-gray-200 leading-tight">
                            <div>{item.line1}</div>
                            <div>{item.line2}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-2xl bg-gradient-to-r from-[#12151C] via-[#171B24] to-[#231D14] border border-[#E8BE68]/45 p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between shadow-xl">
                  <div className="relative z-10 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#E8BE68]/15 border border-[#E8BE68]/45 flex items-center justify-center shrink-0">
                        <Calculator className="w-5 h-5 text-[#E8BE68]" />
                      </div>
                      <div>
                        <h2 className="text-base sm:text-xl font-extrabold text-white leading-tight">
                          {t.calcTitle}
                        </h2>
                        <p className="text-xs text-gray-400">{t.calcSub}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      <div className="relative">
                        <Home className="w-3.5 h-3.5 text-[#C5922E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={quickHouseType}
                          onChange={(e) => setQuickHouseType(e.target.value)}
                          className="w-full appearance-none pl-8 pr-7 py-2.5 rounded-lg bg-[#F4F5F7] text-[#0B0D11] font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-[#E8BE68] cursor-pointer shadow-sm"
                        >
                          <option value="">{t.selectHouseType}</option>
                          <option value="Modern Villa">{houseTypeLabels['Modern Villa']}</option>
                          <option value="Family House">{houseTypeLabels['Family House']}</option>
                          <option value="Modern House">{houseTypeLabels['Modern House']}</option>
                          <option value="Luxury Villa">{houseTypeLabels['Luxury Villa']}</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-700 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>

                      <div className="relative">
                        <Sliders className="w-3.5 h-3.5 text-[#C5922E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={quickSize}
                          onChange={(e) => setQuickSize(e.target.value)}
                          className="w-full appearance-none pl-8 pr-7 py-2.5 rounded-lg bg-[#F4F5F7] text-[#0B0D11] font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-[#E8BE68] cursor-pointer shadow-sm"
                        >
                          <option value="">{t.selectSize}</option>
                          <option value="120 m²">{lang === 'km' ? '១២០ ម៉ែត្រការ៉េ (120 m²)' : '120 sqm'}</option>
                          <option value="180 m²">{lang === 'km' ? '១៨០ ម៉ែត្រការ៉េ (180 m²)' : '180 sqm'}</option>
                          <option value="250 m²">{lang === 'km' ? '២៥០ ម៉ែត្រការ៉េ (250 m²)' : '250 sqm'}</option>
                          <option value="350 m²">{lang === 'km' ? '៣៥០ ម៉ែត្រការ៉េ (350 m²)' : '350 sqm'}</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-700 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>

                      <div className="relative">
                        <MapPin className="w-3.5 h-3.5 text-[#C5922E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <select
                          value={quickLocation}
                          onChange={(e) => setQuickLocation(e.target.value)}
                          className="w-full appearance-none pl-8 pr-7 py-2.5 rounded-lg bg-[#F4F5F7] text-[#0B0D11] font-semibold text-xs focus:outline-none focus:ring-2 focus:ring-[#E8BE68] cursor-pointer shadow-sm"
                        >
                          <option value="Phnom Penh">{locationLabels['Phnom Penh']}</option>
                          <option value="Siem Reap">{locationLabels['Siem Reap']}</option>
                          <option value="Kampot">{locationLabels.Kampot}</option>
                          <option value="Sihanoukville">{locationLabels.Sihanoukville}</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-700 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {quickEstimateAmount !== null && (
                      <div className="mt-3 px-3.5 py-2.5 rounded-lg bg-black/75 border border-[#E8BE68]/50 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-gray-200">
                          {t.estimatedCostLabel} (
                          {quickHouseType
                            ? houseTypeLabels[quickHouseType]
                            : lang === 'km'
                            ? 'វីឡាផ្ទាល់ខ្លួន'
                            : 'Custom Villa'}{' '}
                          • {quickSize || '200 m²'} • {locationLabels[quickLocation]}):{' '}
                          <span className="text-sm font-extrabold text-[#E8BE68] ml-1">
                            ${quickEstimateAmount.toLocaleString()}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setQuoteForm({
                              ...quoteForm,
                              project_type: quickHouseType || 'Modern Villa',
                              budget_usd: String(quickEstimateAmount),
                              location: quickLocation
                            });
                            setQuoteModalOpen(true);
                          }}
                          className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-[#0B0D11] font-bold text-[11px] hover:brightness-110 transition shadow cursor-pointer"
                        >
                          {t.lockQuoteBtn}
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="hidden md:block absolute right-0 bottom-0 top-0 w-52 pointer-events-none">
                    <img
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=85"
                      alt="Modern House and Blueprints"
                      className="w-full h-full object-cover opacity-65"
                      style={{
                        maskImage: 'linear-gradient(to right, transparent 0%, black 48%)',
                        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 48%)'
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {/* ==================================================================
            MULTI-PAGE VIEWS
           ================================================================== */}
        {activeRoute === 'projects' && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8">
              <div>
                <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                  {lang === 'km'
                    ? 'ស្នាដៃស្ថាបត្យកម្ម • គម្រោងសាងសង់ពិតប្រាកដ'
                    : 'ARCHITECTURAL PORTFOLIO • MYSQL LIVE CATALOG'}
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                  {lang === 'km'
                    ? 'គម្រោងវីឡាទំនើប និងគេហដ្ឋានដែលបានសាងសង់'
                    : 'COMPLETED AND TURNKEY VILLA PROJECTS'}
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                {['All', 'Luxury Villa', 'Family House', 'Modern House', 'Executive Villa'].map(
                  (cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setProjectFilter(cat)}
                      className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                        projectFilter === cat
                          ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold shadow'
                          : 'bg-[#131824] text-gray-300 border border-white/10 hover:border-[#E5B95C]/50'
                      }`}
                    >
                      {categoryLabels[cat] || cat}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {projects
                .filter((p) => projectFilter === 'All' || p.tag === projectFilter)
                .map((project) => (
                  <div
                    key={project.id}
                    className="rounded-2xl overflow-hidden bg-[#121722] border border-white/10 hover:border-[#E5B95C]/60 transition flex flex-col justify-between shadow-xl"
                  >
                    <div
                      onClick={() => openProjectModal(project, 'interior')}
                      className="relative h-52 sm:h-56 overflow-hidden cursor-pointer"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-xs font-semibold text-[#E5B95C] border border-[#E5B95C]/30">
                        {lang === 'km' ? project.khTag : project.tag}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 text-xs text-gray-200">
                        {project.width} × {project.length} ({project.area}) • {project.floors}{' '}
                        {t.floorsLabel}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white">
                            {lang === 'km' ? project.khTitle : project.title}
                          </h3>
                          <span className="text-lg sm:text-xl font-extrabold text-[#E5B95C]">
                            {project.priceFormatted}
                          </span>
                        </div>
                        <div className="text-xs text-[#E5B95C]/90 mt-0.5">
                          {lang === 'km' ? project.title : project.khTitle} • {t.widthLabel}{' '}
                          {project.width} × {t.lengthLabel} {project.length}
                        </div>
                        <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => openProjectModal(project, 'interior')}
                          className="px-3.5 sm:px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#E5B95C]" />
                          <span>{t.interiorAnd3d}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setQuoteForm({
                              ...quoteForm,
                              project_type: project.title,
                              budget_usd: String(project.price)
                            });
                            setQuoteModalOpen(true);
                          }}
                          className="px-4 py-2 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black text-xs font-bold transition shadow cursor-pointer"
                        >
                          {t.orderBuild}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {activeRoute === 'about' && (
          <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
            {/* 1. COMPANY OVERVIEW + HERO HEADER */}
            <div className="rounded-3xl bg-gradient-to-br from-[#131824] via-[#121620] to-[#1D1810] border border-[#E8BE68]/40 p-6 sm:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8BE68]/12 border border-[#E8BE68]/35 text-[11px] font-bold tracking-[0.18em] text-[#E8BE68] uppercase">
                    <span>01 — ABOUT US</span>
                    <span>•</span>
                    <span>
                      {siteSettings.brandTitle} {siteSettings.brandHighlight}
                    </span>
                  </div>

                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                    Building Dreams, Creating Futures.
                    <span className="block text-lg sm:text-2xl text-[#E8BE68] mt-1.5 font-bold">
                      កសាងក្តីស្រមៃ បង្កើតអនាគតដ៏រឹងមាំជាមួយ Skyworld Cambodia
                    </span>
                  </h1>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    <strong className="text-white">អំពីក្រុមហ៊ុន (Company Overview):</strong>{' '}
                    Skyworld Cambodia គឺជាក្រុមហ៊ុនសាងសង់លំនៅដ្ឋាន វីឡាទំនើប
                    រចនាស្ថាបត្យកម្ម ផ្នែកខាងក្នុង និងប្រព័ន្ធបង្ហាញគំរូ 3D BIM
                    ដែលប្តេជ្ញាចិត្តខ្ពស់លើគុណភាពសំណង់ សុវត្ថិភាពរចនាសម្ព័ន្ធ
                    និងភាពទៀងត្រង់លើថវិការបស់អតិថិជន។ ដោយមានក្រុមស្ថាបត្យករ វិស្វករជំនាញ
                    និងក្រុមការងារការដ្ឋានដែលមានបទពិសោធន៍ផ្ទាល់ យើងប្រែក្លាយគំនិតផ្ទះក្នុងក្តីស្រមៃរបស់អ្នកឱ្យក្លាយជាសំណង់ពិតប្រាកដប្រកបដោយទំនុកចិត្ត។
                  </p>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('projects')}
                      className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-[#0B0D11] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow hover:brightness-110 transition cursor-pointer"
                    >
                      <span>{t.exploreProjects}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuoteModalOpen(true)}
                      className="px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-[#E8BE68]/40 text-white font-semibold text-xs sm:text-sm transition cursor-pointer"
                    >
                      {lang === 'km' ? 'ស្នើសុំប្រឹក្សាគម្រោង' : 'Request Consultation'}
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85"
                    alt="Modern Architectural Studio"
                    className="h-44 sm:h-52 w-full object-cover rounded-2xl border border-[#E8BE68]/35 shadow-lg"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"
                    alt="Luxury Villa Architecture"
                    className="h-44 sm:h-52 w-full object-cover rounded-2xl border border-[#E8BE68]/35 shadow-lg mt-4"
                  />
                </div>
              </div>
            </div>

            {/* 2. OUR MISSION & VISION */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-7 rounded-full bg-[#E8BE68]" />
                <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                  Our Mission &amp; Vision{' '}
                  <span className="text-sm sm:text-lg font-semibold text-[#E8BE68]">
                    (បេសកកម្ម និងចក្ខុវិស័យ)
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl bg-[#121722] border border-[#E8BE68]/35 p-6 space-y-3 shadow-xl">
                  <div className="w-11 h-11 rounded-xl bg-[#E8BE68]/15 border border-[#E8BE68]/40 flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-[#E8BE68]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    Our Mission — បេសកកម្មរបស់យើង
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    បេសកកម្មក្នុងការសាងសង់ប្រកបដោយគុណភាព សុវត្ថិភាពរចនាសម្ព័ន្ធ
                    ការរចនាស្ថាបត្យកម្មទំនើប និងការផ្តល់ដំណោះស្រាយសំណង់ដែលមានតម្លាភាព ថវិកាច្បាស់លាស់
                    និងការគាំទ្រយ៉ាងយកចិត្តទុកដាក់ដល់អតិថិជនគ្រប់ដំណាក់កាល។
                  </p>
                </div>

                <div className="rounded-2xl bg-[#121722] border border-[#E8BE68]/35 p-6 space-y-3 shadow-xl">
                  <div className="w-11 h-11 rounded-xl bg-[#E8BE68]/15 border border-[#E8BE68]/40 flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-[#E8BE68]" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">
                    Our Vision — ចក្ខុវិស័យរបស់យើង
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    ចក្ខុវិស័យក្លាយជាក្រុមហ៊ុនសាងសង់ និងរចនាស្ថាបត្យកម្មឈានមុខគេនៅកម្ពុជា
                    ដែលត្រូវបានអតិថិជនជឿជាក់បំផុតលើគុណភាពសំណង់ នវានុវត្តន៍ 3D/BIM
                    និងការបង្កើតលំនៅដ្ឋានប្រណីតដែលមាននិរន្តរភាពយូរអង្វែង។
                  </p>
                </div>
              </div>
            </div>

            {/* 3. COMPANY STATISTICS */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-7 rounded-full bg-[#E8BE68]" />
                <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                  Company Statistics{' '}
                  <span className="text-sm sm:text-lg font-semibold text-[#E8BE68]">
                    (ស្ថិតិ និងសមិទ្ធផលក្រុមហ៊ុន)
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    value: siteSettings.statProjects || '50+',
                    label: 'Completed Projects',
                    kmLabel: 'គម្រោងសាងសង់បានបញ្ចប់',
                    icon: Home
                  },
                  {
                    value: '30+',
                    label: 'Professional Team',
                    kmLabel: 'វិស្វករ និងអ្នកជំនាញ',
                    icon: Users
                  },
                  {
                    value: siteSettings.statYears || '15+',
                    label: 'Years Experience',
                    kmLabel: 'ឆ្នាំនៃបទពិសោធន៍សំណង់',
                    icon: Trophy
                  },
                  {
                    value: '95%',
                    label: 'Client Satisfaction',
                    kmLabel: 'កម្រិតពេញចិត្តរបស់អតិថិជន',
                    icon: CheckCircle2
                  }
                ].map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl bg-[#121722] border border-[#E8BE68]/35 p-5 flex flex-col justify-between shadow-xl hover:border-[#E8BE68] transition"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl sm:text-4xl font-extrabold text-[#E8BE68]">
                          {stat.value}
                        </span>
                        <div className="w-10 h-10 rounded-xl bg-[#E8BE68]/12 border border-[#E8BE68]/30 flex items-center justify-center">
                          <StatIcon className="w-5 h-5 text-[#E8BE68]" />
                        </div>
                      </div>
                      <div className="mt-3">
                        <div className="text-xs sm:text-sm font-bold text-white">{stat.label}</div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{stat.kmLabel}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4. OUR SERVICES */}
            <div className="rounded-2xl bg-[#121722] border border-[#E8BE68]/30 p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-7 rounded-full bg-[#E8BE68]" />
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                      Our Core Services (សេវាកម្មសំខាន់ៗរបស់យើង)
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      គ្រប់ដំណាក់កាលចាប់ពីការរចនាប្លង់ 3D រហូតដល់ការសាងសង់ពេញលេញ
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => navigateTo('services')}
                  className="px-4 py-2 rounded-full bg-[#E8BE68]/15 hover:bg-[#E8BE68]/25 border border-[#E8BE68]/40 text-xs font-bold text-[#E8BE68] transition cursor-pointer"
                >
                  {t.viewAllServices} →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {aboutServicesChecklist.map((srv, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#0D111A] border border-white/10 hover:border-[#E8BE68]/50 flex items-start gap-3 transition"
                  >
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#F6D992] to-[#C89436] text-black flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <div>
                      <div className="text-sm font-bold text-white">{srv.en}</div>
                      <div className="text-xs text-[#E8BE68] mt-0.5">{srv.km}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. OUR WORK PROCESS (5 STEPS) */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-7 rounded-full bg-[#E8BE68]" />
                <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                  Our Work Process — 5 Steps{' '}
                  <span className="text-sm sm:text-lg font-semibold text-[#E8BE68]">
                    (ដំណើរការធ្វើការ ៥ ជំហាន)
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {aboutWorkProcess.map((proc) => (
                  <div
                    key={proc.step}
                    className="rounded-2xl bg-[#121722] border border-white/10 hover:border-[#E8BE68]/60 p-5 flex flex-col justify-between shadow-lg transition"
                  >
                    <div>
                      <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-extrabold text-xs mb-3">
                        Step {proc.step}
                      </div>
                      <h3 className="text-base font-extrabold text-white">{proc.title}</h3>
                      <div className="text-xs font-bold text-[#E8BE68] mt-0.5">{proc.kmTitle}</div>
                      <p className="text-xs text-gray-400 mt-2.5 leading-relaxed">{proc.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. WHY CHOOSE US */}
            <div className="rounded-2xl bg-[#121722] border border-[#E8BE68]/30 p-6 sm:p-8 space-y-5 shadow-xl">
              <div className="flex items-center gap-2.5">
                <span className="w-1.5 h-7 rounded-full bg-[#E8BE68]" />
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  Why Choose Skyworld Cambodia{' '}
                  <span className="text-sm sm:text-base font-semibold text-[#E8BE68]">
                    (ហេតុអ្វីជ្រើសរើសយើង)
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {aboutWhyChooseUs.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#0D111A] border border-white/10 hover:border-[#E8BE68]/50 flex flex-col justify-between transition"
                  >
                    <div>
                      <ShieldCheck className="w-5 h-5 text-[#E8BE68] mb-2.5" />
                      <h3 className="text-sm font-extrabold text-white">{item.title}</h3>
                      <div className="text-xs font-bold text-[#E8BE68] mt-0.5">{item.kmTitle}</div>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. CLIENT TESTIMONIALS */}
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-1.5 h-7 rounded-full bg-[#E8BE68]" />
                  <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                    Client Testimonials{' '}
                    <span className="text-sm sm:text-lg font-semibold text-[#E8BE68]">
                      (មតិ និងការវាយតម្លៃពីអតិថិជន)
                    </span>
                  </h2>
                </div>
                <div className="flex items-center gap-1.5">
                  {clientTestimonials.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveTestimonialIdx(idx)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        activeTestimonialIdx === idx
                          ? 'w-7 bg-[#E8BE68]'
                          : 'w-2.5 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {clientTestimonials.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => setActiveTestimonialIdx(idx)}
                    className={`rounded-2xl p-5 border transition cursor-pointer flex flex-col justify-between shadow-lg ${
                      activeTestimonialIdx === idx
                        ? 'bg-[#161C2B] border-[#E8BE68]'
                        : 'bg-[#121722] border-white/10 hover:border-[#E8BE68]/45'
                    }`}
                  >
                    <div>
                      <div className="text-sm text-[#E8BE68] tracking-wider">{item.rating}</div>
                      <p className="text-xs sm:text-sm text-gray-200 mt-3 leading-relaxed italic">
                        “{item.quote}”
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-white/10">
                      <div className="text-sm font-extrabold text-white">{item.client}</div>
                      <div className="text-[11px] text-[#E8BE68] mt-0.5">{item.project}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CALL TO ACTION BANNER: LET'S BUILD YOUR DREAM */}
            <div className="rounded-3xl bg-gradient-to-r from-[#141925] via-[#1C1A14] to-[#292010] border border-[#E8BE68]/50 p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-bold tracking-[0.2em] text-[#E8BE68] uppercase">
                  SKYWORLD CAMBODIA • START YOUR PROJECT
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                  Let&apos;s Build Your Dream.
                </h2>
                <p className="text-xs sm:text-sm text-gray-300">
                  Contact Skyworld Cambodia for your next project — ពិគ្រោះយោបល់ជាមួយក្រុមស្ថាបត្យករ និងវិស្វកររបស់យើងថ្ងៃនេះ ដើម្បីចាប់ផ្តើមកសាងគេហដ្ឋានក្នុងក្តីស្រមៃរបស់អ្នក។
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(true)}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-[#0B0D11] font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg hover:brightness-110 transition cursor-pointer"
                >
                  <span>{t.getQuote}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('calculator')}
                  className="px-5 py-3 rounded-full bg-black/50 hover:bg-black/75 border border-[#E8BE68]/45 text-white font-semibold text-xs sm:text-sm transition cursor-pointer"
                >
                  {t.calculator}
                </button>
              </div>
            </div>
          </section>
        )}

        {(activeRoute === 'services' || activeRoute === 'contact') && (
          <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                    {siteSettings.brandTitle} {siteSettings.brandHighlight} •{' '}
                    {siteSettings.brandTagline}
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                    {activeRoute === 'services' &&
                      (lang === 'km'
                        ? 'សេវាកម្មសាងសង់ប្រកបដោយវិជ្ជាជីវៈ និងស្តង់ដារខ្ពស់'
                        : 'Professional End-to-End Construction Services')}
                    {activeRoute === 'contact' &&
                      (lang === 'km'
                        ? 'ទំនាក់ទំនងការិយាល័យកណ្តាលនៅរាជធានីភ្នំពេញ'
                        : 'Visit Our Phnom Penh Design & Engineering Studio')}
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed mt-3">
                    សាងសង់ផ្ទះក្នុងក្តីស្រមៃរបស់អ្នក — We unite Khmer architectural heritage with
                    modern structural engineering, interactive 3D BIM visualization, and transparent
                    turnkey pricing across Phnom Penh, Siem Reap, and Sihanoukville.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {[
                    {
                      title: lang === 'km' ? 'សាងសង់លំនៅដ្ឋាន' : 'House Construction',
                      img: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=85'
                    },
                    {
                      title: lang === 'km' ? 'ជួសជុល និងកែលម្អផ្ទះ' : 'Renovation & Remodeling',
                      img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85'
                    }
                  ].map((srv, idx) => (
                    <div
                      key={idx}
                      className="group relative rounded-2xl overflow-hidden bg-[#121722] border border-[#E5B95C]/30 hover:border-[#E5B95C] transition h-44 sm:h-48 shadow-xl"
                    >
                      <img
                        src={srv.img}
                        alt={srv.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/65 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full border border-[#E5B95C] bg-[#0B0D11]/80 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B95C]" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-white group-hover:text-[#E5B95C] transition">
                            {srv.title}
                          </h3>
                          <p className="text-[11px] text-gray-300 mt-0.5 leading-snug">
                            ISO-certified engineering standards, transparent BoQ, and dedicated
                            on-site supervision.
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    {
                      title: lang === 'km' ? 'រចនាផ្នែកខាងក្នុង' : 'Interior Design',
                      img: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85'
                    },
                    {
                      title: lang === 'km' ? 'រចនាស្ថាបត្យកម្ម' : 'Architectural Design',
                      img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=85'
                    },
                    {
                      title: lang === 'km' ? 'ផ្គត់ផ្គង់សម្ភារៈសំណង់' : 'Building Material Supply',
                      img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=900&q=85'
                    }
                  ].map((srv, idx) => (
                    <div
                      key={idx}
                      className="group relative rounded-2xl overflow-hidden bg-[#121722] border border-[#E5B95C]/30 hover:border-[#E5B95C] transition h-44 sm:h-48 shadow-xl"
                    >
                      <img
                        src={srv.img}
                        alt={srv.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-[#0B0D11]/65 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4 flex items-start gap-2.5">
                        <div className="w-6 h-6 rounded-full border border-[#E5B95C] bg-[#0B0D11]/80 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B95C]" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-white group-hover:text-[#E5B95C] transition">
                            {srv.title}
                          </h3>
                          <p className="text-[11px] text-gray-300 mt-0.5 leading-snug">
                            ISO-certified engineering standards, transparent BoQ, and dedicated
                            on-site supervision.
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-[#121722] border border-[#E5B95C]/35 p-5 sm:p-7 shadow-2xl">
                <h2 className="text-xl font-bold text-white">
                  {lang === 'km' ? 'ណាត់ជួបពិគ្រោះយោបល់ដោយឥតគិតថ្លៃ' : 'Schedule Free Consultation'}
                </h2>
                <p className="text-xs text-gray-400 mt-1">
                  {lang === 'km'
                    ? 'បំពេញព័ត៌មានគម្រោងរបស់អ្នក ក្រុមវិស្វករយើងនឹងទាក់ទងទៅវិញភ្លាមៗ។'
                    : 'Submit your project details directly to our engineering team.'}
                </p>

                <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      {lang === 'km' ? 'ឈ្មោះពេញ *' : 'Full Name / ឈ្មោះពេញ'}
                    </label>
                    <input
                      type="text"
                      required
                      value={quoteForm.client_name}
                      onChange={(e) => setQuoteForm({ ...quoteForm, client_name: e.target.value })}
                      placeholder="e.g. Sokha Chan"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">
                        {lang === 'km' ? 'លេខទូរស័ព្ទ *' : 'Phone / លេខទូរស័ព្ទ'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                        placeholder={siteSettings.phone}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">
                        {lang === 'km' ? 'ថវិកាប៉ាន់ស្មាន (USD)' : 'Estimated Budget (USD)'}
                      </label>
                      <input
                        type="number"
                        value={quoteForm.budget_usd}
                        onChange={(e) => setQuoteForm({ ...quoteForm, budget_usd: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      {lang === 'km' ? 'ទីតាំងសាងសង់' : 'Location / ទីតាំងសាងសង់'}
                    </label>
                    <input
                      type="text"
                      value={quoteForm.location}
                      onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                      placeholder={siteSettings.address}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] hover:brightness-110 text-black font-bold text-sm flex items-center justify-center gap-2 shadow cursor-pointer transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>{lang === 'km' ? 'បញ្ជូនព័ត៌មាន' : 'Submit Inquiry'}</span>
                  </button>
                </form>
              </div>
            </div>

            <div className="rounded-2xl bg-[#121722] border border-[#E5B95C]/30 p-5 sm:p-8 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                    SKYWORLD CAMBODIA • MEET THE TEAM
                  </div>
                  <h2 className="text-xl sm:text-3xl font-extrabold text-white leading-tight">
                    {lang === 'km'
                      ? 'ក្រុមការងារសាងសង់ដ៏ជំនាញនៅការដ្ឋានផ្ទាល់'
                      : 'Our Dedicated On-Site Construction Team'}
                    <span className="block text-base sm:text-xl text-[#E5B95C] mt-1">
                      {lang === 'km'
                        ? '(Our Dedicated On-Site Construction Team)'
                        : '(ក្រុមការងារសាងសង់ដ៏ជំនាញនៅការដ្ឋានផ្ទាល់)'}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    ជួបជាមួយក្រុមវិស្វករ មេការ និងកម្មករជំនាញរបស់យើង
                    ដែលកំពុងខិតខំប្រឹងប្រែងសាងសង់សំណង់ដ៏រឹងមាំ ប្រកបដោយទំនួលខុសត្រូវខ្ពស់នៅតាមការដ្ឋានផ្ទាល់។
                    We have certified, highly trained professionals ensuring safe, precise, and
                    high-quality execution daily.
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <div className="relative rounded-2xl overflow-hidden border border-[#E5B95C]/40 shadow-xl">
                    <img
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85"
                      alt="ក្រុមការងារការដ្ឋានសកម្មរបស់យើង"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-56 sm:h-80 object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 py-3 text-center">
                      <span className="text-xs sm:text-sm font-bold text-white">
                        ក្រុមការងារការដ្ឋានសកម្មរបស់យើង{' '}
                        <span className="text-[#E5B95C]">(Active On-Site Teams)</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeRoute === 'calculator' && (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
            <div className="text-center mb-6 sm:mb-8">
              <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                {lang === 'km'
                  ? 'ម៉ាស៊ីនគណនាថវិកា • ស្តង់ដារសំណង់កម្ពុជា'
                  : 'INTERACTIVE BUDGET ESTIMATOR • CAMBODIA STANDARDS'}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                {t.calcTitle}
              </h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">{t.calcSub}</p>
            </div>

            <div className="rounded-2xl bg-[#121722] border border-[#E5B95C]/35 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 shadow-2xl">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-gray-300">
                      {lang === 'km'
                        ? 'ផ្ទៃក្រឡាសាងសង់សរុប (Total Floor Area)'
                        : 'Total Floor Area'}
                    </span>
                    <span className="text-[#E5B95C] font-bold">{calcArea} m²</span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="700"
                    step="10"
                    value={calcArea}
                    onChange={(e) => setCalcArea(Number(e.target.value))}
                    className="w-full accent-[#E5B95C] cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">
                    {lang === 'km' ? 'ចំនួនជាន់ (Number of Floors)' : 'Number of Floors'}
                  </label>
                  <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                    {[1, 2, 3].map((fl) => (
                      <button
                        key={fl}
                        type="button"
                        onClick={() => setCalcFloors(fl)}
                        className={`py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          calcFloors === fl
                            ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black border-[#E5B95C]'
                            : 'bg-[#0A0E17] text-gray-300 border-white/10 hover:border-[#E5B95C]/40'
                        }`}
                      >
                        {fl} {fl > 1 ? 'Stories' : 'Story'} ({fl === 1 ? 'E0' : fl === 2 ? 'E0-E1' : 'E0-E2'})
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">
                    {lang === 'km' ? 'កម្រិតគុណភាពសម្ភារៈ និងការតុបតែង' : 'Material & Finish Tier'}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {Object.entries(tierRates).map(([key, info]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCalcTier(key)}
                        className={`p-3 rounded-xl text-left border transition cursor-pointer ${
                          calcTier === key
                            ? 'bg-[#E5B95C]/15 border-[#E5B95C] text-white'
                            : 'bg-[#0A0E17] border-white/10 text-gray-400 hover:text-white'
                        }`}
                      >
                        <div className="text-xs font-bold capitalize text-[#E5B95C]">{key}</div>
                        <div className="text-[11px] text-gray-200 mt-0.5">{info.kh}</div>
                        <div className="text-xs font-semibold mt-1">${info.rate} / m²</div>
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0A0E17] border border-white/10 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={calcIncludePool}
                    onChange={(e) => setCalcIncludePool(e.target.checked)}
                    className="w-4 h-4 accent-[#E5B95C]"
                  />
                  <span className="text-xs text-gray-200">
                    {lang === 'km'
                      ? `បន្ថែមអាងហែលទឹកឯកជន (+$${poolPrice.toLocaleString()} USD)`
                      : `Include Private Infinity Lap Pool (+$${poolPrice.toLocaleString()} USD)`}
                  </span>
                </label>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#0B0F17] border border-[#E5B95C]/30 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#E5B95C] uppercase tracking-wider">
                    {lang === 'km' ? 'ថវិកាសាងសង់ប៉ាន់ស្មានសរុប' : 'ESTIMATED TURNKEY BUDGET'}
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
                    ${estimatedTotal.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {calcArea} m² • {calcFloors} {t.floorsLabel} • {calcTier.toUpperCase()} Tier
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/10 space-y-2 text-xs">
                    <div className="flex justify-between text-gray-300">
                      <span>Base Structure &amp; Finishing</span>
                      <span>${baseConstructionCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>3D BIM &amp; Structural Drawings</span>
                      <span>${design3DFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-300">
                      <span>Private Pool</span>
                      <span>${currentPoolCost.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  {calcSavedToast && (
                    <div className="text-xs text-emerald-400 font-semibold text-center">
                      {lang === 'km'
                        ? 'បានផ្ទេរតម្លៃប៉ាន់ស្មានទៅកាន់ទម្រង់សុំសម្រង់តម្លៃ!'
                        : 'Estimate synced to quote request form!'}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={handleSaveEstimateToQuote}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 shadow cursor-pointer"
                  >
                    <span>
                      {lang === 'km'
                        ? 'រក្សាទុកតម្លៃ និងសុំសម្រង់តម្លៃ'
                        : 'Save Estimate & Request Quote'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeRoute === 'walkthrough' && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
              <div>
                <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                  {lang === 'km'
                    ? 'បច្ចេកវិទ្យា THREE.JS REAL-TIME 3D • ទស្សនាផ្ទះ 360°'
                    : 'THREE.JS REAL-TIME 3D ENGINE • INTERACTIVE ARCHITECTURAL VIEWER'}
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                  {lang === 'km'
                    ? 'ទស្សនាគំរូវីឡា 3D ដោយផ្ទាល់ (Interactive 3D Tour)'
                    : 'Interactive 3D Villa Walkthrough'}
                </h1>
              </div>

              <div className="flex flex-wrap gap-2">
                {projects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => openProjectModal(proj, '3d')}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                      selectedProject?.id === proj.id
                        ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold'
                        : 'bg-[#121722] text-gray-300 border border-white/10 hover:border-[#E5B95C]/50'
                    }`}
                  >
                    {lang === 'km' ? proj.khTitle : proj.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-8 h-[380px] sm:h-[520px] rounded-2xl overflow-hidden border border-[#E5B95C]/35 shadow-2xl">
                <ThreeHouseViewer compact={false} lang={lang} />
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-[#121722] border border-white/10 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-[#E5B95C] uppercase">
                    {lang === 'km'
                      ? 'ការណែនាំអំពីការមើលគំរូ 3D'
                      : '3D WALKTHROUGH CONTROLS'}
                  </span>
                  <h2 className="text-xl font-extrabold text-white mt-1">
                    {selectedProject
                      ? lang === 'km'
                        ? selectedProject.khTitle
                        : selectedProject.title
                      : lang === 'km'
                      ? 'វីឡាទំនើបប្រណីត ស្កាយវើល'
                      : 'Skyworld Signature Villa'}
                  </h2>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">
                    {lang === 'km'
                      ? 'អូស Mouse ឬម្រាមដៃលើគំរូ 3D ដើម្បីបង្វិលមើល ៣៦០ ដឺក្រេ ប្តូរមុំកាមេរ៉ា (Exterior, Aerial, Poolside) ប្តូរពេលថ្ងៃ/ពេលរាត្រី ឬមើលប្លង់គ្រោង Wireframe។'
                      : 'Drag on the 3D canvas to orbit 360°, switch camera presets (Exterior, Aerial, Poolside), toggle Daylight/Twilight lighting, or inspect Wireframe structure.'}
                  </p>

                  <div className="mt-5 space-y-2.5 text-xs text-gray-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5B95C] shrink-0" />
                      <span>
                        {lang === 'km'
                          ? 'រចនាបថស្ថាបត្យកម្មទំនើប សមស្របនឹងអាកាសធាតុកម្ពុជា'
                          : 'Tropical modern architecture engineered for Cambodia'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5B95C] shrink-0" />
                      <span>
                        {lang === 'km'
                          ? 'បង្ហាញពន្លឺ សួនច្បារ និងអាងហែលទឹកយ៉ាងច្បាស់'
                          : 'Real-time lighting, landscaping & pool preview'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#E5B95C] shrink-0" />
                      <span>
                        {lang === 'km'
                          ? 'អាចកែសម្រួលទំហំ និងប្លង់តាមតម្រូវការគ្រួសារអ្នក'
                          : 'Customizable floor plan & material finishes'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setQuoteModalOpen(true)}
                  className="mt-6 w-full py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 shadow cursor-pointer"
                >
                  <span>{t.getQuote}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {activeRoute === 'blog' && (
          <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="mb-6 sm:mb-8">
              <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                {lang === 'km'
                  ? 'ចំណេះដឹងសំណង់ និងស្ថាបត្យកម្ម'
                  : 'CONSTRUCTION INSIGHTS & ARCHITECTURE GUIDES'}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                {lang === 'km'
                  ? 'អត្ថបទ និងគន្លឹះសំខាន់ៗសម្រាប់ការសាងសង់ផ្ទះ'
                  : 'Skyworld Journal & Building Guides'}
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="rounded-2xl overflow-hidden bg-[#121722] border border-white/10 hover:border-[#E5B95C]/50 transition flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-5">
                      <div className="flex items-center justify-between text-[11px] text-[#E5B95C] font-semibold">
                        <span>{post.category}</span>
                        <span className="text-gray-400">{post.date}</span>
                      </div>
                      <h2 className="text-base sm:text-lg font-extrabold text-white mt-2 leading-snug">
                        {lang === 'km' ? post.khTitle : post.title}
                      </h2>
                      <p className="text-xs text-gray-400 mt-2 leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => setQuoteModalOpen(true)}
                      className="text-xs font-bold text-[#E8BE68] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <span>{lang === 'km' ? 'ពិគ្រោះជាមួយវិស្វករ' : 'Ask Our Engineers'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* ====================================================================
          6. FOOTER
         ==================================================================== */}
      <footer className="w-full bg-[#0B0D11] border-t border-[#E8BE68]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-4 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <BrandLogo
            size="sm"
            brandTitle={siteSettings.brandTitle}
            brandHighlight={siteSettings.brandHighlight}
            brandTagline={siteSettings.brandTagline}
          />

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-4 text-xs text-gray-200">
            {[
              { id: 'home', label: t.home },
              { id: 'projects', label: t.projects },
              { id: 'services', label: t.services },
              { id: 'about', label: t.about },
              { id: 'blog', label: t.blog },
              { id: 'contact', label: t.contact }
            ].map((link, idx) => (
              <React.Fragment key={link.id}>
                {idx > 0 && <span className="text-white/25">|</span>}
                <button
                  type="button"
                  onClick={() => navigateTo(link.id)}
                  className="hover:text-[#E8BE68] transition cursor-pointer"
                >
                  {link.label}
                </button>
              </React.Fragment>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:gap-5 text-xs text-gray-200">
            <a
              href={`tel:${siteSettings.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 hover:text-[#E8BE68]"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>{siteSettings.phone}</span>
            </a>
            <a
              href={`mailto:${siteSettings.email}`}
              className="flex items-center gap-1.5 hover:text-[#E8BE68]"
            >
              <Mail className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>{siteSettings.email}</span>
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>{siteSettings.address}</span>
            </span>

            <div className="flex items-center gap-2">
              {['f', '◎', '✈', '♪'].map((glyph, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setQuoteModalOpen(true)}
                  className="w-6 h-6 rounded-full bg-white hover:bg-[#E8BE68] text-[#0B0D11] font-bold text-[11px] flex items-center justify-center transition cursor-pointer"
                >
                  {glyph}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] py-2.5 px-4 text-center text-[11px] text-gray-400">
          © 2025 {siteSettings.brandTitle} {siteSettings.brandHighlight}. All Rights Reserved.
        </div>
      </footer>

      {/* ====================================================================
          7. MOBILE APP-STYLE BOTTOM NAVIGATION BAR
         ==================================================================== */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="xl:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0E1118]/95 backdrop-blur-lg border-t border-[#E8BE68]/35 px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.75)]"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
          {[
            { id: 'home', label: t.home, icon: Home },
            { id: 'projects', label: t.projects, icon: Building2 },
            { id: 'walkthrough', label: t.tour3d, icon: Box, highlight: true },
            { id: 'calculator', label: t.calculator, icon: Calculator },
            { id: 'contact', label: t.contact, icon: PhoneCall }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeRoute === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateTo(tab.id)}
                className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'text-[#E8BE68] bg-[#E8BE68]/12 font-bold'
                    : tab.highlight
                    ? 'text-[#F6D992]'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <TabIcon className={`w-4 h-4 mb-0.5 ${isActive ? 'scale-110' : ''}`} />
                <span className="text-[10px] leading-tight truncate max-w-full px-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ====================================================================
          MODAL 1: PROJECT DETAILS (2D FLOOR PLAN, 360° TOUR, EXTERIOR, MATERIALS & COMPARE)
         ==================================================================== */}
      {selectedProject && activeRoute !== 'walkthrough' && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-2.5 sm:p-4">
          <div className="bg-[#121722] border border-[#E5B95C]/45 rounded-2xl max-w-6xl w-full max-h-[92dvh] overflow-y-auto shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 py-3.5 border-b border-white/10">
              <div className="min-w-0">
                <span className="text-[10px] sm:text-xs font-bold text-[#E5B95C] uppercase">
                  {selectedProject.tag} • {selectedProject.location} • {t.widthLabel}{' '}
                  {selectedProject.width} × {t.lengthLabel} {selectedProject.length}
                </span>
                <h3 className="text-base sm:text-xl font-extrabold text-white truncate">
                  {selectedProject.title} ({selectedProject.khTitle})
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] text-gray-300 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-4 sm:px-6 py-2.5 bg-[#0C1018] border-b border-white/10 flex items-center gap-1.5 overflow-x-auto">
              {[
                {
                  id: 'interior',
                  label: `${lang === 'km' ? 'រូបខាងក្នុង' : 'Interior'} (${
                    selectedProject.interiorGallery?.length || 0
                  })`,
                  icon: Eye
                },
                { id: 'floorplan', label: '2D Floor Plan & Dimensions', icon: Layers },
                { id: 'tour360', label: '360° Room Tour', icon: Compass },
                { id: 'exterior', label: 'Exterior Design', icon: Camera },
                { id: 'materials', label: 'Material Details', icon: Hammer },
                {
                  id: 'compare',
                  label: `Compare House (${comparedProjects.length})`,
                  icon: Scale
                },
                { id: '3d', label: '3D Model', icon: Box }
              ].map((tab) => {
                const TabIcon = tab.icon;
                const active = modalTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setModalTab(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black shadow'
                        : 'bg-white/[0.05] text-gray-300 hover:text-white hover:bg-white/[0.1]'
                    }`}
                  >
                    <TabIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {modalTab === 'compare' ? (
              <div className="p-4 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-base sm:text-lg font-extrabold text-white">
                      ប្រៀបធៀបម៉ូដែលផ្ទះ 2–3 ម៉ូដែល (Compare House Models)
                    </h4>
                    <p className="text-xs text-gray-400">
                      ជ្រើសរើសម៉ូដែលផ្ទះខាងក្រោមដើម្បីប្រៀបធៀបតម្លៃ ទំហំទទឹង×បណ្តោយ និងចំនួនបន្ទប់៖
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {projects.map((p) => {
                      const isSelected = compareIds.includes(p.id);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => toggleCompareProject(p.id)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                            isSelected
                              ? 'bg-[#E5B95C]/20 border-[#E5B95C] text-[#E5B95C]'
                              : 'bg-white/[0.04] border-white/15 text-gray-400 hover:text-white'
                          }`}
                        >
                          {isSelected ? '✓ ' : '+ '}
                          {lang === 'km' ? p.khTitle : p.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {comparedProjects.map((cp) => (
                    <div
                      key={cp.id}
                      className="rounded-2xl bg-[#0D111A] border border-[#E5B95C]/35 overflow-hidden flex flex-col justify-between"
                    >
                      <div>
                        <img src={cp.image} alt={cp.title} className="w-full h-36 object-cover" />
                        <div className="p-4 space-y-2.5 text-xs">
                          <div>
                            <span className="text-[10px] font-bold text-[#E5B95C] uppercase">
                              {lang === 'km' ? cp.khTag : cp.tag}
                            </span>
                            <h5 className="text-base font-extrabold text-white">
                              {lang === 'km' ? cp.khTitle : cp.title}
                            </h5>
                            <div className="text-[11px] text-gray-400">
                              {lang === 'km' ? cp.title : cp.khTitle}
                            </div>
                          </div>

                          <div className="pt-2 border-t border-white/10 space-y-1.5">
                            <div className="flex justify-between">
                              <span className="text-gray-400">តម្លៃសាងសង់ (Price):</span>
                              <span className="font-extrabold text-[#E5B95C]">
                                {cp.priceFormatted}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">ទទឹង × បណ្តោយ (Size):</span>
                              <span className="font-semibold text-white">
                                {cp.width} × {cp.length}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">ផ្ទៃក្រឡាសរុប (Area):</span>
                              <span className="font-semibold text-white">{cp.area}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">ចំនួនជាន់ (Floors):</span>
                              <span className="font-semibold text-white">
                                {cp.floors} {t.floorsLabel}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-gray-400">បន្ទប់គេង / បន្ទប់ទឹក:</span>
                              <span className="font-semibold text-white">
                                {cp.bedrooms} Beds • {cp.bathrooms} Baths
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-4 pt-0">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedProject(null);
                            setQuoteForm({
                              ...quoteForm,
                              project_type: cp.title,
                              budget_usd: String(cp.price)
                            });
                            setQuoteModalOpen(true);
                          }}
                          className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs cursor-pointer"
                        >
                          {lang === 'km' ? 'ជ្រើសរើសម៉ូដែលនេះ' : 'Select This Model'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 bg-[#0B0F17] flex flex-col justify-between">
                  {modalTab === 'interior' && selectedProject.interiorGallery?.length > 0 && (
                    <div className="p-3.5 sm:p-4 space-y-3">
                      <div className="relative h-56 sm:h-72 rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={selectedProject.interiorGallery[activeInteriorIdx]?.url}
                          alt={selectedProject.interiorGallery[activeInteriorIdx]?.room}
                          className="w-full h-full object-cover transition-all duration-300"
                        />
                        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-xs font-bold text-[#E5B95C] border border-[#E5B95C]/40">
                          {selectedProject.interiorGallery[activeInteriorIdx]?.room}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {selectedProject.interiorGallery.map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveInteriorIdx(idx)}
                            className={`group relative h-14 sm:h-16 rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                              activeInteriorIdx === idx
                                ? 'border-[#E5B95C] scale-[1.02]'
                                : 'border-transparent opacity-65 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={item.url}
                              alt={item.room}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-black/75 px-1.5 py-0.5 text-[9px] font-semibold text-white truncate">
                              {item.room.split('(')[0]}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {modalTab === 'floorplan' && (
                    <div className="p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#E5B95C] uppercase flex items-center gap-1.5">
                          <Ruler className="w-4 h-4" />
                          Interactive 2D Floor Plan & Room Dimensions (ចុចលើបន្ទប់នីមួយៗ)
                        </span>
                        <span className="text-[11px] text-gray-400">
                          {t.widthLabel} {selectedProject.width} × {t.lengthLabel}{' '}
                          {selectedProject.length}
                        </span>
                      </div>

                      <div className="rounded-xl bg-[#0E1420] border border-[#E5B95C]/35 p-3">
                        <svg viewBox="0 0 420 230" className="w-full h-48 sm:h-56 select-none">
                          <rect
                            x="12"
                            y="12"
                            width="396"
                            height="206"
                            rx="8"
                            fill="#121927"
                            stroke="#E5B95C"
                            strokeWidth="2.5"
                          />
                          {(selectedProject.roomSpecs || []).slice(0, 4).map((rm, idx) => {
                            const coords = [
                              { x: 20, y: 20, w: 195, h: 100 },
                              { x: 222, y: 20, w: 178, h: 100 },
                              { x: 20, y: 127, w: 225, h: 83 },
                              { x: 252, y: 127, w: 148, h: 83 }
                            ][idx];
                            const active = selectedRoomIdx === idx;
                            return (
                              <g
                                key={rm.id}
                                onClick={() => setSelectedRoomIdx(idx)}
                                className="cursor-pointer"
                              >
                                <rect
                                  x={coords.x}
                                  y={coords.y}
                                  width={coords.w}
                                  height={coords.h}
                                  rx="6"
                                  fill={active ? 'rgba(232, 190, 104, 0.25)' : 'rgba(255,255,255,0.03)'}
                                  stroke={active ? '#F6D992' : 'rgba(255,255,255,0.22)'}
                                  strokeWidth={active ? '2.2' : '1.2'}
                                />
                                <text
                                  x={coords.x + coords.w / 2}
                                  y={coords.y + coords.h / 2 - 8}
                                  textAnchor="middle"
                                  fill={active ? '#F6D992' : '#FFFFFF'}
                                  fontSize="11"
                                  fontWeight="bold"
                                >
                                  {rm.khName}
                                </text>
                                <text
                                  x={coords.x + coords.w / 2}
                                  y={coords.y + coords.h / 2 + 10}
                                  textAnchor="middle"
                                  fill="#CBD5E1"
                                  fontSize="10"
                                >
                                  {rm.dimensions} ({rm.area})
                                </text>
                              </g>
                            );
                          })}
                        </svg>
                      </div>

                      {selectedProject.roomSpecs?.[selectedRoomIdx] && (
                        <div className="p-3.5 rounded-xl bg-[#141B29] border border-[#E5B95C]/40 flex flex-wrap items-center justify-between gap-3">
                          <div className="space-y-1">
                            <div className="text-xs font-extrabold text-[#E5B95C]">
                              {selectedProject.roomSpecs[selectedRoomIdx].khName} (
                              {selectedProject.roomSpecs[selectedRoomIdx].name})
                            </div>
                            <div className="text-[11px] text-white font-semibold">
                              ទំហំបន្ទប់ (Dimensions):{' '}
                              <span className="text-[#E5B95C]">
                                {selectedProject.roomSpecs[selectedRoomIdx].dimensions}
                              </span>{' '}
                              • ផ្ទៃក្រឡា៖ {selectedProject.roomSpecs[selectedRoomIdx].area} •{' '}
                              {selectedProject.roomSpecs[selectedRoomIdx].floor}
                            </div>
                            <p className="text-[11px] text-gray-300">
                              {selectedProject.roomSpecs[selectedRoomIdx].details}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setActiveInteriorIdx(selectedRoomIdx);
                              setModalTab('tour360');
                            }}
                            className="px-3.5 py-2 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-[11px] flex items-center gap-1.5 shadow cursor-pointer"
                          >
                            <Compass className="w-3.5 h-3.5" />
                            <span>មើលបន្ទប់នេះ 360°</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {modalTab === 'tour360' && (
                    <Room360Viewer
                      rooms={selectedProject.interiorGallery || []}
                      activeIdx={activeInteriorIdx}
                      onSelectIdx={setActiveInteriorIdx}
                    />
                  )}

                  {modalTab === 'exterior' && (
                    <div className="p-3.5 sm:p-4 space-y-3">
                      <div className="relative h-56 sm:h-72 rounded-xl overflow-hidden border border-white/10">
                        <img
                          src={
                            (selectedProject.exteriorViews || [])[activeExteriorIdx]?.url ||
                            selectedProject.image
                          }
                          alt="Exterior View"
                          className="w-full h-full object-cover transition-all duration-300"
                        />
                        <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-xs font-bold text-[#E5B95C] border border-[#E5B95C]/40">
                          {(selectedProject.exteriorViews || [])[activeExteriorIdx]?.angle ||
                            'Front Facade (ផ្នែកខាងមុខ)'}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {(selectedProject.exteriorViews || []).map((ev, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveExteriorIdx(idx)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition cursor-pointer ${
                              activeExteriorIdx === idx
                                ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black shadow'
                                : 'bg-white/[0.06] text-gray-300 hover:bg-white/[0.12]'
                            }`}
                          >
                            {ev.angle}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {modalTab === 'materials' && (
                    <div className="p-4 space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-[#E5B95C] uppercase">
                          ចុចលើប្រភេទសម្ភារៈខាងក្រោមដើម្បីមើលរូបភាពគ្រឿងសំណង់ទាំងអស់
                        </div>
                        <span className="text-[11px] text-gray-400">
                          {selectedMaterialIdx + 1} / {DEFAULT_MATERIALS.length}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DEFAULT_MATERIALS.map((mat, idx) => {
                          const isSelected = selectedMaterialIdx === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setSelectedMaterialIdx(idx)}
                              className={`p-2.5 rounded-xl border flex items-center gap-3 text-left transition cursor-pointer ${
                                isSelected
                                  ? 'bg-[#E5B95C]/15 border-[#E5B95C] shadow-[0_0_18px_rgba(232,190,104,0.2)]'
                                  : 'bg-[#131926] border-white/10 hover:border-[#E5B95C]/50'
                              }`}
                            >
                              <img
                                src={mat.image}
                                alt={mat.khCategory}
                                className="w-12 h-12 rounded-lg object-cover border border-[#E5B95C]/30 shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-bold text-[#E5B95C] truncate">
                                  {mat.khCategory}
                                </div>
                                <div className="text-xs font-bold text-white truncate mt-0.5">
                                  {mat.khItem}
                                </div>
                                <div className="text-[10px] text-gray-400 mt-0.5">
                                  មើលរូបគ្រឿងសំណង់ ({mat.subItems.length} មុខ) →
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {DEFAULT_MATERIALS[selectedMaterialIdx] && (
                        <div className="rounded-2xl bg-[#101622] border border-[#E5B95C]/45 p-3.5 sm:p-4 space-y-3 shadow-xl">
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                            <div>
                              <h4 className="text-sm font-extrabold text-white">
                                {DEFAULT_MATERIALS[selectedMaterialIdx].khCategory} (
                                {DEFAULT_MATERIALS[selectedMaterialIdx].category})
                              </h4>
                              <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                                <span>{DEFAULT_MATERIALS[selectedMaterialIdx].warranty}</span>
                              </div>
                            </div>
                            <span className="px-2.5 py-1 rounded-full bg-[#E5B95C]/15 border border-[#E5B95C]/40 text-[10px] font-bold text-[#E5B95C]">
                              {DEFAULT_MATERIALS[selectedMaterialIdx].khOrigin}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            {DEFAULT_MATERIALS[selectedMaterialIdx].subItems.map((sub, sIdx) => (
                              <div
                                key={sIdx}
                                className="group rounded-xl overflow-hidden bg-[#0B0F17] border border-white/10 hover:border-[#E5B95C]/60 transition flex flex-col"
                              >
                                <div className="relative h-24 sm:h-28 overflow-hidden">
                                  <img
                                    src={sub.img}
                                    alt={sub.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F17] via-transparent to-transparent" />
                                </div>
                                <div className="p-2.5 flex-1">
                                  <div className="text-[11px] font-bold text-white leading-snug">
                                    {sub.name}
                                  </div>
                                  <div className="text-[10px] text-gray-400 mt-1 leading-snug">
                                    {sub.spec}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {modalTab === '3d' && (
                    <div className="h-72 sm:h-80 md:h-[410px]">
                      <ThreeHouseViewer compact={false} lang={lang} />
                    </div>
                  )}
                </div>

                <div className="md:col-span-5 p-4 sm:p-6 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/10">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-2xl font-extrabold text-[#E5B95C]">
                        {selectedProject.priceFormatted}
                      </span>
                      <span className="text-xs text-gray-400">
                        {selectedProject.area} • {selectedProject.bedrooms} Beds •{' '}
                        {selectedProject.bathrooms} Baths
                      </span>
                    </div>

                    <div className="mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#E5B95C]/12 border border-[#E5B95C]/35 text-xs font-bold text-[#E5B95C]">
                      <Ruler className="w-3.5 h-3.5" />
                      <span>
                        {t.widthLabel} {selectedProject.width} × {t.lengthLabel}{' '}
                        {selectedProject.length}
                      </span>
                    </div>

                    <p className="text-xs text-gray-300 mt-3 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    {selectedProject.roomSpecs && (
                      <div className="mt-4">
                        <div className="text-xs font-bold text-[#E5B95C] uppercase tracking-wider mb-1.5">
                          ទំហំបន្ទប់សំខាន់ៗ (Room Dimensions)
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {selectedProject.roomSpecs.map((rm, idx) => (
                            <button
                              key={rm.id}
                              type="button"
                              onClick={() => {
                                setSelectedRoomIdx(idx);
                                setModalTab('floorplan');
                              }}
                              className="p-2 rounded-lg bg-white/[0.04] hover:bg-[#E5B95C]/15 border border-white/10 text-left transition cursor-pointer"
                            >
                              <div className="text-[11px] font-bold text-white truncate">
                                {rm.khName}
                              </div>
                              <div className="text-[10px] text-[#E5B95C]">
                                {rm.dimensions} ({rm.area})
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-4">
                      <div className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                        {t.includedSpecs}
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        {selectedProject.specs.map((sp, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#E5B95C] shrink-0" />
                            <span>{sp}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        const proj = selectedProject;
                        setSelectedProject(null);
                        setQuoteForm({
                          ...quoteForm,
                          project_type: proj.title,
                          budget_usd: String(proj.price)
                        });
                        setQuoteModalOpen(true);
                      }}
                      className="flex-1 py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-1.5 shadow cursor-pointer"
                    >
                      <span>{t.getQuoteForVilla}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 2: GET A QUOTE
         ==================================================================== */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#121722] border border-[#E5B95C]/40 rounded-2xl max-w-lg w-full max-h-[90dvh] overflow-y-auto p-5 sm:p-7 shadow-2xl">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <div className="text-[11px] sm:text-xs font-bold text-[#E5B95C] uppercase tracking-wider">
                  {lang === 'km'
                    ? 'ប្រឹក្សាយោបល់ផ្នែកស្ថាបត្យកម្មដោយឥតគិតថ្លៃ'
                    : 'FREE ARCHITECTURAL CONSULTATION'}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  {lang === 'km' ? 'ស្នើសុំសម្រង់តម្លៃសាងសង់' : 'Request a Construction Quote'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setQuoteModalOpen(false)}
                className="p-2 rounded-lg bg-white/[0.06] text-gray-300 hover:text-white shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {quoteSubmitted ? (
              <div className="py-10 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#E5B95C] mx-auto" />
                <h4 className="text-lg font-bold text-white">
                  {lang === 'km' ? 'បានរក្សាទុកសំណើរបស់អ្នកដោយជោគជ័យ!' : 'Quote Request Saved!'}
                </h4>
                <p className="text-xs text-gray-400">
                  {lang === 'km'
                    ? 'ក្រុមវិស្វកររបស់យើងនៅរាជធានីភ្នំពេញ នឹងទាក់ទងទៅអ្នកវិញក្នុងពេលឆាប់ៗនេះ។'
                    : 'Your inquiry has been stored in our MySQL database. Our Phnom Penh engineering team will contact you shortly.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    {lang === 'km' ? 'ឈ្មោះអតិថិជន *' : 'Full Name / ឈ្មោះអតិថិជន *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={quoteForm.client_name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, client_name: e.target.value })}
                    placeholder={lang === 'km' ? 'បញ្ចូលឈ្មោះពេញរបស់អ្នក' : 'Enter your full name'}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      {lang === 'km' ? 'លេខទូរស័ព្ទ / Telegram *' : 'Phone / Telegram *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder={siteSettings.phone}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      {lang === 'km' ? 'ម៉ូដែលផ្ទះដែលចង់បាន' : 'House Design Model'}
                    </label>
                    <select
                      value={quoteForm.project_type}
                      onChange={(e) => setQuoteForm({ ...quoteForm, project_type: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    >
                      {projects.map((p) => (
                        <option key={p.id} value={p.title}>
                          {lang === 'km' ? p.khTitle : p.title} ({p.priceFormatted})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      {lang === 'km' ? 'ថវិកាប៉ាន់ស្មាន (USD)' : 'Target Budget (USD)'}
                    </label>
                    <input
                      type="number"
                      value={quoteForm.budget_usd}
                      onChange={(e) => setQuoteForm({ ...quoteForm, budget_usd: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      {lang === 'km' ? 'ទីតាំងសាងសង់' : 'Project Location'}
                    </label>
                    <input
                      type="text"
                      value={quoteForm.location}
                      onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] hover:brightness-110 text-black font-bold text-sm flex items-center justify-center gap-2 mt-2 shadow cursor-pointer"
                >
                  <span>{lang === 'km' ? 'បញ្ជូនសំណើសុំសម្រង់តម្លៃ' : 'Submit Quote Request'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 3: INTERACTIVE 3D WALKTHROUGH
         ==================================================================== */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#121722] border border-[#E5B95C]/40 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3.5 border-b border-white/10">
              <span className="text-xs sm:text-sm font-bold text-[#E5B95C] flex items-center gap-2 truncate">
                <Sparkles className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'km'
                    ? 'ស្កាយវើល កម្ពុជា — ទស្សនាគំរូវីឡា 3D ដោយផ្ទាល់'
                    : 'Skyworld Cambodia — Interactive 3D Villa & Interior Walkthrough'}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="p-1.5 rounded-lg bg-white/[0.06] text-gray-300 hover:text-white shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="h-[340px] sm:h-[460px] relative">
              <ThreeHouseViewer compact={false} lang={lang} />
              <div className="absolute top-3 left-3 right-3 sm:right-auto px-3 py-1.5 rounded-lg bg-black/75 border border-white/15 text-[11px] sm:text-xs text-white">
                {lang === 'km'
                  ? 'គំរូផ្ទះ 3D • អូសដើម្បីបង្វិលមើល 360° ឬប្តូរមុំកាមេរ៉ា'
                  : 'Three.js Live 3D Model • Drag 360° or Switch Camera Angles'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL 4: FULL-STACK ARCHITECTURE INSPECTOR
         ==================================================================== */}
      {dbInspectorOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#0F141F] border border-[#E5B95C]/40 rounded-2xl max-w-4xl w-full max-h-[88dvh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between gap-2 px-4 sm:px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <Server className="w-5 h-5 text-[#E5B95C] shrink-0" />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-white truncate">
                    Full-Stack System Architecture (React + Three.js + Node.js + MySQL)
                  </h3>
                  <p className="text-[11px] text-gray-400 truncate">
                    Live Database Records & Backend Schema Blueprint
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDbInspectorOpen(false)}
                className="p-2 rounded-lg bg-white/[0.06] text-gray-300 hover:text-white shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-xs">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-bold text-[#E5B95C] uppercase tracking-wider flex items-center gap-1.5">
                    <Database className="w-4 h-4 shrink-0" />
                    MySQL Table: `skyworld_db.quotes` ({mysqlQuotes.length} rows)
                  </span>
                  <span className="text-gray-400">Updated live when you submit a quote</span>
                </div>
                <div className="overflow-x-auto rounded-xl border border-white/10">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-white/[0.05] text-gray-300">
                      <tr>
                        <th className="p-2.5">ID</th>
                        <th className="p-2.5">Client Name</th>
                        <th className="p-2.5">Phone</th>
                        <th className="p-2.5">Project Type</th>
                        <th className="p-2.5">Budget (USD)</th>
                        <th className="p-2.5">Location</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-gray-300">
                      {mysqlQuotes.map((row) => (
                        <tr key={row.id} className="hover:bg-white/[0.02]">
                          <td className="p-2.5 font-mono text-[#E5B95C]">#{row.id}</td>
                          <td className="p-2.5 font-semibold text-white">{row.client_name}</td>
                          <td className="p-2.5">{row.phone}</td>
                          <td className="p-2.5">{row.project_type}</td>
                          <td className="p-2.5 text-[#E5B95C] font-bold">
                            ${Number(row.budget_usd).toLocaleString()}
                          </td>
                          <td className="p-2.5">{row.location}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-[#090C12] border border-white/10 p-4">
                  <div className="font-bold text-[#E5B95C] mb-2 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4" />
                    MySQL Schema (`server/schema.sql`)
                  </div>
                  <pre className="text-[11px] text-gray-300 overflow-x-auto leading-relaxed">
{`CREATE DATABASE skyworld_db;
USE skyworld_db;

CREATE TABLE projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  category VARCHAR(60),
  price_usd DECIMAL(12,2),
  area_sqm INT,
  model_3d_config JSON
);

CREATE TABLE quotes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  client_name VARCHAR(120) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  project_type VARCHAR(100),
  budget_usd DECIMAL(12,2),
  location VARCHAR(120),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`}
                  </pre>
                </div>

                <div className="rounded-xl bg-[#090C12] border border-white/10 p-4">
                  <div className="font-bold text-[#E5B95C] mb-2 flex items-center gap-1.5">
                    <Server className="w-4 h-4" />
                    Node.js + Express REST API (`server/server.js`)
                  </div>
                  <pre className="text-[11px] text-gray-300 overflow-x-auto leading-relaxed">
{`const express = require('express');
const mysql = require('mysql2/promise');
const app = express();
app.use(express.json());

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  database: 'skyworld_db'
});

app.get('/api/projects', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM projects');
  res.json(rows);
});

app.post('/api/quotes', async (req, res) => {
  const { client_name, phone, project_type, budget_usd, location } = req.body;
  await pool.query(
    'INSERT INTO quotes (client_name, phone, project_type, budget_usd, location) VALUES (?, ?, ?, ?, ?)',
    [client_name, phone, project_type, budget_usd, location]
  );
  res.status(201).json({ status: 'saved' });
});`}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}