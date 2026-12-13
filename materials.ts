export type SubItem = { name: string; spec: string; img: string };
export type Material = {
  id: number; category: string; khCategory: string; item: string; khItem: string;
  origin: string; khOrigin: string; image: string; warranty: string; subItems: SubItem[];
};

const RAW = [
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

export const DEFAULT_MATERIALS: Material[] = RAW.map((m, i) => ({ id: i + 1, ...m }));

export type MaterialsMap = Record<string, Material[]>;

export function normalizeMaterials(v: unknown): Material[] {
  if (!Array.isArray(v) || !v.length || !v.some((m: any) => Array.isArray(m?.subItems))) return DEFAULT_MATERIALS;
  return v.map((m: any, i) => ({
    ...DEFAULT_MATERIALS[0], ...m, id: m.id ?? i + 1,
    subItems: Array.isArray(m.subItems) ? m.subItems : []
  }));
}

// Saved value: old format = one array for every house; new format = { default, [projectId]: [...] }
export function normalizeMaterialsMap(v: unknown): MaterialsMap {
  if (Array.isArray(v) || !v || typeof v !== 'object') return { default: normalizeMaterials(v) };
  const out: MaterialsMap = { default: DEFAULT_MATERIALS };
  for (const [k, arr] of Object.entries(v as Record<string, unknown>)) out[k] = normalizeMaterials(arr);
  return out;
}

export function getMaterialsFor(map: MaterialsMap, projectId: unknown): Material[] {
  return map[String(projectId)] ?? map.default ?? DEFAULT_MATERIALS;
}
