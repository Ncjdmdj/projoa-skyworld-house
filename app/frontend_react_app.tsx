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
  Check
} from 'lucide-react';

// ============================================================================
// HERO CAROUSEL SLIDES
// ============================================================================
const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: 'BUILDING DREAMS TOGETHER',
    titleMain: 'Building Skyworld',
    titleHighlight: 'Cambodia',
    khmerSub: 'សាងសង់ផ្ទះក្នុងក្តីស្រមៃរបស់អ្នក',
    tagline: 'Modern Design • Premium Quality • Trusted Quality',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1920&q=90'
  },
  {
    id: 2,
    eyebrow: 'ARCHITECTURAL EXCELLENCE',
    titleMain: 'Luxury Modern',
    titleHighlight: 'Villas',
    khmerSub: 'រចនាបថទំនើប សំណង់រឹងមាំ ប្រណីតភាពឥតខ្ចោះ',
    tagline: '3D BIM Visualization • Turnkey Construction • Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=90'
  },
  {
    id: 3,
    eyebrow: 'TRUSTED ACROSS CAMBODIA',
    titleMain: 'Smart Family',
    titleHighlight: 'Residences',
    khmerSub: 'សាងសង់ដោយវិស្វករជំនាញ និងធានាគុណភាពខ្ពស់',
    tagline: 'On-Time Delivery • Transparent Budget • 24/7 Support',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1920&q=90'
  }
];

// ============================================================================
// INITIAL CATALOG RECORDS (Matches MySQL `skyworld_db.projects` table)
// ============================================================================
const INITIAL_PROJECTS = [
  {
    id: 1,
    tag: 'Luxury Villa',
    title: 'Modern Villa',
    khTitle: 'វីឡាទំនើបប្រណីត',
    price: 120000,
    priceFormatted: '$120,000',
    area: '320 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 5,
    location: 'Chroy Changvar, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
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
    description:
      'Double-height glass facade luxury villa with cantilevered timber soffits, infinity reflecting pool, and warm architectural LED illumination.',
    specs: ['Reinforced Concrete Frame', 'Low-E Tempered Glass', 'Smart Home Automation', 'Teak Wood Accents'],
    modelConfig: { width: 7.5, depth: 5.5, floors: 2, hasPool: true, accentColor: 0xe5b95c }
  },
  {
    id: 2,
    tag: 'Family House',
    title: 'Family House',
    khTitle: 'ផ្ទះគ្រួសារទាន់សម័យ',
    price: 85000,
    priceFormatted: '$85,000',
    area: '240 m²',
    floors: 2,
    bedrooms: 3,
    bathrooms: 4,
    location: 'Sen Sok, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85',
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
    description:
      'Spacious modern tropical family residence engineered for natural cross-ventilation, shaded sky terraces, and multi-generational comfort.',
    specs: ['Thermal Insulated Roof', '2-Car Covered Garage', 'Open-Concept Kitchen', '10-Year Structural Warranty'],
    modelConfig: { width: 6.2, depth: 5.0, floors: 2, hasPool: false, accentColor: 0xd4af37 }
  },
  {
    id: 3,
    tag: 'Modern House',
    title: 'Modern House',
    khTitle: 'ផ្ទះម៉ូតទំនើប ស៊ីវិល័យ',
    price: 65000,
    priceFormatted: '$65,000',
    area: '185 m²',
    floors: 2,
    bedrooms: 3,
    bathrooms: 3,
    location: 'Chbar Ampov, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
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
    description:
      'Contemporary geometric silhouette combining crisp white stucco, wrap-around glass balconies, and warm evening exterior lighting.',
    specs: ['Natural Stone Cladding', 'Frameless Glass Railings', 'Solar-Ready Rooftop', 'Custom Cabinetry'],
    modelConfig: { width: 5.6, depth: 4.6, floors: 2, hasPool: false, accentColor: 0xf3c669 }
  },
  {
    id: 4,
    tag: 'Luxury Villa',
    title: 'Luxury Villa',
    khTitle: 'វីឡាប្រណីត ស្កាយវើល',
    price: 95000,
    priceFormatted: '$95,000',
    area: '275 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 4,
    location: 'Mean Chey, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85',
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
    description:
      'Executive contemporary villa featuring private courtyard terrace, double-volume living hall, and bespoke warm gold architectural trims.',
    specs: ['2-Story Steel & Concrete', 'Private Landscaped Garden', 'High-Efficiency Glazing', 'Full Smart Security'],
    modelConfig: { width: 6.8, depth: 5.2, floors: 2, hasPool: true, accentColor: 0xe5b95c }
  },
  {
    id: 5,
    tag: 'Executive Villa',
    title: 'Skyworld Grand Mansion',
    khTitle: 'ភូមិគ្រឹះ ស្កាយវើល ហ្គ្រេន',
    price: 210000,
    priceFormatted: '$210,000',
    area: '480 m²',
    floors: 3,
    bedrooms: 5,
    bathrooms: 6,
    location: 'BKK1, Phnom Penh',
    image:
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=85',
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
    description:
      'Three-story flagship residence featuring private rooftop lounge, resort lap pool, double-volume living hall, and bespoke marble finishes.',
    specs: ['3-Story Structural Frame', 'Private Elevator Shaft', 'Resort Lap Pool', 'Full Smart Home'],
    modelConfig: { width: 8.5, depth: 6.0, floors: 3, hasPool: true, accentColor: 0xe5b95c }
  },
  {
    id: 6,
    tag: 'Resort Residence',
    title: 'Siem Reap Courtyard Villa',
    khTitle: 'វីឡាលំហែ បែបរីសត',
    price: 145000,
    priceFormatted: '$145,000',
    area: '360 m²',
    floors: 2,
    bedrooms: 4,
    bathrooms: 5,
    location: 'Siem Reap, Cambodia',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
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
    description:
      'Inspired by Khmer tropical modernism with deep cantilevered eaves, lush courtyard gardens, and indoor-outdoor living pavilions.',
    specs: ['Tropical Deep Overhangs', 'Saltwater Pool', 'Hardwood Louvers', 'Rainwater Harvesting'],
    modelConfig: { width: 7.8, depth: 5.6, floors: 2, hasPool: true, accentColor: 0xd4af37 }
  }
];

const BLOG_POSTS = [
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

// ============================================================================
// CUSTOM SVG BRAND LOGO
// ============================================================================
const BrandLogo = ({ size = 'md' }) => {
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
          SKYWORLD <span className="text-[#E8BE68]">CAMBODIA</span>
        </div>
        <div className="text-[9px] sm:text-[10px] font-semibold tracking-widest text-[#E8BE68]/90 uppercase">
          Build Your Dream
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// INTERACTIVE THREE.JS 3D HOUSE VIEWER (WITH PROCEDURAL VILLA FALLBACK)
// ============================================================================
const ThreeHouseViewer = ({ compact = false }) => {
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

      // Plinth / Deck
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.35, 7.2), darkAccentMat);
      plinth.position.set(0, 0.175, 0);
      group.add(plinth);

      // Ground Floor Structure
      const gfBody = new THREE.Mesh(new THREE.BoxGeometry(6.8, 2.5, 4.8), wallMat);
      gfBody.position.set(-0.6, 1.6, -0.4);
      group.add(gfBody);

      // Ground Floor Glass Front
      const gfGlass = new THREE.Mesh(new THREE.BoxGeometry(5.6, 2.1, 0.15), glassMat);
      gfGlass.position.set(-0.6, 1.5, 2.02);
      group.add(gfGlass);

      // Second Floor Cantilevered Volume
      const sfBody = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.4, 5.2), wallMat);
      sfBody.position.set(-0.2, 4.1, -0.1);
      group.add(sfBody);

      // Second Floor Glass Facade
      const sfGlass = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.9, 0.15), glassMat);
      sfGlass.position.set(-0.2, 4.1, 2.52);
      group.add(sfGlass);

      // Gold Architectural Trims & Roof Slab
      const roofSlab = new THREE.Mesh(new THREE.BoxGeometry(8.4, 0.3, 6.0), darkAccentMat);
      roofSlab.position.set(-0.1, 5.45, 0.1);
      group.add(roofSlab);

      const goldTrim = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.12, 6.1), goldMat);
      goldTrim.position.set(-0.1, 5.62, 0.1);
      group.add(goldTrim);

      // Infinity Pool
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

  return (
    <div className="relative w-full h-full bg-[#0B0F17] select-none overflow-hidden">
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      {loadingModel && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-semibold text-[#E8BE68] pointer-events-none">
          Loading 3D Villa Model...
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
                className={`px-2.5 sm:px-3.5 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold capitalize transition-all cursor-pointer ${
                  cameraPreset === view
                    ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold shadow'
                    : 'text-gray-300 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                {view}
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
                  <span>Daylight</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#E8BE68]" />
                  <span>Twilight</span>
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
              <span>Wireframe</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState('home');
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState('en');

  const [projects] = useState(INITIAL_PROJECTS);
  const [projectFilter, setProjectFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalTab, setModalTab] = useState('interior');
  const [activeInteriorIdx, setActiveInteriorIdx] = useState(0);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [dbInspectorOpen, setDbInspectorOpen] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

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
      calcSub: 'Estimate your dream home cost'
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
      calcSub: 'ប៉ាន់ស្មានថវិកាសាងសង់ផ្ទះក្នុងក្តីស្រមៃ'
    }
  };

  const t = uiText[lang] || uiText.en;

  const prevSlide = () => {
    setHeroSlideIdx((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setHeroSlideIdx((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[heroSlideIdx] || HERO_SLIDES[0];

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'projects', label: t.projects, icon: Building2 },
    { id: 'services', label: t.services, icon: Compass },
    { id: 'about', label: t.about, icon: Info },
    { id: 'calculator', label: t.calculator, icon: Calculator },
    { id: 'blog', label: t.blog, icon: BookOpen },
    { id: 'contact', label: t.contact, icon: PhoneCall }
  ];

  const ourServicesChecklist =
    lang === 'km'
      ? [
          'សាងសង់លំនៅដ្ឋាន',
          'ជួសជុល និងកែលម្អផ្ទះ',
          'រចនាផ្នែកខាងក្នុង',
          'រចនាស្ថាបត្យកម្ម',
          'ផ្គត់ផ្គង់សម្ភារៈសំណង់'
        ]
      : [
          'House Construction',
          'Renovation & Remodeling',
          'Interior Design',
          'Architectural Design',
          'Building Material Supply'
        ];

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

  const tierRates = {
    economy: { rate: 280, kh: 'ស្តង់ដារសន្សំសំចៃ' },
    standard: { rate: 375, kh: 'ស្តង់ដារទំនើបគុណភាពខ្ពស់' },
    luxury: { rate: 520, kh: 'ប្រណីតភាពកម្រិតកំពូល' }
  };

  const baseConstructionCost = calcArea * tierRates[calcTier].rate + (calcFloors - 1) * 6500;
  const design3DFee = 2500;
  const poolCost = calcIncludePool ? 14500 : 0;
  const estimatedTotal = baseConstructionCost + design3DFee + poolCost;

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
    { icon: Home, value: '500+', label: t.completedProjects },
    { icon: Users, value: '1,000+', label: t.happyClients },
    { icon: Trophy, value: '15+', label: t.yearsExperience },
    { icon: MapPin, value: 'Phnom Penh', label: t.phnomPenhSub }
  ];

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#0B0D11] text-white font-sans antialiased selection:bg-[#E8BE68] selection:text-black pb-16 xl:pb-0">
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 px-4 py-3 rounded-xl bg-red-950/95 border border-red-500/50 text-xs font-semibold text-white shadow-2xl">
          {toastMessage}
        </div>
      )}

      {/* ====================================================================
          1. TOP HEADER / NAVBAR (MOBILE & DESKTOP OPTIMIZED)
         ==================================================================== */}
      <header className="sticky top-0 z-40 w-full bg-[#0B0D11]/95 backdrop-blur-md border-b border-[#E8BE68]/25">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-1.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-left focus:outline-none min-w-0 shrink cursor-pointer"
          >
            <BrandLogo />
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
              href="tel:+85512345678"
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap text-gray-200 hover:text-[#E8BE68] hover:bg-white/[0.05] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>+855 12 345 678</span>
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
              href="tel:+85512345678"
              className="mt-2 w-full px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 text-[#E8BE68] bg-[#E8BE68]/10 border border-[#E8BE68]/30"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call: +855 12 345 678</span>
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
                2. FULL-BLEED HERO BANNER (PREMIUM MOBILE & DESKTOP DESIGN)
               ============================================================== */}
            <section className="relative w-full min-h-[510px] sm:min-h-[520px] lg:min-h-[560px] flex items-center overflow-hidden border-b border-[#E8BE68]/45">
              <img
                src={currentSlide.image}
                alt={currentSlide.titleMain}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center scale-[1.03] transition-all duration-700"
              />

              {/* Desktop Left-to-Right Dark Gradient */}
              <div
                className="hidden md:block absolute inset-y-0 left-0 w-[68%] lg:w-[64%] pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, #0B0D11 0%, rgba(11,13,17,0.96) 48%, rgba(11,13,17,0.72) 74%, rgba(11,13,17,0) 100%)'
                }}
              />
              <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-[#0B0D11]/25 pointer-events-none" />

              {/* Mobile Cinematic Dark Vignette & Cloud Mist Overlay */}
              <div
                className="md:hidden absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(11,13,17,0.88) 0%, rgba(11,13,17,0.45) 36%, rgba(11,13,17,0.84) 76%, #0B0D11 100%)'
                }}
              />
              <div
                className="md:hidden absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 82% 20%, rgba(232,190,104,0.22) 0%, rgba(11,13,17,0.4) 55%, rgba(11,13,17,0.95) 100%)'
                }}
              />

              {/* Subtle Drifting Cloud/Mist Texture Layer for Both Phone & Desktop */}
              <style>{`
                @keyframes cloudFloatSlow {
                  0% { transform: translate3d(-4%, 0, 0) scale(1.05); }
                  50% { transform: translate3d(4%, -1.5%, 0) scale(1.08); }
                  100% { transform: translate3d(-4%, 0, 0) scale(1.05); }
                }
                .animate-hero-clouds {
                  animation: cloudFloatSlow 18s ease-in-out infinite;
                }
              `}</style>
              <img
                src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?auto=format&fit=crop&w=1600&q=80"
                alt="Dramatic Sky Clouds"
                aria-hidden="true"
                className="animate-hero-clouds absolute inset-x-0 top-0 h-[62%] w-full object-cover object-top opacity-45 mix-blend-screen pointer-events-none select-none"
                style={{
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 55%, transparent 100%)'
                }}
              />

              {/* Left / Right Slide Arrows (Sleek Edge Placement on Mobile) */}
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Slide"
                className="flex absolute left-1.5 sm:left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-black/55 backdrop-blur-md hover:bg-gradient-to-r hover:from-[#F6D992] hover:to-[#C89436] hover:text-black border border-white/20 hover:border-transparent text-white/90 items-center justify-center shadow-lg transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Slide"
                className="flex absolute right-1.5 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-black/55 backdrop-blur-md hover:bg-gradient-to-r hover:from-[#F6D992] hover:to-[#C89436] hover:text-black border border-white/20 hover:border-transparent text-white/90 items-center justify-center shadow-lg transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </button>

              {/* Hero Content */}
              <div className="relative z-10 max-w-[1380px] mx-auto px-9 sm:px-14 lg:px-16 w-full pt-8 pb-12 sm:py-10">
                {/* Mobile Floating Luxury Motto Pill */}
                <div className="md:hidden inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-[#E8BE68]/35 mb-4 shadow-md">
                  <Sparkles className="w-3 h-3 text-[#E8BE68]" />
                  <span className="font-serif italic text-[11px] text-[#F6D992] tracking-wide">
                    Your Dream Home • Our Mission
                  </span>
                </div>

                <div className="max-w-xl relative">
                  <div className="flex items-end gap-2 sm:gap-3 mb-2 min-w-0">
                    <span className="text-[10px] sm:text-sm font-bold tracking-[0.16em] sm:tracking-[0.18em] text-[#E8BE68] uppercase shrink-0">
                      {currentSlide.eyebrow}
                    </span>
                    <svg
                      viewBox="0 0 220 46"
                      className="w-20 sm:w-52 h-auto text-[#E8BE68] opacity-95 pointer-events-none -mb-0.5 sm:-mb-1 shrink"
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

                  <h1 className="text-[34px] sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.06] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                    {currentSlide.titleMain}
                    <span className="block bg-gradient-to-r from-[#F9E2A8] via-[#E8BE68] to-[#C89436] bg-clip-text text-transparent mt-0.5">
                      {currentSlide.titleHighlight}
                    </span>
                  </h1>

                  <p className="mt-3 text-[15px] sm:text-2xl font-bold text-white/95 tracking-wide leading-[1.75] py-0.5">
                    {currentSlide.khmerSub}
                  </p>

                  {/* Feature Badges Row */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-sm text-gray-300 font-medium">
                    {currentSlide.tagline.split('•').map((tag, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5">
                        {idx > 0 && <span className="text-[#E8BE68]">•</span>}
                        <span>{tag.trim()}</span>
                      </span>
                    ))}
                  </div>

                  {/* 2 Sleek Action Buttons on Both Phone & Desktop */}
                  <div className="mt-6 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3.5">
                    <button
                      type="button"
                      onClick={() => navigateTo('projects')}
                      className="group relative overflow-hidden px-2.5 sm:px-6 py-3 rounded-full bg-gradient-to-r from-[#F6D992] via-[#E8BE68] to-[#C89436] text-[#0B0D11] font-extrabold text-[10.5px] sm:text-sm flex items-center justify-center gap-1 sm:gap-2 shadow-[0_6px_22px_rgba(232,190,104,0.35)] hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
                    >
                      <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      <span className="whitespace-nowrap">{t.exploreProjects}</span>
                      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setVideoModalOpen(true)}
                      className="group px-2.5 sm:px-6 py-3 rounded-full bg-[#12151C]/85 backdrop-blur-md hover:bg-[#1B202C] border border-[#E8BE68]/55 hover:border-[#F6D992] text-white font-semibold text-[10.5px] sm:text-sm flex items-center justify-center gap-1.5 sm:gap-2.5 shadow-lg active:scale-[0.98] transition cursor-pointer"
                    >
                      <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[#F6D992] to-[#C89436] text-[#0B0D11] flex items-center justify-center shrink-0">
                        <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                      </span>
                      <span className="whitespace-nowrap">{t.watchVideo}</span>
                    </button>
                  </div>
                </div>

                {/* Desktop Handwritten Tagline */}
                <div className="hidden md:block absolute top-10 right-12 lg:right-16 text-center select-none pointer-events-none transform -rotate-6">
                  <div className="font-serif italic text-2xl lg:text-3xl text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    Your Dream Home
                  </div>
                  <div className="font-serif italic text-xl lg:text-2xl text-[#E8BE68] drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    Our Mission
                  </div>
                  <div className="mt-1 mx-auto w-28 h-[1.5px] bg-gradient-to-r from-transparent via-[#E8BE68] to-transparent" />
                </div>
              </div>

              {/* Slide Pagination Dots */}
              <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setHeroSlideIdx(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    className={`h-1.5 sm:h-2 rounded-full transition-all duration-200 cursor-pointer ${
                      heroSlideIdx === idx
                        ? 'w-7 bg-[#E8BE68]'
                        : 'w-2 bg-white/45 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </section>

            {/* ==============================================================
                3. STATS STRIP (CONTINUOUS MARQUEE ON BOTH PHONE & DESKTOP)
               ============================================================== */}
            <section className="w-full max-w-[100vw] bg-[#11141C] border-b border-[#E8BE68]/35 overflow-hidden py-3.5 sm:py-4 relative">
              <style>{`
                @keyframes statsMarquee {
                  0% { transform: translate3d(0%, 0, 0); }
                  100% { transform: translate3d(-50%, 0, 0); }
                }
                .animate-stats-marquee {
                  display: flex;
                  flex-wrap: nowrap;
                  width: max-content;
                  will-change: transform;
                  animation: statsMarquee 16s linear infinite;
                }
                @media (min-width: 768px) {
                  .animate-stats-marquee {
                    animation-duration: 22s;
                  }
                }
                .animate-stats-marquee:hover {
                  animation-play-state: paused;
                }
              `}</style>

              <div className="animate-stats-marquee items-center">
                {[0, 1].map((loopIndex) => (
                  <div
                    key={loopIndex}
                    className="flex flex-nowrap items-center shrink-0 gap-6 sm:gap-16 pr-6 sm:pr-16"
                  >
                    {statsList.map((st, i) => {
                      const StIcon = st.icon;
                      return (
                        <div
                          key={`${loopIndex}-${i}`}
                          className="flex items-center gap-3 sm:gap-3.5 shrink-0 border-l border-white/12 pl-5 sm:pl-12"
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
                            {project.tag}
                          </span>
                        </div>

                        <div className="p-2.5 sm:p-3.5 pt-1.5 sm:pt-2 flex items-end justify-between gap-1.5">
                          <div className="min-w-0">
                            <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#E8BE68] transition truncate">
                              {project.title}
                            </h3>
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
                          <option value="">Select House Type</option>
                          <option value="Modern Villa">Modern Villa</option>
                          <option value="Family House">Family House</option>
                          <option value="Modern House">Modern House</option>
                          <option value="Luxury Villa">Luxury Villa</option>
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
                          <option value="">Select Size</option>
                          <option value="120 m²">100 sqm</option>
                          <option value="180 m²">150 sqm</option>
                          <option value="250 m²">220 sqm</option>
                          <option value="350 m²">350 sqm</option>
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
                          <option value="Phnom Penh">Phnom Penh</option>
                          <option value="Siem Reap">Siem Reap</option>
                          <option value="Kampot">Kampot</option>
                          <option value="Sihanoukville">Sihanoukville</option>
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-gray-700 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {quickEstimateAmount !== null && (
                      <div className="mt-3 px-3.5 py-2.5 rounded-lg bg-black/75 border border-[#E8BE68]/50 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-gray-200">
                          Estimated Cost ({quickHouseType || 'Custom Villa'} •{' '}
                          {quickSize || '200 sqm'} • {quickLocation}):{' '}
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
                          Lock Quote →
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
                  ARCHITECTURAL PORTFOLIO • MYSQL LIVE CATALOG
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                  COMPLETED AND TURNKEY VILLA PROJECTS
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
                      {cat}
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
                        {project.tag}
                      </span>
                      <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 text-xs text-gray-200">
                        {project.area} • {project.floors} Floors
                      </span>
                    </div>

                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg sm:text-xl font-bold text-white">
                            {project.title}
                          </h3>
                          <span className="text-lg sm:text-xl font-extrabold text-[#E5B95C]">
                            {project.priceFormatted}
                          </span>
                        </div>
                        <div className="text-xs text-[#E5B95C]/90 mt-0.5">{project.khTitle}</div>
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
                          <span>Interior & 3D</span>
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
                          className="px-3.5 sm:px-4 py-2 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] hover:brightness-110 text-black text-xs font-bold flex items-center gap-1.5 transition shadow cursor-pointer"
                        >
                          <span>Order Build</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {activeRoute === 'walkthrough' && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 sm:mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#E5B95C] uppercase">
                  <Box className="w-4 h-4" />
                  <span>THREE.JS WEBGL ARCHITECTURAL VISUALIZER</span>
                </div>
                <h1 className="text-xl sm:text-3xl font-extrabold text-white mt-1">
                  Interactive 3D Luxury Villa Walkthrough
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {projects.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      (selectedProject?.id || 1) === p.id
                        ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black border-[#E5B95C] font-bold shadow'
                        : 'bg-[#121722] text-gray-300 border-white/10 hover:border-[#E5B95C]/50'
                    }`}
                  >
                    {p.title} ({p.priceFormatted})
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-9 h-[360px] sm:h-[560px] rounded-2xl overflow-hidden border border-[#E5B95C]/40 shadow-2xl">
                <ThreeHouseViewer compact={false} />
              </div>

              <div className="lg:col-span-3 rounded-2xl bg-[#121722] border border-white/10 p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {selectedProject ? selectedProject.title : 'Modern Villa'}
                  </h3>
                  <p className="text-xs text-[#E5B95C] mt-0.5">
                    {selectedProject ? selectedProject.khTitle : 'វីឡាទំនើបប្រណីត ស្កាយវើល'}
                  </p>

                  <div className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400">Turnkey Estimate</span>
                      <span className="font-bold text-[#E5B95C]">
                        {selectedProject ? selectedProject.priceFormatted : '$120,000'}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400">Total Floor Area</span>
                      <span className="font-semibold text-white">
                        {selectedProject ? selectedProject.area : '320 m²'}
                      </span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400">Structure</span>
                      <span className="font-semibold text-white">Reinforced Concrete + Glass</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-white/10">
                      <span className="text-gray-400">Build Timeline</span>
                      <span className="font-semibold text-white">6 – 8 Months</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setQuoteModalOpen(true)}
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black font-bold text-xs flex items-center justify-center gap-2 shadow cursor-pointer"
                  >
                    <span>Request Blueprint & Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('calculator')}
                    className="w-full py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-white font-semibold text-xs cursor-pointer"
                  >
                    Customize Dimensions in Calculator
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeRoute === 'calculator' && (
          <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                INSTANT ESTIMATION ENGINE
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                {t.calcTitle}
              </h1>
              <p className="text-xs sm:text-sm text-gray-400 mt-2">
                គណនាតម្លៃសាងសង់ផ្ទះបឋមភ្លាមៗ ដោយផ្អែកលើទំហំផ្ទៃក្រឡា ចំនួនជាន់ និងកម្រិតសម្ភារៈសំណង់។
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              <div className="lg:col-span-7 rounded-2xl bg-[#121722] border border-white/10 p-5 sm:p-8 space-y-6">
                <div>
                  <div className="flex justify-between text-xs sm:text-sm font-semibold mb-2">
                    <span className="text-gray-300 flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[#E5B95C]" />
                      Total Construction Area (ទំហំផ្ទៃសាងសង់)
                    </span>
                    <span className="text-[#E5B95C] font-extrabold text-base sm:text-lg">
                      {calcArea} m²
                    </span>
                  </div>
                  <input
                    type="range"
                    min="80"
                    max="800"
                    step="10"
                    value={calcArea}
                    onChange={(e) => setCalcArea(Number(e.target.value))}
                    className="w-full accent-[#E5B95C] cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500 mt-1">
                    <span>80 m² (Compact)</span>
                    <span>320 m² (Modern Villa)</span>
                    <span>800 m² (Grand Mansion)</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2.5">
                    Number of Floors (ចំនួនជាន់)
                  </label>
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    {[1, 2, 3].map((fl) => (
                      <button
                        key={fl}
                        type="button"
                        onClick={() => setCalcFloors(fl)}
                        className={`py-2.5 sm:py-3 px-2 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer ${
                          calcFloors === fl
                            ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black border-[#E5B95C] shadow'
                            : 'bg-[#0D111A] text-gray-300 border-white/10 hover:border-[#E5B95C]/50'
                        }`}
                      >
                        {fl} {fl === 1 ? 'Floor (E0)' : `Floors (E0–E${fl - 1})`}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2.5">
                    Architectural Finish Grade (កម្រិតគុណភាពសំណង់)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {Object.entries(tierRates).map(([key, info]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCalcTier(key)}
                        className={`p-3.5 rounded-xl border text-left transition cursor-pointer ${
                          calcTier === key
                            ? 'bg-[#E5B95C]/15 border-[#E5B95C] text-white'
                            : 'bg-[#0D111A] border-white/10 text-gray-400 hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs font-bold text-[#E5B95C] uppercase">{key}</div>
                        <div className="text-sm font-extrabold text-white mt-0.5">
                          ${info.rate} / m²
                        </div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{info.kh}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 pt-2">
                  <div>
                    <div className="text-sm font-semibold text-white">
                      Include Private Infinity Swimming Pool
                    </div>
                    <div className="text-xs text-gray-400">
                      Adds architectural pool deck, filtration & underwater LED (+$14,500)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCalcIncludePool(!calcIncludePool)}
                    className={`w-12 h-6 rounded-full transition p-1 shrink-0 cursor-pointer ${
                      calcIncludePool ? 'bg-[#E5B95C]' : 'bg-gray-700'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-black transition-transform ${
                        calcIncludePool ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#171D2B] to-[#10141E] border border-[#E5B95C]/40 p-5 sm:p-8 flex flex-col justify-between shadow-2xl">
                <div>
                  <div className="text-xs font-bold tracking-widest text-[#E5B95C] uppercase">
                    ESTIMATED TURNKEY BUDGET
                  </div>
                  <div className="text-3xl sm:text-5xl font-extrabold text-white mt-2">
                    ${estimatedTotal.toLocaleString()}
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Includes structural engineering, MEP, architectural finish & 3D BIM modeling.
                  </p>

                  <div className="mt-6 space-y-3 text-xs border-t border-white/10 pt-4">
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">
                        Base Build ({calcArea} m² × ${tierRates[calcTier].rate})
                      </span>
                      <span className="font-semibold text-white shrink-0">
                        ${baseConstructionCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">
                        3D Architectural & Structural Blueprint
                      </span>
                      <span className="font-semibold text-white shrink-0">
                        ${design3DFee.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">Swimming Pool & Courtyard</span>
                      <span className="font-semibold text-white shrink-0">
                        ${poolCost.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={handleSaveEstimateToQuote}
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] hover:brightness-110 text-black font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition cursor-pointer"
                  >
                    <span>
                      {calcSavedToast
                        ? 'Preparing Official Quote...'
                        : 'Lock In Estimate & Request Quote'}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeRoute === 'blog' && (
          <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div className="mb-6 sm:mb-8">
              <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                ARCHITECTURE & CONSTRUCTION INSIGHTS
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                Skyworld Cambodia Journal & Guides
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="rounded-2xl overflow-hidden bg-[#121722] border border-white/10 hover:border-[#E5B95C]/50 transition flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="relative h-48 sm:h-52 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/75 text-[11px] font-semibold text-[#E5B95C] border border-[#E5B95C]/30">
                        {post.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="text-[11px] text-gray-400">{post.date}</div>
                      <h2 className="text-lg font-bold text-white mt-1 leading-snug">
                        {post.title}
                      </h2>
                      <div className="text-xs text-[#E5B95C] mt-1">{post.khTitle}</div>
                      <p className="text-xs text-gray-400 mt-3 leading-relaxed">{post.excerpt}</p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => setQuoteModalOpen(true)}
                      className="text-xs font-bold text-[#E5B95C] hover:underline flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Consult an Architect on This Topic</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {(activeRoute === 'services' || activeRoute === 'about' || activeRoute === 'contact') && (
          <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <div className="text-xs font-bold tracking-[0.2em] text-[#E5B95C] uppercase">
                    SKYWORLD CAMBODIA • BUILD YOUR DREAM
                  </div>
                  <h1 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
                    {activeRoute === 'services' && 'Professional End-to-End Construction Services'}
                    {activeRoute === 'about' && 'Building Cambodia’s Skyline & Luxury Homes'}
                    {activeRoute === 'contact' && 'Visit Our Phnom Penh Design & Engineering Studio'}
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
                <h2 className="text-xl font-bold text-white">Schedule Free Consultation</h2>
                <p className="text-xs text-gray-400 mt-1">
                  Submit your project details directly to our engineering team.
                </p>

                <form onSubmit={handleQuoteSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Full Name / ឈ្មោះពេញ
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
                        Phone / លេខទូរស័ព្ទ
                      </label>
                      <input
                        type="tel"
                        required
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                        placeholder="+855 12 345 678"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-300 mb-1">
                        Estimated Budget (USD)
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
                      Location / ទីតាំងសាងសង់
                    </label>
                    <input
                      type="text"
                      value={quoteForm.location}
                      onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                      placeholder="Phnom Penh, Cambodia"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-full bg-gradient-to-r from-[#F6D992] to-[#C89436] hover:brightness-110 text-black font-bold text-sm flex items-center justify-center gap-2 shadow cursor-pointer transition"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Inquiry</span>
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
                    Our Dedicated On-Site Construction Team
                    <span className="block text-base sm:text-xl text-[#E5B95C] mt-1">
                      (ក្រុមការងារសាងសង់ដ៏ជំនាញនៅការដ្ឋានផ្ទាល់)
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    ជួបជាមួយក្រុមវិស្វករ មេការ និងកម្មករជំនាញរបស់យើង ដែលកំពុងខិតខំប្រឹងប្រែងសាងសង់សំណង់ដ៏រឹងមាំ ប្រកបដោយទំនួលខុសត្រូវខ្ពស់នៅតាមការដ្ឋានផ្ទាល់។ We have certified, highly trained professionals ensuring safe, precise, and high-quality execution daily.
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
      </main>

      {/* ====================================================================
          6. FOOTER (MOBILE SAFE-AREA & RESPONSIVE STACKING)
         ==================================================================== */}
      <footer className="w-full bg-[#0B0D11] border-t border-[#E8BE68]/40">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-4 flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
          <BrandLogo size="sm" />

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
            <a href="tel:+85512345678" className="flex items-center gap-1.5 hover:text-[#E8BE68]">
              <Phone className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>+855 12 345 678</span>
            </a>
            <a
              href="mailto:info@skyworld.com"
              className="flex items-center gap-1.5 hover:text-[#E8BE68]"
            >
              <Mail className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>info@skyworld.com</span>
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E8BE68] shrink-0" />
              <span>Phnom Penh, Cambodia</span>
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
          © 2025 Skyworld Cambodia. All Rights Reserved.
        </div>
      </footer>

      {/* ====================================================================
          7. MOBILE APP-STYLE BOTTOM NAVIGATION BAR (VISIBLE ON PHONE & TABLET)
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
          MODAL 1: PROJECT DETAILS, INTERIOR GALLERY & 3D PREVIEW
         ==================================================================== */}
      {selectedProject && activeRoute !== 'walkthrough' && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
          <div className="bg-[#121722] border border-[#E5B95C]/40 rounded-2xl max-w-5xl w-full max-h-[90dvh] overflow-y-auto shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-white/10">
              <div className="min-w-0">
                <span className="text-[11px] sm:text-xs font-bold text-[#E5B95C] uppercase">
                  {selectedProject.tag} • {selectedProject.location}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white truncate">
                  {selectedProject.title} ({selectedProject.khTitle})
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-[#0A0E17] p-1 rounded-full border border-white/15">
                  <button
                    type="button"
                    onClick={() => setModalTab('interior')}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                      modalTab === 'interior'
                        ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    រូបខាងក្នុងផ្ទះ ({selectedProject.interiorGallery?.length || 0})
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalTab('3d')}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition cursor-pointer ${
                      modalTab === '3d'
                        ? 'bg-gradient-to-r from-[#F6D992] to-[#C89436] text-black'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    3D Model
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.15] text-gray-300 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-[#0B0F17] flex flex-col justify-between">
                {modalTab === 'interior' && selectedProject.interiorGallery?.length > 0 ? (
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
                ) : (
                  <div className="h-72 sm:h-80 md:h-[410px]">
                    <ThreeHouseViewer compact={false} />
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

                  <p className="text-xs text-gray-300 mt-3 leading-relaxed">
                    {selectedProject.description}
                  </p>

                  <div className="mt-4">
                    <div className="text-xs font-bold text-white uppercase tracking-wider mb-2">
                      Included Specifications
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
                    <span>Get Quote for This Villa</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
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
                  FREE ARCHITECTURAL CONSULTATION
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Request a Construction Quote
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
                <h4 className="text-lg font-bold text-white">Quote Request Saved!</h4>
                <p className="text-xs text-gray-400">
                  Your inquiry has been stored in our MySQL database. Our Phnom Penh engineering
                  team will contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">
                    Full Name / ឈ្មោះអតិថិជន *
                  </label>
                  <input
                    type="text"
                    required
                    value={quoteForm.client_name}
                    onChange={(e) => setQuoteForm({ ...quoteForm, client_name: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Phone / Telegram *
                    </label>
                    <input
                      type="tel"
                      required
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="+855 12 345 678"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      House Design Model
                    </label>
                    <select
                      value={quoteForm.project_type}
                      onChange={(e) => setQuoteForm({ ...quoteForm, project_type: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0A0E17] border border-white/15 text-sm text-white focus:border-[#E5B95C] focus:outline-none"
                    >
                      <option value="Modern Villa">Modern Villa ($120,000)</option>
                      <option value="Family House">Family House ($85,000)</option>
                      <option value="Modern House">Modern House ($65,000)</option>
                      <option value="Luxury Villa">Luxury Villa ($95,000)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1">
                      Target Budget (USD)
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
                      Project Location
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
                  <span>Submit Quote Request</span>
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
                  Skyworld Cambodia — Interactive 3D Villa & Interior Walkthrough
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
              <ThreeHouseViewer compact={false} />
              <div className="absolute top-3 left-3 right-3 sm:right-auto px-3 py-1.5 rounded-lg bg-black/75 border border-white/15 text-[11px] sm:text-xs text-white">
                Three.js Live 3D Model • Drag 360° or Switch Camera Angles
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