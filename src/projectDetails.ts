// Default house details, in the same order as the public INITIAL_PROJECTS (admin falls back to these by position).
export type Gal = { room: string; url: string };
export type Ext = { angle: string; url: string };
export type Room = { id: string; name: string; khName: string; dimensions: string; area: string; floor: string; details: string };
export type ProjectDetails = { description: string; specs: string[]; interiorGallery: Gal[]; exteriorViews: Ext[]; roomSpecs: Room[] };

export const PROJECT_DETAILS: ProjectDetails[] = [
  {
    "description": "Double-height glass facade luxury villa with cantilevered timber soffits, infinity reflecting pool, and warm architectural LED illumination.",
    "specs": [
      "Reinforced Concrete Frame",
      "Low-E Tempered Glass",
      "Smart Home Automation",
      "Teak Wood Accents"
    ],
    "interiorGallery": [
      {
        "room": "Living Room (បន្ទប់ទទួលភ្ញៀវ)",
        "url": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Modern Kitchen (ផ្ទះបាយទំនើប)",
        "url": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Master Bedroom (បន្ទប់គេងមេគ្រួសារ)",
        "url": "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Luxury Bathroom (បន្ទប់ទឹកប្រណីត)",
        "url": "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "exteriorViews": [
      {
        "angle": "Front Facade (ផ្នែកខាងមុខ)",
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Side & Pool View (ផ្នែកចំហៀង និងអាងហែលទឹក)",
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Rear Garden Terrace (ផ្នែកខាងក្រោយផ្ទះ)",
        "url": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Evening Lighting (ទិដ្ឋភាពពេលរាត្រី)",
        "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "roomSpecs": [
      {
        "id": "living",
        "name": "Living Room",
        "khName": "បន្ទប់ទទួលភ្ញៀវ",
        "dimensions": "7.5m × 5.8m",
        "area": "43.5 m²",
        "floor": "Ground Floor (E0)",
        "details": "ពិដានខ្ពស់ 6.5m ភ្ជាប់កញ្ចក់ Low-E ទទួលពន្លឺធម្មជាតិ និងមើលឃើញអាងហែលទឹក។"
      },
      {
        "id": "kitchen",
        "name": "Modern Kitchen",
        "khName": "ផ្ទះបាយ និងកន្លែងញ៉ាំអាហារ",
        "dimensions": "5.5m × 4.2m",
        "area": "23.1 m²",
        "floor": "Ground Floor (E0)",
        "details": "បំពាក់តុថ្មម៉ាប Island និងទូផ្ទះបាយប្រណីតស្តង់ដារអឺរ៉ុប។"
      },
      {
        "id": "master",
        "name": "Master Bedroom",
        "khName": "បន្ទប់គេងមេគ្រួសារ",
        "dimensions": "6.2m × 5.0m",
        "area": "31.0 m²",
        "floor": "Second Floor (E1)",
        "details": "មានយ៉រលំហែឯកជន បន្ទប់ទឹកប្រណីត និងទូសម្លៀកបំពាក់ Walk-in Closet។"
      },
      {
        "id": "bath",
        "name": "Luxury Bathroom",
        "khName": "បន្ទប់ទឹកប្រណីត",
        "dimensions": "3.6m × 2.8m",
        "area": "10.1 m²",
        "floor": "Second Floor (E1)",
        "details": "ការ៉ូថ្មម៉ាបមិនរអិល អាងងូតទឹក និងឧបករណ៍បន្ទប់ទឹកម៉ាក Kohler/TOTO។"
      }
    ]
  },
  {
    "description": "Spacious modern tropical family residence engineered for natural cross-ventilation, shaded sky terraces, and multi-generational comfort.",
    "specs": [
      "Thermal Insulated Roof",
      "2-Car Covered Garage",
      "Open-Concept Kitchen",
      "10-Year Structural Warranty"
    ],
    "interiorGallery": [
      {
        "room": "Living Room (បន្ទប់ទទួលភ្ញៀវ)",
        "url": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Dining & Kitchen (ផ្ទះបាយ និងកន្លែងញ៉ាំអាហារ)",
        "url": "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Family Bedroom (បន្ទប់គេង)",
        "url": "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "exteriorViews": [
      {
        "angle": "Front Facade (ផ្នែកខាងមុខ)",
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Side View (ផ្នែកចំហៀង)",
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Rear View (ផ្នែកខាងក្រោយ)",
        "url": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "roomSpecs": [
      {
        "id": "living",
        "name": "Living Room",
        "khName": "បន្ទប់ទទួលភ្ញៀវ",
        "dimensions": "6.5m × 4.8m",
        "area": "31.2 m²",
        "floor": "Ground Floor (E0)",
        "details": "បន្ទប់ទទួលភ្ញៀវធំទូលាយ មានខ្យល់ចេញចូលធម្មជាតិគ្រប់គ្រាន់។"
      },
      {
        "id": "kitchen",
        "name": "Dining & Kitchen",
        "khName": "ផ្ទះបាយ និងកន្លែងញ៉ាំអាហារ",
        "dimensions": "5.0m × 4.0m",
        "area": "20.0 m²",
        "floor": "Ground Floor (E0)",
        "details": "ផ្ទះបាយបើកទូលាយ ងាយស្រួលរៀបចំអាហារជុំគ្រួសារ។"
      },
      {
        "id": "master",
        "name": "Family Bedroom",
        "khName": "បន្ទប់គេងគ្រួសារ",
        "dimensions": "5.4m × 4.5m",
        "area": "24.3 m²",
        "floor": "Second Floor (E1)",
        "details": "បន្ទប់គេងធំមានបង្អួចកញ្ចក់ធំ និងបន្ទប់ទឹកផ្ទាល់ខ្លួន។"
      }
    ]
  },
  {
    "description": "Contemporary geometric silhouette combining crisp white stucco, wrap-around glass balconies, and warm evening exterior lighting.",
    "specs": [
      "Natural Stone Cladding",
      "Frameless Glass Railings",
      "Solar-Ready Rooftop",
      "Custom Cabinetry"
    ],
    "interiorGallery": [
      {
        "room": "Living Area (កន្លែងទទួលភ្ញៀវ)",
        "url": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Compact Kitchen (ផ្ទះបាយ)",
        "url": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Cozy Bedroom (បន្ទប់គេង)",
        "url": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "exteriorViews": [
      {
        "angle": "Front Facade (ផ្នែកខាងមុខ)",
        "url": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Side Angle (ផ្នែកចំហៀង)",
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "roomSpecs": [
      {
        "id": "living",
        "name": "Living Area",
        "khName": "កន្លែងទទួលភ្ញៀវ",
        "dimensions": "5.5m × 4.2m",
        "area": "23.1 m²",
        "floor": "Ground Floor (E0)",
        "details": "រចនាបែប Minimalist ទំនើប សន្សំសំចៃទីធ្លា និងភ្លឺស្រឡះ។"
      },
      {
        "id": "kitchen",
        "name": "Compact Kitchen",
        "khName": "ផ្ទះបាយទាន់សម័យ",
        "dimensions": "4.2m × 3.5m",
        "area": "14.7 m²",
        "floor": "Ground Floor (E0)",
        "details": "ផ្ទះបាយបំពាក់ទូជញ្ជាំងពេញលេញ និងប្រព័ន្ធបឺតផ្សែង។"
      },
      {
        "id": "master",
        "name": "Cozy Bedroom",
        "khName": "បន្ទប់គេង",
        "dimensions": "4.8m × 4.0m",
        "area": "19.2 m²",
        "floor": "Second Floor (E1)",
        "details": "បន្ទប់គេងផាសុកភាព មានយ៉រខាងមុខស្រូបខ្យល់អាកាស។"
      }
    ]
  },
  {
    "description": "Executive contemporary villa featuring private courtyard terrace, double-volume living hall, and bespoke warm gold architectural trims.",
    "specs": [
      "2-Story Steel & Concrete",
      "Private Landscaped Garden",
      "High-Efficiency Glazing",
      "Full Smart Security"
    ],
    "interiorGallery": [
      {
        "room": "Grand Living Hall (បន្ទប់ទទួលភ្ញៀវធំ)",
        "url": "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Island Kitchen (ផ្ទះបាយបែបអឺរ៉ុប)",
        "url": "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Suite Bedroom (បន្ទប់គេង)",
        "url": "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "exteriorViews": [
      {
        "angle": "Front Facade (ផ្នែកខាងមុខ)",
        "url": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Side Courtyard (ផ្នែកចំហៀង)",
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "roomSpecs": [
      {
        "id": "living",
        "name": "Grand Living Hall",
        "khName": "បន្ទប់ទទួលភ្ញៀវធំ",
        "dimensions": "7.0m × 5.2m",
        "area": "36.4 m²",
        "floor": "Ground Floor (E0)",
        "details": "បន្ទប់ទទួលភ្ញៀវបែបប្រណីត ភ្ជាប់សួនច្បារខាងមុខផ្ទះ។"
      },
      {
        "id": "kitchen",
        "name": "Island Kitchen",
        "khName": "ផ្ទះបាយបែបអឺរ៉ុប",
        "dimensions": "5.2m × 4.0m",
        "area": "20.8 m²",
        "floor": "Ground Floor (E0)",
        "details": "បំពាក់គ្រឿងបរិក្ខារទំនើប និងតុថ្មម៉ាបធំទូលាយ។"
      },
      {
        "id": "master",
        "name": "Suite Bedroom",
        "khName": "បន្ទប់គេងប្រណីត",
        "dimensions": "5.8m × 4.8m",
        "area": "27.8 m²",
        "floor": "Second Floor (E1)",
        "details": "បន្ទប់គេងធំទូលាយ បំពាក់ភ្លើង LED ទន់ភ្លន់។"
      }
    ]
  },
  {
    "description": "Three-story flagship residence featuring private rooftop lounge, resort lap pool, double-volume living hall, and bespoke marble finishes.",
    "specs": [
      "3-Story Structural Frame",
      "Private Elevator Shaft",
      "Resort Lap Pool",
      "Full Smart Home"
    ],
    "interiorGallery": [
      {
        "room": "Royal Living Lounge (បន្ទប់ទទួលភ្ញៀវប្រណីត)",
        "url": "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Chef Kitchen (ផ្ទះបាយធំទូលាយ)",
        "url": "https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Penthouse Bedroom (បន្ទប់គេងជាន់លើ)",
        "url": "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "exteriorViews": [
      {
        "angle": "Front Mansion Facade (ផ្នែកខាងមុខភូមិគ្រឹះ)",
        "url": "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Poolside Pavilion (អាងហែលទឹក និងចំហៀង)",
        "url": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "roomSpecs": [
      {
        "id": "living",
        "name": "Royal Living Lounge",
        "khName": "បន្ទប់ទទួលភ្ញៀវធំលំដាប់អភិជន",
        "dimensions": "9.0m × 6.5m",
        "area": "58.5 m²",
        "floor": "Ground Floor (E0)",
        "details": "សាលទទួលភ្ញៀវធំបំផុត តុបតែងថ្មម៉ាបធម្មជាតិ និងជណ្តើរយន្តឯកជន។"
      },
      {
        "id": "kitchen",
        "name": "Chef Kitchen",
        "khName": "ផ្ទះបាយធំទូលាយ",
        "dimensions": "6.5m × 4.8m",
        "area": "31.2 m²",
        "floor": "Ground Floor (E0)",
        "details": "បែងចែកផ្ទះបាយសើម និងផ្ទះបាយស្ងួតដាច់ដោយឡែក។"
      },
      {
        "id": "master",
        "name": "Penthouse Bedroom",
        "khName": "បន្ទប់គេងជាន់ទី ៣",
        "dimensions": "8.0m × 6.0m",
        "area": "48.0 m²",
        "floor": "Third Floor (E2)",
        "details": "បន្ទប់គេងជាន់កំពូល មានសួនលើដំបូល និងអាងត្រាំទឹក Jacuzzi។"
      }
    ]
  },
  {
    "description": "Inspired by Khmer tropical modernism with deep cantilevered eaves, lush courtyard gardens, and indoor-outdoor living pavilions.",
    "specs": [
      "Tropical Deep Overhangs",
      "Saltwater Pool",
      "Hardwood Louvers",
      "Rainwater Harvesting"
    ],
    "interiorGallery": [
      {
        "room": "Open Tropical Living (កន្លែងទទួលភ្ញៀវបែបរីសត)",
        "url": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Teak & Marble Kitchen (ផ្ទះបាយឈើប្រណីត)",
        "url": "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "room": "Garden View Bedroom (បន្ទប់គេងមើលឃើញសួន)",
        "url": "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "exteriorViews": [
      {
        "angle": "Resort Courtyard Front (ផ្នែកខាងមុខ)",
        "url": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
      },
      {
        "angle": "Tropical Garden Side (សួនច្បារចំហៀង)",
        "url": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    "roomSpecs": [
      {
        "id": "living",
        "name": "Open Tropical Living",
        "khName": "កន្លែងទទួលភ្ញៀវបែបរីសត",
        "dimensions": "7.8m × 5.5m",
        "area": "42.9 m²",
        "floor": "Ground Floor (E0)",
        "details": "បើកចំហរទទួលខ្យល់អាកាសបរិសុទ្ធ និងទេសភាពសួនត្រូពិច។"
      },
      {
        "id": "kitchen",
        "name": "Teak & Marble Kitchen",
        "khName": "ផ្ទះបាយឈើប្រណីត",
        "dimensions": "5.5m × 4.2m",
        "area": "23.1 m²",
        "floor": "Ground Floor (E0)",
        "details": "រួមបញ្ចូលឈើប្រណីតខ្មែរ និងថ្មម៉ាបទំនើប។"
      },
      {
        "id": "master",
        "name": "Garden View Bedroom",
        "khName": "បន្ទប់គេងមើលឃើញសួន",
        "dimensions": "6.0m × 5.0m",
        "area": "30.0 m²",
        "floor": "Second Floor (E1)",
        "details": "បន្ទប់គេងស្ងប់ស្ងាត់ ហ៊ុមព័ទ្ធដោយដើមឈើបៃតង។"
      }
    ]
  }
];
