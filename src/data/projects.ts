export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'residential' | 'institutional' | 'commercial' | 'renovation';
  categoryLabel: string;
  location: string;
  year: string;
  architect: string;
  area: string;
  image: string;
  description: string;
  highlights: string[];
  materials: string[];
  structuralFeats: string[];
  scope: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'atlantic-cantilever-villa',
    title: 'Atlantic Cantilever Villa',
    subtitle: 'Private Oceanfront Residence',
    category: 'residential',
    categoryLabel: 'Private Residential',
    location: 'Victoria Island / Coastal Lagos',
    year: '2025',
    architect: 'Atelier Lagos Architecture',
    area: '14,200 sq. ft (1,320 m²)',
    image: '/src/assets/images/project_atlantic_villa_1796689493498.jpg',
    description: 'Perched along the Atlantic shoreline, this ultra-modern residence features a dramatic 18-meter post-tensioned cantilever terrace over the water. Built to withstand tropical coastal salinity with ultra-dense marine-grade pozzolanic concrete and minimalist low-iron acoustic glazing.',
    highlights: [
      '18-meter post-tensioned cantilever slab engineering',
      'Floor-to-ceiling motorized hurricane-grade glass curtain walls',
      'Integrated sea-air protective coatings and geothermal cooling ducting',
      'Travertine infinity pool visually merging with the Atlantic ocean'
    ],
    materials: ['Marine Board-Formed Concrete', 'Turkish Travertine', 'Blackened Anodized Aluminum', 'Weathered Bronze'],
    structuralFeats: [
      'Subsurface driven steel-cased piles down to 28m bedrock',
      'Continuous vibration-damped concrete pour across 72 hours',
      'Zero-tolerance glass pocket thresholds flush with living floors'
    ],
    scope: 'Full General Contracting & Structural Engineering'
  },
  {
    id: 'magodo-monolith-house',
    title: 'The Magodo Monolith',
    subtitle: 'Bespoke Urban Sanctuary',
    category: 'residential',
    categoryLabel: 'Private Residential',
    location: 'Magodo Phase II, Lagos',
    year: '2024',
    architect: 'Studio Terranova Architects',
    area: '11,800 sq. ft (1,096 m²)',
    image: '/src/assets/images/hero_architectural_monolith_1796689493128.jpg',
    description: 'An architectural dialogue between cast-in-place board-formed concrete and warm rift-sawn Iroko hardwood. Designed around an internal reflecting pool, the residence blurs the boundary between lush Nigerian landscape and monumental interior living spaces.',
    highlights: [
      'Single-pour board-formed structural walls with custom cedar grain imprint',
      'Cantilevered upper pavilion providing passive shading to ground-level lounges',
      'Rainwater harvesting system integrated invisibly within concrete roof parapets',
      'Custom fabricated architectural steel fire-pit and sunken lounge'
    ],
    materials: ['Board-Formed White Concrete', 'Nigerian Iroko Timber', 'Thermally-Broken Glazing', 'Basalt Stone Pavers'],
    structuralFeats: [
      'Cast-in-place concrete box beam span exceeding 14 meters',
      'Concealed mechanical and HVAC distribution cast inside floor slabs',
      'Acoustic wall decoupling achieving STC 62 sound insulation'
    ],
    scope: 'Turnkey Construction & Custom Architectural Joinery'
  },
  {
    id: 'lekki-academic-pavilion',
    title: 'New Horizons Academic Pavilion',
    subtitle: 'Civic Educational Campus',
    category: 'institutional',
    categoryLabel: 'Civic & Institutional',
    location: 'Lekki Peninsula Corridor, Lagos',
    year: '2024',
    architect: 'Kolawole & Associates',
    area: '38,500 sq. ft (3,576 m²)',
    image: '/src/assets/images/project_institutional_school_1796689494937.jpg',
    description: 'A masterwork of civic engineering combining textured local clay brick masonry with an expressively exposed structural steel exoskeleton. The open-air atrium encourages natural cross-ventilation, significantly reducing cooling energy loads in Lagos tropical climate.',
    highlights: [
      'Curved terracotta solar brise-soleil engineered for solar altitude angle',
      'Light-filled central atrium with three-story open steel circulation stair',
      'Acoustically tuned lecture auditoriums and flexible research laboratory pods',
      'Native flora landscape courtyard facilitating sustainable stormwater drainage'
    ],
    materials: ['Locally Kilned Textured Brick', 'Exposed Structural Steel', 'Engineered Glulam Beams', 'Polished Terrazzo Flooring'],
    structuralFeats: [
      'Long-span spatial steel roof truss accommodating 400-seat amphitheater',
      'High-bearing raft foundation engineered for alluvial soil conditions',
      'Seismic and dynamic crowd load certification'
    ],
    scope: 'Civil Works, Structural Steel Fabrication & Construction'
  },
  {
    id: 'axon-commercial-headquarters',
    title: 'Axon Global Headquarters',
    subtitle: 'Corporate Office Building',
    category: 'commercial',
    categoryLabel: 'Commercial Headquarters',
    location: 'Victoria Island Central, Lagos',
    year: '2023',
    architect: 'Foster & partners affiliate / DPA West Africa',
    area: '62,000 sq. ft (5,760 m²)',
    image: '/src/assets/images/project_commercial_pavilion_1796689495077.jpg',
    description: 'A monolithic commercial monument characterized by vertical concrete solar fins and a sculpted public arrival plaza. Designed for multinational enterprise operations with mission-critical redundant power, fiber infrastructure, and LEED-certified sustainable building metrics.',
    highlights: [
      'Rhythmic vertical concrete brise-soleil providing 40% thermal solar deflection',
      'Double-height brutalist entrance lobby with monolithic board-formed reception desk',
      'Triple-redundant power generation bunker with acoustic attenuation',
      'Rooftop executive terrace with panoramic vistas of Lagos skyline'
    ],
    materials: ['Architectural Fair-Faced Concrete', 'High-Performance Solar Glass', 'Stainless Steel Finishes', 'Granite Aggregate Plaza'],
    structuralFeats: [
      'Continuous 3-level subterranean basement parking below water table level',
      'Secant pile retention wall with high-pressure polyurethane water sealing',
      'Post-tensioned floor plates allowing flexible column-free office layouts'
    ],
    scope: 'Complete Heavy Civil, Substructure, Superstructure & MEP'
  },
  {
    id: 'old-ikoyi-colonial-restoration',
    title: 'Old Ikoyi Heritage Modernist',
    subtitle: 'Historical Residence Adaptive Reuse',
    category: 'renovation',
    categoryLabel: 'Master Renovation',
    location: 'Old Ikoyi, Lagos',
    year: '2023',
    architect: 'Heritage Studio Africa',
    area: '9,500 sq. ft (882 m²)',
    image: '/src/assets/images/craft_material_detailing_1796689495338.jpg',
    description: 'Surgical restoration and contemporary expansion of a 1950s modernist estate. Our craft teams meticulously stabilized original masonry structures while seamlessly weaving in contemporary steel moment frames, frameless structural glass, and bespoke African mahogany millwork.',
    highlights: [
      'Careful micro-piling underpinning to preserve historic foundations',
      'Seamless structural transition between 70-year-old load-bearing brick and sleek steel',
      'Custom millwork replicated from original architectural archival drawings',
      'State-of-the-art smart climate management system discreetly hidden behind timber battens'
    ],
    materials: ['Restored Historic Brick', 'Hand-Waxed Nigerian Mahogany', 'Blackened Steel Moment Frames', 'Cast Bronze Hardware'],
    structuralFeats: [
      'Temporary hydraulic jacking and shoring of primary roof structure during load transfer',
      'Concealed carbon-fiber seismic strengthening across masonry arches',
      'Custom bronze pivot doors with sub-millimeter closing tolerance'
    ],
    scope: 'Structural Restoration, Underpinning & Bespoke Interior Fit-Out'
  }
];

export interface Capability {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  metrics: string;
}

export const CAPABILITIES: Capability[] = [
  {
    number: '01',
    title: 'Architectural Building Construction',
    description: 'We translate complex architectural visions into physical permanence. From cantilevered residential estates to multi-level commercial monuments, our project teams execute every dimension with millimetric rigor.',
    deliverables: ['Custom residential estates', 'Complex structural cantilevers', 'High-span concrete & steel frames', 'Turnkey project management'],
    metrics: '±2mm structural tolerance'
  },
  {
    number: '02',
    title: 'Heavy Civil & Foundation Engineering',
    description: 'In challenging coastal and alluvial topographies like Lagos and West Africa, longevity starts deep below ground. We execute deep foundation piling, retaining walls, soil stabilization, and marine bulkheads.',
    deliverables: ['Driven & bored pile foundations', 'Subterranean retaining & secant walls', 'Dewatering & geotechnical stabilization', 'Civil drainage & road infrastructure'],
    metrics: '100% geotechnical load testing'
  },
  {
    number: '03',
    title: 'Institutional & Healthcare Facilities',
    description: 'Building schools, university research complexes, and clinical healthcare environments that serve generations. Engineered for heavy continuous occupancy, sterile mechanical standards, and sustainable life cycles.',
    deliverables: ['Educational campus buildings', 'Modern medical & clinical centers', 'Specialized laboratory MEP systems', 'Public assembly pavilions'],
    metrics: 'Built for 100+ year design life'
  },
  {
    number: '04',
    title: 'Craft Millwork & Bespoke Detailing',
    description: 'Inspired by the world’s finest architectural craft studios, we operate dedicated fabrication teams for custom board-formed concrete finishes, architectural metalwork, and precision joinery in indigenous and imported hardwoods.',
    deliverables: ['Board-formed concrete finishes', 'Blackened steel & bronze fabrication', 'Custom cabinetry & architectural timber', 'Frameless structural glass installation'],
    metrics: 'Master artisan craftsmanship'
  }
];

export interface MaterialDetail {
  title: string;
  category: string;
  description: string;
  spec: string;
  origin: string;
}

export const MATERIAL_SHOWCASE: MaterialDetail[] = [
  {
    title: 'Architectural Board-Formed Concrete',
    category: 'Structural Core',
    description: 'Poured in place using select vertical timber formwork, producing a tactile wood-grain surface texture that patinas gracefully under the West African sun without requiring synthetic cladding.',
    spec: 'Grade C40/50 Pozzolanic Low-Permeability Mix',
    origin: 'Lagos Batching & Quality Testing Facility'
  },
  {
    title: 'Hand-Finished Blackened Steel & Bronze',
    category: 'Architectural Metal',
    description: 'Cold-formed structural steel sections and hot-rolled plate finished with proprietary hand-rubbed patinas and marine-grade clear sealant for lasting tactile luxury.',
    spec: 'High-Tensile S355 Structural Steel + B20 Bronze',
    origin: 'Precision Metal Workshop'
  },
  {
    title: 'Kiln-Dried African Hardwoods',
    category: 'Millwork & Screening',
    description: 'Sustainably harvested Iroko, Obeche, and Nigerian Teak, precision milled with hidden fasteners for brise-soleil screens, pivot doors, and ceiling baffles.',
    spec: 'Moisture content stabilized at 8-10%',
    origin: 'Certified Sustainable Timber Sources'
  },
  {
    title: 'High-Performance Insulated Glazing',
    category: 'Building Envelope',
    description: 'Low-E acoustic laminated double and triple glazing with argon fill, engineered to stop 82% of solar heat gain while providing crystal clarity and sound insulation.',
    spec: 'SHGC 0.22 / U-Value 1.1 W/m²K / Hurricane 150mph',
    origin: 'Specialized Architectural Glass Fabricators'
  }
];

export interface TeamMember {
  name: string;
  role: string;
  tenure: string;
  discipline: string;
  bio: string;
}

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: 'Engr. Olumide Samanate, COREN',
    role: 'Managing Principal & Chief Structural Director',
    tenure: '22 Years Experience',
    discipline: 'Deep Foundations & Post-Tensioned Structures',
    bio: 'Leads complex civil engineering strategy across coastal Lagos, specializing in marine pile systems, high-load cantilevers, and zero-settlement substructure design.'
  },
  {
    name: 'Arc. Folashade Adeyemi, NIA',
    role: 'Director of Architectural Execution',
    tenure: '16 Years Experience',
    discipline: 'Architect Collaboration & Constructability',
    bio: 'Serves as the technical bridge between visionary architectural practices and field execution, translating intricate detail drawings into buildable site tolerances.'
  },
  {
    name: 'Engr. Chukwuma Okafor, MNSE',
    role: 'Head of Site Operations & Civil Works',
    tenure: '18 Years Experience',
    discipline: 'Institutional & Commercial Mobilization',
    bio: 'Directs multi-crew site logistics, batching plant quality control, and structural steel erection for schools, hospitals, and corporate headquarters.'
  },
  {
    name: 'Tunde Balogun',
    role: 'Master Artisan, Concrete & Joinery Workshop',
    tenure: '19 Years Experience',
    discipline: 'Board-Formed Concrete & Iroko Millwork',
    bio: 'Oversees Samanate’s bespoke formwork fabrication, patinated metalwork, and kiln-dried hardwood joinery studio in Magodo.'
  }
];

export interface CareerRole {
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
}

export const CAREER_OPENINGS: CareerRole[] = [
  {
    title: 'Senior Structural Site Engineer',
    department: 'Civil & Structural Field Operations',
    location: 'Lagos Mainland / Victoria Island',
    type: 'Full-Time',
    summary: 'Manage reinforcement verification, deep piling QA/QC, and post-tensioning coordination on high-spec residential and commercial builds.'
  },
  {
    title: 'Architectural Finishes Superintendent',
    department: 'Custom Residential Craft',
    location: 'Magodo / Ikoyi, Lagos',
    type: 'Full-Time',
    summary: 'Lead on-site installation tolerances for custom stone, frameless glazing, blackened steel trim, and architectural millwork.'
  },
  {
    title: 'Quantity Surveyor & Pre-Construction Estimator',
    department: 'Estimating & Procurement',
    location: 'Magodo Headquarters, Lagos',
    type: 'Full-Time',
    summary: 'Prepare detailed bills of quantities, structural tender analysis, and vendor material schedules in collaboration with partner architects.'
  }
];

