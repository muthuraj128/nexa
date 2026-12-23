export interface ServiceHighlight {
  label: string;
  value: string;
}

export interface ServiceScopeItem {
  title: string;
  desc: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  desc: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  displayWord: string;
  category:
    | 'Construction & Property'
    | 'Industrial & Energy'
    | 'Workforce & QA/QC'
    | 'Retail, Agro & Digital';
  categoryTag: string;
  tagline: string;
  description: string;
  longDescription: string;
  overview: string[];
  idealFor: string;
  features: string[];
  highlights: ServiceHighlight[];
  scopeItems: ServiceScopeItem[];
  process: ServiceProcessStep[];
  standards: ServiceHighlight[];
  faqs: ServiceFaq[];
  relatedIds: string[];
  accentBg: string;
  image: string;
  externalUrl?: string;
}

export interface SectorItem {
  id: string;
  title: string;
  subtitle: string;
  serviceRef: string;
  image: string;
  iconKey: 'flame' | 'building' | 'landmark' | 'home' | 'sprout' | 'shield';
  tint: string;
}

export interface RegionItem {
  name: string;
  zone: string;
  focus: string;
}

export interface CareerItem {
  title: string;
  discipline: string;
  location: string;
  type: string;
}

export const BRAND = {
  name: 'NEXA Global Group Inc.',
  shortName: 'NEXA',
  tagline: 'Georgetown, Guyana • Building the future, together.',
  eyebrow: 'GEORGETOWN, GUYANA • DIVERSIFIED GROUP',
  logo: '/nexa-logo.png',
  energyUrl: 'https://energy.nexainc.ca/',
  whatsappNumber: '5927691675',
  whatsappDisplay: '+592 769 1675',
  whatsappUrl:
    'https://wa.me/5927691675?text=Hello%20NEXA%20Global%20Group%2C%20I%27d%20like%20to%20enquire%20about%20your%20services.',
  emails: ['info@nexainc.ca', 'admin@nexainc.ca'],
  offices: {
    guyana: {
      label: 'Head Office',
      city: 'Georgetown, Guyana',
      address: 'Lot 16 Plantain Walk, West Bank Demerara, Georgetown, Guyana',
      phone: '+592 769 1675',
      tel: 'tel:+5927691675',
    },
    canada: {
      label: 'Branch Office',
      city: 'Delta BC, Canada',
      address: '8495 Brooke Road, Delta BC, Canada',
      phone: '+1-604-312-0233',
      tel: 'tel:+16043120233',
    },
  },
  socials: {
    facebook: 'https://www.facebook.com/profile.php?id=61592415784001',
    instagram: 'https://www.instagram.com/nexaworldgroup/',
    youtube: 'https://youtube.com/@nexaglobalinc',
    linkedin: 'https://www.nexainc.ca',
  },
};

export const MEDIA = {
  heroPrimary: 'https://www.nexainc.ca/assets/img/photos/about-2.jpg',
  heroIndustrial: 'https://www.nexainc.ca/assets/img/photos/hero-ind-1.jpg',
  heroResidential: 'https://www.nexainc.ca/assets/img/photos/hero-res-1.jpg',
  aboutMeeting: 'https://www.nexainc.ca/assets/img/photos/about-1.jpg',
  aboutTower: 'https://www.nexainc.ca/assets/img/photos/about-2.jpg',
  whyPhoto: 'https://www.nexainc.ca/assets/img/photos/why.jpg',
  ctaBanner: 'https://www.nexainc.ca/assets/img/photos/cta.jpg',
};

export const HERO_PROOF_POINTS = [
  '12 Service Divisions',
  '11 Sectors Covered',
  '100% Guyana Incorporated',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'house-design',
    number: '01',
    slug: 'house-design-services',
    title: '2D & 3D House Design Services',
    shortTitle: '2D & 3D House Design',
    displayWord: 'ARCHITECTURE',
    category: 'Construction & Property',
    categoryTag: 'DESIGN & CAD',
    tagline: 'Architectural precision before the first foundation is poured.',
    description:
      'Professional 2D & 3D house design — floor plans, elevations, permit drawings and photorealistic 3D visualisation, tailored to your vision and budget.',
    longDescription:
      'From initial site concepts to municipal permit sets and photorealistic exterior/interior renders, our architectural design team transforms residential and commercial visions into build-ready documentation for Guyana’s climate and building standards.',
    overview: [
      'Great buildings start with disciplined drawings. Our architectural studio combines tropical-climate spatial planning, efficient structural layouts, and photorealistic 3D rendering so clients can walk through every room and approve every finish long before mobilization.',
      'Ideal for homeowners in Guyana as well as diaspora clients commissioning builds from Canada, the US, or the UK — we deliver coordinated permit-ready packages and accurate Bills of Quantities (BOQ) to keep budgets transparent from concept through construction.',
    ],
    idealFor: 'Homeowners & diaspora',
    features: [
      '2D Floor Plans',
      'Permit Drawings',
      '3D Visualization',
      'BOQ Estimation',
    ],
    highlights: [
      { label: 'Deliverables', value: '2D + 3D + BOQ' },
      { label: 'Concept Draft', value: '7–14 Days' },
      { label: 'Permit Ready', value: 'CHPA & Council' },
    ],
    scopeItems: [
      { title: '2D Architectural Floor Plans', desc: 'Dimensioned room layouts, circulation flows, drainage offsets, and setback compliance tailored to your exact lot size.' },
      { title: 'Elevations & Cross Sections', desc: 'Front, rear, and side structural elevations specifying roof pitches, ridge heights, window schedules, and slab levels.' },
      { title: 'Photorealistic 3D Visualisation', desc: 'Daylight and dusk exterior renders plus interior spatial views so finishes, lighting, and facades can be approved with confidence.' },
      { title: 'Permit & Submission Sets', desc: 'Coordinated drawing packs formatted for municipal, local council, and Central Housing & Planning Authority (CHPA) review.' },
      { title: 'Structural & MEP Coordination', desc: 'Integrated plumbing, electrical, and reinforcement layout coordination to eliminate costly on-site rework.' },
      { title: 'BOQ & Cost Estimation', desc: 'Itemised material take-offs and realistic market costings across Georgetown, East Bank, and West Bank Demerara.' },
    ],
    process: [
      { step: '01', title: 'Site Brief & Survey', desc: 'Review lot dimensions, soil context, lifestyle goals, orientation, and target construction budget.' },
      { step: '02', title: '2D Concept Layouts', desc: 'Iterate floor plan options collaboratively until circulation, privacy, and room proportions fit seamlessly.' },
      { step: '03', title: '3D Renders & Finishes', desc: 'Approve exterior massing, roof geometry, facades, and key interior finishes via lifelike 3D visuals.' },
      { step: '04', title: 'Permit & Build Pack', desc: 'Deliver stamped PDF/CAD construction drawings and itemised BOQ ready for contractor pricing.' },
    ],
    standards: [
      { label: 'Drawing Formats', value: 'AutoCAD (DWG), PDF & High-Res PNG' },
      { label: 'Climate Adaptation', value: 'Tropical Ventilation & Flood-Level Elevation' },
      { label: 'Permit Support', value: 'CHPA & Municipal Council Standards' },
      { label: 'Remote Collaboration', value: 'Live Reviews for Diaspora Clients' },
    ],
    faqs: [
      { q: 'Can you design a home for me while I live overseas?', a: 'Yes. Many of our clients live in Canada, the US, or the UK. We handle consultations, plan revisions, 3D walkthroughs, and permit coordination remotely with clear milestone updates.' },
      { q: 'Do I receive a cost estimate alongside the drawings?', a: 'Yes — we offer itemised Bills of Quantities (BOQ) keyed to current Guyana material and labour rates so you can budget accurately before starting construction.' },
      { q: 'Can NEXA also construct the house after designing it?', a: 'Absolutely. Our Residential Projects division builds seamlessly from our architectural packages for single-point accountability.' },
    ],
    relatedIds: ['residential', 'commercial', 'real-estate'],
    accentBg: '#0F3A33',
    image: 'https://www.nexainc.ca/assets/img/photos/house-design-services.jpg',
  },
  {
    id: 'residential',
    number: '02',
    slug: 'residential-projects',
    title: 'Residential Projects',
    shortTitle: 'Residential Projects',
    displayWord: 'RESIDENTIAL',
    category: 'Construction & Property',
    categoryTag: 'CONSTRUCTION',
    tagline: 'Signature residences and housing communities built to endure.',
    description:
      'Custom homes, housing schemes and residential developments built to international standards for Guyana’s fast-growing communities.',
    longDescription:
      'Turnkey single-family residences, gated townhouse clusters, and large-scale housing developments delivered with transparent costing, disciplined site supervision, and enduring finishes across Georgetown, Diamond, Providence, Eccles, and West Bank Demerara.',
    overview: [
      'NEXA delivers turnkey residential construction grounded in sound structural engineering, weather-resilient materials, and transparent milestone billing. Whether building a bespoke executive villa or a multi-unit housing scheme, every phase is supervised by experienced engineers and quality inspectors.',
      'We eliminate the common frustrations of residential builds — hidden variations, schedule drift, and inconsistent finishing — through structured weekly photo reporting, verified supplier sourcing, and documented stage sign-offs.',
    ],
    idealFor: 'Homeowners & estates',
    features: [
      'Custom Homes',
      'Housing Schemes',
      'Turnkey Builds',
      'Site Supervision',
    ],
    highlights: [
      { label: 'Delivery Model', value: 'Turnkey or Stage' },
      { label: 'Coverage', value: 'Regions 2–10' },
      { label: 'Reporting', value: 'Weekly Photo Logs' },
    ],
    scopeItems: [
      { title: 'Custom Executive Homes', desc: 'Ground-up single- and multi-storey residences built with architectural detailing, high-grade finishes, and smart home readiness.' },
      { title: 'Housing Schemes & Estates', desc: 'Repeatable multi-unit developments including internal access roads, drainage, utility reticulation, and perimeter security.' },
      { title: 'Renovations & Extensions', desc: 'Structural expansions, upper-floor additions, kitchen/bath upgrades, and exterior facade modernisation.' },
      { title: 'Foundations & Civil Prep', desc: 'Lot clearing, sand filling, piling/raft foundations, reinforced concrete beams, and elevated slab engineering.' },
      { title: 'MEP & Interior Finishing', desc: 'Certified electrical, plumbing, AC rough-in, porcelain tiling, cabinetry, gypsum ceilings, and protective coatings.' },
      { title: 'Turnkey Handover & Snagging', desc: 'Structured pre-handover QA checklist, pressure/electrical testing, and post-completion warranty support.' },
    ],
    process: [
      { step: '01', title: 'Scope & Fixed BOQ', desc: 'Review drawings, finalize material specs, and agree on a transparent staged payment schedule.' },
      { step: '02', title: 'Mobilisation & Substructure', desc: 'Site fencing, survey staking, soil/fill compaction, foundation casting, and underground utilities.' },
      { step: '03', title: 'Superstructure & Envelope', desc: 'Blockwork, reinforced columns, slab casting, roof truss fabrication, doors, and hurricane-rated glazing.' },
      { step: '04', title: 'Finishing & Handover', desc: 'Interiors, MEP commissioning, deep clean, final QA inspection, and keys handed over on schedule.' },
    ],
    standards: [
      { label: 'Contract Structure', value: 'Transparent Milestone-Based BOQ' },
      { label: 'Quality Control', value: 'Concrete Slump, Rebar & MEP Stage Checks' },
      { label: 'Safety Protocol', value: 'Full PPE & Site HSE Supervision' },
      { label: 'Client Visibility', value: 'Weekly Progress Photos & Video Updates' },
    ],
    faqs: [
      { q: 'Which areas of Guyana do you build in?', a: 'We regularly deliver residential projects across Georgetown, Diamond, Providence, Eccles, East Bank, West Bank Demerara, Linden, Berbice, and Essequibo.' },
      { q: 'Do you handle material procurement?', a: 'Yes. We manage bulk sourcing, logistics, and quality verification for structural steel, concrete, roofing, finishes, and fixtures.' },
      { q: 'How are payments structured?', a: 'Payments are tied strictly to completed, inspectable construction milestones — never vague open-ended schedules.' },
    ],
    relatedIds: ['house-design', 'real-estate', 'commercial'],
    accentBg: '#5A3E20',
    image: 'https://www.nexainc.ca/assets/img/photos/residential-projects.jpg',
  },
  {
    id: 'commercial',
    number: '03',
    slug: 'commercial-projects',
    title: 'Commercial Projects',
    shortTitle: 'Commercial Projects',
    displayWord: 'COMMERCIAL',
    category: 'Construction & Property',
    categoryTag: 'DEVELOPMENTS',
    tagline: 'High-performing spaces built for business growth and prestige.',
    description:
      'Offices, hotels, retail spaces and mixed-use developments engineered for business performance and long-term value.',
    longDescription:
      'Modern commercial complexes, corporate headquarters, hospitality properties, and warehouse hubs built to meet global safety, structural, and energy-efficiency benchmarks while maximizing long-term asset returns.',
    overview: [
      'As Guyana emerges as a regional commercial hub, enterprises require offices, hospitality venues, warehouses, and retail plazas that project stature while meeting international fire, structural, and accessibility expectations.',
      'Our Commercial Projects division combines value-engineered structural delivery with disciplined schedule control — helping owners open doors faster and protect return on invested capital.',
    ],
    idealFor: 'Corporates & investors',
    features: [
      'Office Complexes',
      'Hotels & Retail',
      'Mixed-Use Hubs',
      'Fit-Out Works',
    ],
    highlights: [
      { label: 'Asset Types', value: 'Offices, Hotels, Retail' },
      { label: 'Execution', value: 'Design-Build Ready' },
      { label: 'Safety Focus', value: 'Zero-Harm Standard' },
    ],
    scopeItems: [
      { title: 'Corporate Office Buildings', desc: 'Steel- and concrete-frame offices engineered for glass curtain walls, raised floors, backup power, and modern HVAC.' },
      { title: 'Hotels & Hospitality', desc: 'Guest-room blocks, lobbies, kitchens, conference spaces, and landscaped arrival courts built to brand specifications.' },
      { title: 'Retail Plazas & Showrooms', desc: 'High-visibility storefronts, flexible tenant shells, dedicated parking decks, and customer-ready lighting.' },
      { title: 'Warehousing & Logistics Hubs', desc: 'Wide-span steel portals, heavy-duty slab loads, loading docks, and secure perimeter yards.' },
      { title: 'Interior Corporate Fit-Outs', desc: 'Rapid tenant improvements including acoustic partitioning, glazing, boardrooms, data cabling, and millwork.' },
      { title: 'Parking & External Works', desc: 'Paved circulation, stormwater drainage, perimeter fencing, signage bases, and solar exterior lighting.' },
    ],
    process: [
      { step: '01', title: 'Feasibility & Value Eng.', desc: 'Align structural system, finishes, and MEP load profiles with revenue targets and occupancy timeline.' },
      { step: '02', title: 'Procurement & Scheduling', desc: 'Lock in long-lead steel, elevators, glazing, and mechanical plant with a critical-path schedule.' },
      { step: '03', title: 'Construction & QA/QC', desc: 'Execute structural, facade, and MEP works with independent testing and strict site HSE compliance.' },
      { step: '04', title: 'Commissioning & Launch', desc: 'Integrated systems testing, fire/life-safety verification, as-built documentation, and smooth occupancy.' },
    ],
    standards: [
      { label: 'Structural Systems', value: 'Reinforced Concrete & Structural Steel' },
      { label: 'Life Safety', value: 'Fire Detection, Egress & Backup Power Ready' },
      { label: 'Project Controls', value: 'Critical-Path Schedule & Cost Tracking' },
      { label: 'Sustainability', value: 'LED, High-Efficiency HVAC & Solar-Ready' },
    ],
    faqs: [
      { q: 'Can NEXA handle fast-track commercial interior fit-outs?', a: 'Yes. We run coordinated phased schedules for corporate offices, clinics, banks, and retail spaces to minimize downtime.' },
      { q: 'Do you partner with international architects and consultants?', a: 'Frequently. We integrate seamlessly with overseas lead architects, structural engineers, and hospitality brand managers.' },
    ],
    relatedIds: ['industrial', 'real-estate', 'bidding'],
    accentBg: '#1C2A38',
    image: 'https://www.nexainc.ca/assets/img/photos/commercial-projects.jpg',
  },
  {
    id: 'industrial',
    number: '04',
    slug: 'industrial-projects',
    title: 'Industrial Projects',
    shortTitle: 'Industrial Projects',
    displayWord: 'INDUSTRIAL',
    category: 'Industrial & Energy',
    categoryTag: 'OIL & GAS',
    tagline: 'Mission-critical industrial capability for Guyana’s energy corridor.',
    description:
      'Skilled, certified manpower — welders, pipefitters, QA/QC inspectors and HSE personnel — for Guyana’s oil & gas operators, EPC and FPSO contractors.',
    longDescription:
      'Heavy industrial fabrication, shore-base support, facility construction, and specialized certified crews supporting offshore and onshore energy programmes across Guyana’s booming oil and gas corridor.',
    overview: [
      'NEXA’s Industrial & Energy division supports leading oil & gas operators, Tier-1 EPCs, shore bases, and FPSO contractors with rigorously vetted, safety-certified crews and industrial project execution.',
      'As a Guyana-incorporated Local Content partner, we help energy clients meet statutory local participation targets without compromising international welding, piping, rigging, or HSE benchmarks.',
    ],
    idealFor: 'EPCs & FPSO operators',
    features: [
      'Certified Welders',
      'Pipefitting Crews',
      'HSE Personnel',
      'FPSO Support',
    ],
    highlights: [
      { label: 'Sector', value: 'Oil, Gas & EPC' },
      { label: 'Compliance', value: 'Local Content Act' },
      { label: 'Certifications', value: '6G / AWS / HSE' },
    ],
    scopeItems: [
      { title: '6G Certified Welders & Fabricators', desc: 'Trade-tested carbon steel, stainless, and alloy welders supporting piping spools, structural modules, and repairs.' },
      { title: 'Pipefitting & Mechanical Crews', desc: 'Experienced fitters, millwrights, and flange management specialists executing onshore and offshore tie-ins.' },
      { title: 'Shore-Base & Yard Support', desc: 'Multi-craft crews for cargo staging, preservation, coating touch-ups, scaffolding, and heavy yard operations.' },
      { title: 'HSE Officers & Lifting Ops', desc: 'Certified safety advisors, banksmen, riggers, and permit-to-work coordinators maintaining zero-harm culture.' },
      { title: 'Industrial Facility Builds', desc: 'Heavy-duty concrete pads, steel storage bays, tank bunds, pipe racks, and drainage infrastructure.' },
      { title: 'Turnaround & Maintenance', desc: 'Rapid-mobilization shutdown crews ready for scheduled maintenance windows and urgent plant rectification.' },
    ],
    process: [
      { step: '01', title: 'Technical Requirement Audit', desc: 'Define trade matrix, certifications, medicals, rotation patterns, and mobilization deadlines.' },
      { step: '02', title: 'Vetting & Trade Testing', desc: 'Verify weld qualifications, safety tickets, background checks, and practical trade competency.' },
      { step: '03', title: 'Onboarding & HSE Induction', desc: 'Complete PPE issue, site orientation, JSA training, and payroll/compliance setup.' },
      { step: '04', title: 'Execution & Field Reporting', desc: 'Track daily attendance, productivity, safety KPIs, and QA/QC readiness with single-point supervision.' },
    ],
    standards: [
      { label: 'Welding & Piping', value: 'ASME IX, AWS D1.1, API 1104 Aligned' },
      { label: 'Safety Management', value: 'Zero-Harm HSE, PTW & JSA Protocols' },
      { label: 'Local Content', value: 'Guyana Local Content Act 2021 Eligible' },
      { label: 'Dedicated Portal', value: 'energy.nexainc.ca' },
    ],
    faqs: [
      { q: 'Do you support ExxonMobil, SBM Offshore, and Hess ecosystem contractors?', a: 'Yes — our crews and inspection capabilities are structured specifically to serve Guyana’s offshore and onshore oil & gas supply chain.' },
      { q: 'How quickly can certified crews be mobilized?', a: 'Depending on headcount and specialty tickets, mobilization typically ranges from 48 hours for vetted local pools to 2–3 weeks for large multi-craft teams.' },
    ],
    relatedIds: ['qa-qc', 'manpower', 'bidding'],
    accentBg: '#0C2925',
    image: 'https://www.nexainc.ca/assets/img/photos/industrial-projects.jpg',
    externalUrl: 'https://energy.nexainc.ca/',
  },
  {
    id: 'government',
    number: '05',
    slug: 'government-projects',
    title: 'Government Projects',
    shortTitle: 'Government Projects',
    displayWord: 'CIVIC WORKS',
    category: 'Construction & Property',
    categoryTag: 'PUBLIC SECTOR',
    tagline: 'Transparent public infrastructure built for generations.',
    description:
      'Roads, public buildings, schools and civic infrastructure delivered with the transparency and compliance government work demands.',
    longDescription:
      'As an NPTAB-registered Guyanese contractor, we execute public-sector civil infrastructure, drainage works, roads, schools, and municipal buildings with full regulatory compliance and auditable reporting.',
    overview: [
      'Public infrastructure demands integrity, strict adherence to tender specifications, and durable construction that stands up to tropical rainfall and heavy community use.',
      'As an NPTAB-registered Guyanese contractor, NEXA brings disciplined documentation, accountable financial reporting, and resilient civil execution across ministries, regional democratic councils, and state agencies.',
    ],
    idealFor: 'Ministries & agencies',
    features: [
      'NPTAB Registered',
      'Roads & Drainage',
      'Schools & Clinics',
      'Full Compliance',
    ],
    highlights: [
      { label: 'Procurement', value: 'NPTAB Registered' },
      { label: 'Footprint', value: 'All 10 Regions' },
      { label: 'Governance', value: 'Audit-Ready Docs' },
    ],
    scopeItems: [
      { title: 'Roads & Bridge Approaches', desc: 'Asphaltic concrete and rigid concrete roadways, sub-base stabilization, shoulders, culverts, and road markings.' },
      { title: 'Drainage & Flood Mitigation', desc: 'Reinforced concrete drains, sluice upgrades, canal cleaning, embankment protection, and stormwater systems.' },
      { title: 'Schools & Educational Blocks', desc: 'Bright, durable classrooms, laboratories, auditoriums, sanitary blocks, and secure school compounds.' },
      { title: 'Healthcare & Civic Buildings', desc: 'Community clinics, regional offices, police outposts, and public service centres built to accessibility standards.' },
      { title: 'Public Markets & Recreation', desc: 'Covered vendor plazas, community grounds, sporting pavilions, lighting masts, and pedestrian walkways.' },
      { title: 'Tender Documentation & QA', desc: 'Full compliance files, bid securities, material lab testing, and Engineer-certified interim payment certificates.' },
    ],
    process: [
      { step: '01', title: 'Tender Evaluation & Bid', desc: 'Detailed site visit, BOQ pricing, work methodology, equipment schedule, and statutory compliance packet.' },
      { step: '02', title: 'Award & Mobilisation', desc: 'Performance bond placement, HSE plan submission, survey benchmarks, and community liaison.' },
      { step: '03', title: 'Audited Civil Execution', desc: 'Daily site logs, compaction/cube lab testing, and regular ministry engineering inspections.' },
      { step: '04', title: 'Practical Completion', desc: 'Defects inspection, as-built drawings, handover ceremony, and defects-liability warranty support.' },
    ],
    standards: [
      { label: 'Registration', value: 'NPTAB-Registered Guyanese Contractor' },
      { label: 'Compliance', value: 'GRA, NIS & Statutory Good Standing' },
      { label: 'Testing', value: 'Independent Soil, Aggregate & Concrete Labs' },
      { label: 'Documentation', value: 'Full Audit Trail & IPC Reporting' },
    ],
    faqs: [
      { q: 'Can ministries invite NEXA directly to tender or RFQ?', a: 'Yes — please use our Bidding / Proposal Requests division or email info@nexainc.ca with your tender documents and submission deadline.' },
      { q: 'Do you execute projects outside Region 4?', a: 'Yes, we mobilize civil crews and equipment across coastal and hinterland regions including Regions 2, 3, 4, 5, 6, and 10.' },
    ],
    relatedIds: ['bidding', 'commercial', 'qa-qc'],
    accentBg: '#0F3443',
    image: 'https://www.nexainc.ca/assets/img/photos/government-projects.jpg',
  },
  {
    id: 'real-estate',
    number: '06',
    slug: 'real-estate',
    title: 'Real Estate',
    shortTitle: 'Real Estate',
    displayWord: 'REAL ESTATE',
    category: 'Construction & Property',
    categoryTag: 'PROPERTY',
    tagline: 'Strategic property advisory in the Caribbean’s fastest-rising market.',
    description:
      'Buy, sell, lease and invest in property with a partner who knows Guyana’s fast-appreciating market inside out.',
    longDescription:
      'Strategic property acquisition, land banking, corporate leasing, and diaspora investment advisory backed by local market intelligence across Regions 3, 4, 6, and emerging growth corridors.',
    overview: [
      'Guyana’s unprecedented economic expansion has reshaped residential, commercial, and industrial property demand. Navigating pricing, title verification, transport timelines, and prime growth corridors requires trusted on-the-ground expertise.',
      'Whether securing executive expat accommodation, acquiring commercial land near new highway corridors, or selling an existing asset for maximum value, NEXA advises with transparency and deep construction insight.',
    ],
    idealFor: 'Buyers & expat tenants',
    features: [
      'Sales & Leasing',
      'Land Acquisition',
      'Expat Housing',
      'Market Advisory',
    ],
    highlights: [
      { label: 'Focus Zones', value: 'EBD, WBD & GT' },
      { label: 'Services', value: 'Buy, Sell & Lease' },
      { label: 'Advantage', value: 'Builder-Backed Due Diligence' },
    ],
    scopeItems: [
      { title: 'Residential Sales & Purchases', desc: 'Verified homes, townhouses, and gated-community listings matched to family or investment objectives.' },
      { title: 'Corporate & Expat Leasing', desc: 'Move-in ready executive residences and diplomatic housing tailored for energy and corporate assignees.' },
      { title: 'Commercial & Industrial Land', desc: 'Strategic acreage and highway-front lots ideal for warehouses, hotels, retail plazas, and shore-base support.' },
      { title: 'Property Valuation Insight', desc: 'Practical pricing benchmarks combining comparable market deals with real construction replacement cost.' },
      { title: 'Diaspora Buyer Concierge', desc: 'Guided virtual tours, inspection reports, and attorney coordination for overseas Guyanese investors.' },
      { title: 'Asset Readiness & Prep', desc: 'Pre-sale or pre-lease repairs, painting, grounds care, and upgrades executed via NEXA’s own construction teams.' },
    ],
    process: [
      { step: '01', title: 'Requirement Consultation', desc: 'Define budget, preferred region, yield expectations, timeline, and occupancy goals.' },
      { step: '02', title: 'Curated Shortlist & Tours', desc: 'Present vetted options with photos, video walkthroughs, and corridor growth context.' },
      { step: '03', title: 'Due Diligence & Terms', desc: 'Support physical inspections, title checks via legal counsel, and fair negotiation.' },
      { step: '04', title: 'Closing & Handover', desc: 'Coordinate transfer milestones, utility setup, and optional renovation or property management.' },
    ],
    standards: [
      { label: 'Advisory Scope', value: 'Residential, Commercial, Land & Leasing' },
      { label: 'Corridors Covered', value: 'Georgetown, EBD, WBD, Berbice & Linden' },
      { label: 'Investor Support', value: 'Remote Video Inspections & Build Costing' },
      { label: 'Integrity', value: 'Transparent Brokerage & Legal Coordination' },
    ],
    faqs: [
      { q: 'Can you evaluate a house’s structural condition before I buy?', a: 'Yes — uniquely, NEXA’s construction and QA/QC engineers can inspect the property so you avoid hidden structural or drainage surprises.' },
      { q: 'Do you help overseas investors lease out newly built properties?', a: 'Yes. We assist with market positioning, tenant vetting, and preparing properties for corporate or expat leasing.' },
    ],
    relatedIds: ['residential', 'house-design', 'commercial'],
    accentBg: '#4A1F2B',
    image: 'https://www.nexainc.ca/assets/img/photos/real-estate.jpg',
  },
  {
    id: 'retail',
    number: '07',
    slug: 'retail-business',
    title: 'Retail Business',
    shortTitle: 'Retail Business',
    displayWord: 'WHOLESALE',
    category: 'Retail, Agro & Digital',
    categoryTag: 'RETAIL & SUPPLY',
    tagline: 'Essential everyday goods, wholesale distribution & dependable supply.',
    description:
      'A general store under one roof — clothing, spices, toys, cosmetics, beverages and household goods, plus general manpower supply, via retail and wholesale.',
    longDescription:
      'Multi-category retail and wholesale distribution serving households, businesses, and hospitality partners across Guyana with dependable stock replenishment, sourcing, and store-level staffing.',
    overview: [
      'NEXA’s Retail & Wholesale division connects everyday households, corner shops, hospitality venues, and institutional buyers with dependable multi-category inventory under one roof.',
      'From apparel, beverages, and spices to cosmetics, toys, and household essentials, we combine competitive wholesale pricing with reliable fulfilment and store-level manpower support.',
    ],
    idealFor: 'Retail & wholesale',
    features: [
      'Bulk Wholesale',
      'FMCG & Apparel',
      'Household Goods',
      'Reliable Supply',
    ],
    highlights: [
      { label: 'Channels', value: 'Retail & Wholesale' },
      { label: 'Product Lines', value: '6+ Core Categories' },
      { label: 'Fulfilment', value: 'Recurring Bulk Orders' },
    ],
    scopeItems: [
      { title: 'Clothing & Everyday Apparel', desc: 'Quality seasonal clothing, basics, and accessories stocked for both walk-in retail and wholesale resale.' },
      { title: 'Spices & Pantry Staples', desc: 'Fresh aromatic spices, dry goods, and packaged culinary essentials supplied in retail and bulk packs.' },
      { title: 'Beverages & Refreshments', desc: 'Case-lot and unit supply of popular soft drinks, juices, waters, and hospitality beverages.' },
      { title: 'Cosmetics & Personal Care', desc: 'Trusted skincare, haircare, grooming, and everyday hygiene lines curated for rapid turnover.' },
      { title: 'Toys & Household Essentials', desc: 'Family-friendly gifts, toys, kitchenware, cleaning supplies, and durable domestic goods.' },
      { title: 'Store Staffing & Logistics', desc: 'Trained sales associates, inventory clerks, and general manpower supporting partner retail operations.' },
    ],
    process: [
      { step: '01', title: 'Catalogue & Volume Check', desc: 'Review product categories, target case quantities, or custom corporate pantry lists.' },
      { step: '02', title: 'Wholesale Quote', desc: 'Receive transparent tiered pricing reflecting order frequency and delivery region.' },
      { step: '03', title: 'Packing & Dispatch', desc: 'Verified inventory picking, quality check, and scheduled local delivery or pickup.' },
      { step: '04', title: 'Restock Scheduling', desc: 'Predictable recurring supply agreements so shelves stay consistently stocked.' },
    ],
    standards: [
      { label: 'Order Types', value: 'Walk-in Retail, Bulk Cases & B2B Supply' },
      { label: 'Key Buyers', value: 'Households, Mini-Marts, Hotels & Offices' },
      { label: 'Stock Integrity', value: 'Freshness & Expiry Rotation Controls' },
      { label: 'Add-On Support', value: 'Retail & Warehouse Manpower Supply' },
    ],
    faqs: [
      { q: 'Do you offer recurring wholesale accounts for shops and offices?', a: 'Yes. We provide dedicated wholesale pricing and scheduled restocking for businesses, hotels, and mini-marts.' },
      { q: 'Can we request items not listed in standard stock?', a: 'Our sourcing team regularly arranges special bulk orders upon request — reach out via WhatsApp or email.' },
    ],
    relatedIds: ['farm', 'manpower', 'web-design'],
    accentBg: '#133C32',
    image: 'https://www.nexainc.ca/assets/img/photos/retail-business.jpg',
  },
  {
    id: 'farm',
    number: '08',
    slug: 'farm-services',
    title: 'Farm Services',
    shortTitle: 'Farm Services',
    displayWord: 'AGRICULTURE',
    category: 'Retail, Agro & Digital',
    categoryTag: 'AGRO SERVICES',
    tagline: 'Practical agricultural operations supporting Guyana’s food future.',
    description:
      'Farm management, equipment, agro-supplies and produce services — plus hands-on farm labour, maintenance and grounds care to keep every operation running.',
    longDescription:
      'Integrated agricultural operations supporting Guyana’s food-security mandate with farm management, agro-inputs, heavy grounds maintenance, equipment coordination, and dependable seasonal workforce.',
    overview: [
      'As Guyana strengthens regional leadership in agriculture and food security, estates and commercial growers need reliable operational partners for land preparation, inputs, maintenance, and hands-on field crews.',
      'NEXA brings structured discipline to farm management — pairing practical local agricultural knowledge with coordinated equipment, agro-supplies, and accountable labour supervision.',
    ],
    idealFor: 'Farms & agribusiness',
    features: [
      'Farm Management',
      'Agro-Supplies',
      'Grounds Care',
      'Field Labour',
    ],
    highlights: [
      { label: 'Scope', value: 'Land to Harvest' },
      { label: 'Labour', value: 'Seasonal & Full-Time' },
      { label: 'Key Regions', value: 'Regions 2, 3, 5 & 6' },
    ],
    scopeItems: [
      { title: 'Farm & Estate Management', desc: 'Day-to-day operational oversight, crop scheduling, field monitoring, and productivity reporting.' },
      { title: 'Agro-Supplies & Inputs', desc: 'Coordinated sourcing of seeds, fertilizers, soil amendments, irrigation parts, and protective gear.' },
      { title: 'Equipment & Land Prep', desc: 'Land clearing, bush hogging, drainage trenching, bed preparation, and machinery coordination.' },
      { title: 'Grounds & Property Care', desc: 'Scheduled vegetation control, mowing, landscaping, and perimeter upkeep for large rural and commercial plots.' },
      { title: 'Hands-On Field Labour', desc: 'Reliable teams for planting, crop tending, harvesting, grading, packing, and farm maintenance.' },
      { title: 'Produce Handling & Supply', desc: 'Sorting, local distribution coordination, and B2B supply connections for fresh agricultural produce.' },
    ],
    process: [
      { step: '01', title: 'Site & Acreage Assessment', desc: 'Inspect terrain, drainage, soil access, crop cycle, and immediate maintenance or labour priorities.' },
      { step: '02', title: 'Operations Plan', desc: 'Draft a practical seasonal work schedule covering equipment, agro-inputs, and crew sizing.' },
      { step: '03', title: 'Field Deployment', desc: 'Mobilize supervised farm crews and equipment with clear daily output benchmarks.' },
      { step: '04', title: 'Ongoing Maintenance', desc: 'Scheduled reviews, restocking, drainage upkeep, and seasonal scaling during harvest peaks.' },
    ],
    standards: [
      { label: 'Coverage', value: 'Commercial Farms, Estates & Rural Plots' },
      { label: 'Workforce', value: 'Supervised Local Agricultural Crews' },
      { label: 'Drainage Care', value: 'Wet-Season Trench & Access Upkeep' },
      { label: 'Engagement', value: 'One-Off Jobs or Annual Retainers' },
    ],
    faqs: [
      { q: 'Can I hire NEXA for recurring grounds maintenance on undeveloped land?', a: 'Yes — we maintain residential lots, industrial acreage, and rural estates on monthly or quarterly schedules.' },
      { q: 'Do you supply seasonal harvest crews?', a: 'Yes. We provide vetted temporary and ongoing farm labour teams aligned with planting and harvest windows.' },
    ],
    relatedIds: ['retail', 'manpower', 'real-estate'],
    accentBg: '#35422B',
    image: 'https://www.nexainc.ca/assets/img/photos/farm-services.jpg',
  },
  {
    id: 'manpower',
    number: '09',
    slug: 'manpower-services',
    title: 'Manpower Services',
    shortTitle: 'Manpower Services',
    displayWord: 'WORKFORCE',
    category: 'Workforce & QA/QC',
    categoryTag: 'STAFFING',
    tagline: 'Vetted, compliant talent deployed rapidly across every industry.',
    description:
      'Skilled and general labour, recruitment and workforce solutions for oil & gas, construction and every major sector.',
    longDescription:
      'Rapid mobilization of vetted tradespeople, engineers, HSE officers, logistics personnel, and general site labour with full payroll, compliance, onboarding, and on-site supervision handled end-to-end.',
    overview: [
      'Project velocity depends on having the right people on site on day one — trained, medically cleared, compliant, and properly supported. NEXA Workforce Solutions bridges Guyana’s talent pipeline with international operator expectations.',
      'We manage sourcing, credential verification, NIS/GRA payroll compliance, onboarding, PPE, and supervisor coordination so your leadership team stays focused on core delivery.',
    ],
    idealFor: 'Oil & gas, EPCs',
    features: [
      'Candidate Vetting',
      'Payroll & HR',
      'Trade Crews',
      'Site Supervision',
    ],
    highlights: [
      { label: 'Talent Pool', value: '17+ Disciplines' },
      { label: 'Open Roles', value: '120+ Active' },
      { label: 'Compliance', value: 'NIS, GRA & HSE' },
    ],
    scopeItems: [
      { title: 'Skilled Industrial Trades', desc: '6G welders, pipefitters, riggers, scaffolders, E&I technicians, mechanics, and heavy equipment operators.' },
      { title: 'Engineering & Supervision', desc: 'Civil/mechanical engineers, QA/QC leads, planners, HSE advisors, and experienced site foremen.' },
      { title: 'General Construction Labour', desc: 'Masons, carpenters, steel fixers, painters, helpers, and reliable general site labour teams.' },
      { title: 'Recruitment & Verification', desc: 'Structured interviews, reference checks, trade certification audits, and pre-employment medical screening.' },
      { title: 'Payroll, HR & Statutory Admin', desc: 'Full timesheet reconciliation, local payroll processing, NIS/GRA remittances, and worker benefits administration.' },
      { title: 'Rotation & Camp Logistics', desc: 'Coordinated transport, shift rotations, safety gear issue, and on-site attendance tracking.' },
    ],
    process: [
      { step: '01', title: 'Role & Ticket Spec', desc: 'Confirm headcount, trade qualifications, experience level, shift roster, and start date.' },
      { step: '02', title: 'Shortlist & Verification', desc: 'Present vetted candidates with verified certificates, IDs, and safety records.' },
      { step: '03', title: 'Onboard & Equip', desc: 'Complete medicals, site inductions, contracts, statutory registration, and PPE allocation.' },
      { step: '04', title: 'Payroll & Retention', desc: 'Continuous field check-ins, accurate payroll delivery, and replacement guarantees if needed.' },
    ],
    standards: [
      { label: 'Local Compliance', value: 'Local Content Act 2021, NIS & GRA' },
      { label: 'Engagement Models', value: 'Contract, Project, Rotation & Direct Hire' },
      { label: 'HSE Readiness', value: 'Medicals, Basic Safety & PPE Verified' },
      { label: 'Accountability', value: 'Dedicated Account & Crew Coordinator' },
    ],
    faqs: [
      { q: 'Can NEXA act as Employer of Record (EOR) for our Guyana team?', a: 'Yes. We handle local contracts, payroll, statutory filings, and HR administration cleanly for international and regional companies.' },
      { q: 'Do you supply both small specialist teams and 50+ worker crews?', a: 'Yes — we scale smoothly from single senior specialists up to large multi-craft construction and turnaround crews.' },
    ],
    relatedIds: ['industrial', 'qa-qc', 'government'],
    accentBg: '#14404A',
    image: 'https://www.nexainc.ca/assets/img/photos/manpower-services.jpg',
  },
  {
    id: 'qa-qc',
    number: '10',
    slug: 'qa-qc-inspection-services',
    title: 'QA/QC Inspection Services',
    shortTitle: 'QA/QC Inspection',
    displayWord: 'INSPECTION',
    category: 'Workforce & QA/QC',
    categoryTag: 'QUALITY & NDT',
    tagline: 'Independent AWS & API 570 assurance that protects every asset.',
    description:
      'Independent quality assurance, quality control and inspection services that protect your project and your reputation.',
    longDescription:
      'Third-party welding, piping, structural, coating, and NDT inspection led by AWS and API 570 certified professionals — giving operators and owners auditable confidence before handover.',
    overview: [
      'A single undetected weld defect, improper coating thickness, or non-compliant pipe spool can trigger costly shutdowns and safety hazards. NEXA delivers impartial, evidence-based QA/QC inspection aligned with globally recognized codes.',
      'Our certified inspectors integrate directly into fabrication yards, shore bases, industrial plants, and construction sites — producing crisp, auditable inspection dossiers ready for operator and regulatory review.',
    ],
    idealFor: 'Operators & fabricators',
    features: [
      'AWS & API 570',
      'NDT Inspection',
      'Weld & Piping QA',
      'Audit Reports',
    ],
    highlights: [
      { label: 'Credentials', value: 'AWS & API 570' },
      { label: 'Independence', value: 'Third-Party QA/QC' },
      { label: 'Documentation', value: 'Audit-Ready Dossiers' },
    ],
    scopeItems: [
      { title: 'AWS Welding Inspection', desc: 'WPS/PQR verification, welder qualification witnessing, fit-up checks, visual weld inspection, and heat-trace logs.' },
      { title: 'API 570 Piping Inspection', desc: 'In-service piping integrity reviews, corrosion monitoring, thickness surveys, and remaining-life assessments.' },
      { title: 'Non-Destructive Testing (NDT)', desc: 'Coordinated UT, MT, PT, RT, and visual testing performed to international acceptance criteria.' },
      { title: 'Coating & Painting QC', desc: 'Surface-prep blast profile checks, ambient dew-point logging, DFT readings, and holiday detection.' },
      { title: 'Structural & Civil QA/QC', desc: 'Material cert audits, rebar inspections, concrete testing oversight, bolt torqueing, and alignment checks.' },
      { title: 'Final Data Books & Handover', desc: 'Comprehensive punch-list closeout, NCR tracking, redlines, and indexed turnover dossiers.' },
    ],
    process: [
      { step: '01', title: 'ITP & Code Review', desc: 'Align inspection and test plans (ITPs) with project specs, hold points, and applicable ASME/AWS/API codes.' },
      { step: '02', title: 'Witness & Field Checks', desc: 'On-site inspection across fabrication, welding, NDT, coating, pressure testing, and mechanical completion.' },
      { step: '03', title: 'NCR & Remediation Log', desc: 'Prompt non-conformance reporting with practical corrective verification and re-inspection.' },
      { step: '04', title: 'Certified Turnover Pack', desc: 'Deliver clean, digitally indexed QA/QC reports and final release certificates for client approval.' },
    ],
    standards: [
      { label: 'Core Certifications', value: 'AWS CWI & API 570 Certified Personnel' },
      { label: 'Design Codes', value: 'ASME B31.3, ASME IX, AWS D1.1, API' },
      { label: 'Deliverables', value: 'Daily Reports, NCR Logs & Turnover Books' },
      { label: 'Independence', value: 'Unbiased Third-Party Representation' },
    ],
    faqs: [
      { q: 'Can you provide embedded inspectors for long-term EPC contracts?', a: 'Yes — we assign dedicated QA/QC inspectors on short call-outs, fabrication milestones, or multi-month resident rotations.' },
      { q: 'Do your reports satisfy international oil & gas operator audits?', a: 'Yes. Every inspection package follows strict traceability, calibrated instrument logging, and digital signature standards.' },
    ],
    relatedIds: ['industrial', 'manpower', 'government'],
    accentBg: '#522B20',
    image:
      'https://www.nexainc.ca/assets/img/photos/qa-qc-inspection-services.jpg',
  },
  {
    id: 'web-design',
    number: '11',
    slug: 'web-design-development',
    title: 'Web Design & Development',
    shortTitle: 'Web Design & Dev',
    displayWord: 'DIGITAL',
    category: 'Retail, Agro & Digital',
    categoryTag: 'WEB & SEO',
    tagline: 'Premium digital experiences engineered to rank and convert.',
    description:
      'Fast, modern, mobile-friendly websites, online stores and web apps — designed, built, hosted and optimized to rank on Google.',
    longDescription:
      'Full-stack digital solutions crafted for growing Caribbean and North American businesses: conversion-focused brand websites, e-commerce platforms, custom portals, managed hosting, and technical SEO.',
    overview: [
      'Your website is often your client’s first measure of trust. NEXA’s digital team builds sleek, blazing-fast websites, online stores, and custom web applications designed specifically to elevate brand authority and generate measurable leads.',
      'Every project is built mobile-first, wired with technical SEO fundamentals, and supported with dependable hosting and ongoing content care across Guyana and North America.',
    ],
    idealFor: 'SMEs & enterprise',
    features: [
      'Custom Websites',
      'E-Commerce',
      'Google SEO',
      'Managed Hosting',
    ],
    highlights: [
      { label: 'Performance', value: 'Mobile-First & Fast' },
      { label: 'Search', value: 'Google SEO Built-In' },
      { label: 'Support', value: 'Hosting & Maintenance' },
    ],
    scopeItems: [
      { title: 'Corporate & Brand Websites', desc: 'Bespoke multi-page sites built to showcase services, credentials, projects, and high-converting enquiry funnels.' },
      { title: 'E-Commerce Storefronts', desc: 'Modern online shops with product catalogues, cart flows, WhatsApp ordering, and payment integrations.' },
      { title: 'Custom Web Applications', desc: 'Client portals, booking platforms, quotation dashboards, and internal workflow tools tailored to your operations.' },
      { title: 'Technical & Local SEO', desc: 'Keyword architecture, clean metadata, schema markup, Google Business alignment, and speed optimization.' },
      { title: 'UI/UX Redesigns', desc: 'Transforming outdated, slow websites into sharp, credible, modern digital flagships.' },
      { title: 'Managed Hosting & Care', desc: 'SSL security, uptime monitoring, regular backups, updates, and priority content changes.' },
    ],
    process: [
      { step: '01', title: 'Brand & Strategy Call', desc: 'Align visual style, target audience, conversion goals, sitemap, and required integrations.' },
      { step: '02', title: 'Interactive Design', desc: 'Craft clean modern layouts, typography, mobile views, and interactive component previews.' },
      { step: '03', title: 'Build, SEO & QA', desc: 'Clean responsive code, image optimization, contact/WhatsApp routing, and cross-device testing.' },
      { step: '04', title: 'Launch & Ongoing Growth', desc: 'Domain/SSL go-live, analytics setup, search console indexing, and dependable post-launch support.' },
    ],
    standards: [
      { label: 'Tech Stack', value: 'Modern React, TypeScript, Tailwind & CMS' },
      { label: 'Speed & Mobile', value: 'Responsive Across Phone, Tablet & Desktop' },
      { label: 'Lead Capture', value: 'Forms, WhatsApp Links & Analytics' },
      { label: 'Security', value: 'HTTPS/SSL & Routine Backups' },
    ],
    faqs: [
      { q: 'How long does it take to launch a business website?', a: 'Most corporate websites launch within 2–4 weeks; larger e-commerce stores or custom web apps range from 4–8 weeks.' },
      { q: 'Will I be able to rank on Google locally?', a: 'Yes — every build ships with clean semantic HTML, fast page speeds, local keyword targeting, and indexing setup.' },
    ],
    relatedIds: ['bidding', 'retail', 'commercial'],
    accentBg: '#1E252B',
    image: 'https://www.nexainc.ca/assets/img/photos/web-design-development.jpg',
  },
  {
    id: 'bidding',
    number: '12',
    slug: 'bidding-proposal-requests',
    title: 'Bidding / Proposal Requests',
    shortTitle: 'Bidding & Proposals',
    displayWord: 'PROPOSALS',
    category: 'Industrial & Energy',
    categoryTag: 'TENDERS & RFQ',
    tagline: 'Competitive, compliant proposals built for rapid evaluation.',
    description:
      'Invite NEXA to bid on your project or request a detailed, competitive proposal — fast, professional and transparent.',
    longDescription:
      'Responsive tender preparation, transparent BOQ pricing, technical method statements, and Local Content documentation ready for private RFQs, oil & gas procurement, and NPTAB government bids.',
    overview: [
      'Procurement teams, developers, and government agencies need bids that arrive on time, price every line transparently, and demonstrate real delivery capacity.',
      'Submit your RFQ, tender pack, drawings, or scope outline to NEXA’s dedicated Proposals Desk — our estimators, engineers, and compliance officers assemble a clear, decision-ready commercial and technical submission.',
    ],
    idealFor: 'Procurement & tenders',
    features: [
      'Tender & RFQ',
      'Transparent BOQ',
      'Fast Turnaround',
      'Local Content',
    ],
    highlights: [
      { label: 'Response Time', value: '24h Acknowledgement' },
      { label: 'Scope', value: 'Private, EPC & NPTAB' },
      { label: 'Transparency', value: 'Line-Item BOQ' },
    ],
    scopeItems: [
      { title: 'NPTAB Public Tender Bids', desc: 'Complete compliance-ready technical and financial submissions structured for public sector evaluation.' },
      { title: 'Oil & Gas / EPC RFQs', desc: 'Commercial pricing, trade rate cards, safety KPIs, and Local Content certificates for energy tenders.' },
      { title: 'Private Build Estimates', desc: 'Itemised Bills of Quantities for custom homes, offices, renovations, and commercial developments.' },
      { title: 'Technical Method Statements', desc: 'Clear execution sequences, resource histograms, equipment lists, and quality assurance plans.' },
      { title: 'Multi-Division Bundles', desc: 'Consolidated proposals combining construction, manpower, QA/QC, supply, or digital work under one contract.' },
      { title: 'Value-Engineering Options', desc: 'Alternative material and phasing proposals helping owners optimize budget without sacrificing standards.' },
    ],
    process: [
      { step: '01', title: 'Send Tender / RFQ Pack', desc: 'Share drawings, BOQ templates, specifications, site location, and submission deadline.' },
      { step: '02', title: 'Site Walk & Review', desc: 'Confirm site conditions, access constraints, clarifications, and any pre-bid queries.' },
      { step: '03', title: 'Costing & Compliance', desc: 'Assemble transparent line-item pricing, schedules, safety docs, and statutory certificates.' },
      { step: '04', title: 'Submission & Clarification', desc: 'Deliver your polished proposal on time and support post-bid technical walkthroughs.' },
    ],
    standards: [
      { label: 'Submission Email', value: 'info@nexainc.ca' },
      { label: 'Bid Types', value: 'Lump Sum, Unit Rate, Cost-Plus & Retainer' },
      { label: 'Compliance Pack', value: 'NPTAB, Local Content, NIS/GRA Ready' },
      { label: 'Desk Contact', value: '+592 769 1675 (Guyana) / +1-604-312-0233' },
    ],
    faqs: [
      { q: 'How quickly do you acknowledge an RFQ or tender invitation?', a: 'Every invitation receives acknowledgement within 24 business hours, along with a confirmed proposal delivery date.' },
      { q: 'Can I bundle multiple NEXA services into one RFQ?', a: 'Yes — combining construction, manpower, QA/QC, or logistics into one contract simplifies procurement and improves overall value.' },
    ],
    relatedIds: ['government', 'industrial', 'commercial'],
    accentBg: '#634922',
    image:
      'https://www.nexainc.ca/assets/img/photos/bidding-proposal-requests.jpg',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Local Content Compliant',
    text: 'Fully Guyana-incorporated and eligible for oil & gas and government contracts under the Local Content Act 2021.',
    iconKey: 'shield' as const,
  },
  {
    title: 'One Group, Every Service',
    text: 'From construction, civil works and industrial supply to real estate, retail, farming and digital — one accountable partner.',
    iconKey: 'layers' as const,
  },
  {
    title: 'International Standards',
    text: 'World-class safety, AWS / API 570 quality assurance, and disciplined project controls applied to every mandate.',
    iconKey: 'award' as const,
  },
  {
    title: 'Locally Empowered Teams',
    text: 'We hire, certify, and advance Guyanese talent — building national capacity while delivering global-calibre execution.',
    iconKey: 'users' as const,
  },
  {
    title: 'Guyana & Canada Presence',
    text: 'Headquartered in Georgetown with a branch office in Delta, BC — seamlessly connecting diaspora and international clients.',
    iconKey: 'globe' as const,
  },
];

export const CAPABILITY_CARDS = [
  {
    title: 'Construction & Civil Works',
    subtitle: 'Homes, hotels, roads, schools & turnkey infrastructure.',
    image: 'https://www.nexainc.ca/assets/img/photos/hero-com-1.jpg',
  },
  {
    title: 'Oil & Gas Workforce',
    subtitle: 'Certified welders, pipefitters, riggers & HSE crews.',
    image: 'https://www.nexainc.ca/assets/img/photos/hero-ind-1.jpg',
  },
  {
    title: 'Third-Party QA/QC & NDT',
    subtitle: 'AWS & API 570 certified inspection & auditable reports.',
    image: 'https://www.nexainc.ca/assets/img/photos/qa-qc-inspection-services.jpg',
  },
];

export const CAPABILITY_SPECS = [
  { label: 'Service Divisions', value: '12 Specialised Business Units' },
  { label: 'Sector Reach', value: '11 GICS Sectors Covered' },
  { label: 'Public Procurement', value: 'NPTAB-Registered Contractor' },
  { label: 'Compliance Framework', value: 'Local Content Act 2021' },
  { label: 'Quality Credentials', value: 'AWS & API 570 Inspection / NDT' },
  { label: 'Regional Footprint', value: 'All 10 Regions of Guyana + Canada' },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'oil-gas',
    title: 'Oil & Gas & Energy',
    subtitle: 'EPC, FPSO, shore-base & certified manpower.',
    serviceRef: 'Industrial Projects',
    image: 'https://www.nexainc.ca/assets/img/photos/hero-ind-1.jpg',
    iconKey: 'flame',
    tint: '#0C2925',
  },
  {
    id: 'residential-dev',
    title: 'Residential & Housing',
    subtitle: '2D/3D design, custom homes & estates.',
    serviceRef: 'Residential Projects',
    image: 'https://www.nexainc.ca/assets/img/photos/hero-res-1.jpg',
    iconKey: 'home',
    tint: '#5C431C',
  },
  {
    id: 'commercial-real-estate',
    title: 'Commercial & Property',
    subtitle: 'Offices, hospitality, retail & leasing.',
    serviceRef: 'Commercial Projects',
    image: 'https://www.nexainc.ca/assets/img/photos/hero-com-1.jpg',
    iconKey: 'building',
    tint: '#1D2944',
  },
  {
    id: 'government-civic',
    title: 'Government & Civic',
    subtitle: 'NPTAB tenders, roads, schools & drainage.',
    serviceRef: 'Government Projects',
    image: 'https://www.nexainc.ca/assets/img/photos/about-2.jpg',
    iconKey: 'landmark',
    tint: '#132B4C',
  },
  {
    id: 'agro-retail',
    title: 'Retail & Agriculture',
    subtitle: 'Wholesale supply, agro-inputs & farm care.',
    serviceRef: 'Farm Services',
    image: 'https://www.nexainc.ca/assets/img/photos/farm-services.jpg',
    iconKey: 'sprout',
    tint: '#133C32',
  },
  {
    id: 'qa-workforce',
    title: 'QA/QC & Inspection',
    subtitle: 'AWS / API 570 audits, NDT & staffing.',
    serviceRef: 'QA/QC Inspection Services',
    image: 'https://www.nexainc.ca/assets/img/photos/qa-qc-inspection-services.jpg',
    iconKey: 'shield',
    tint: '#35203E',
  },
];

export const GUYANA_REGIONS: RegionItem[] = [
  {
    name: 'Georgetown & City Centre',
    zone: 'Region 4 Core',
    focus: 'Commercial builds, offices, renovations & architectural design.',
  },
  {
    name: 'Diamond, Providence & Eccles',
    zone: 'East Bank Demerara',
    focus: 'Custom homes, gated communities, hotels & retail hubs.',
  },
  {
    name: 'West Bank Demerara',
    zone: 'Region 3 HQ Zone',
    focus: 'Head office dispatch, residential builds & industrial supply.',
  },
  {
    name: 'Linden & Interior',
    zone: 'Region 10 & Hinterland',
    focus: 'Civil works, roads, manpower mobilization & site supervision.',
  },
  {
    name: 'Berbice & East Coast',
    zone: 'Regions 5 & 6',
    focus: 'Agriculture, farm services, retail distribution & housing.',
  },
  {
    name: 'Essequibo & Region 2',
    zone: 'Coastal Corridor',
    focus: 'Public infrastructure, residential builds & QA/QC inspection.',
  },
];

export const STATS = [
  { value: '12', label: 'Specialised Divisions' },
  { value: '11', label: 'GICS Sectors Covered' },
  { value: '100%', label: 'Guyana Incorporated' },
  { value: '24%', label: 'Guyana GDP Growth 2026' },
];

export const CORE_VALUES = [
  {
    num: '01',
    title: 'Integrity',
    description:
      'Transparent pricing, honest communication, and accountable delivery on every contract.',
  },
  {
    num: '02',
    title: 'Excellence',
    description:
      'Disciplined engineering, safety-first operations, and AWS / API 570 quality standards.',
  },
  {
    num: '03',
    title: 'Local Empowerment',
    description:
      'Investing in Guyanese talent, training, and certification under the Local Content Act.',
  },
  {
    num: '04',
    title: 'Resilience',
    description:
      'Built to deliver reliably across demanding offshore, civil, and rapid-growth environments.',
  },
  {
    num: '05',
    title: 'Innovation',
    description:
      'Combining 3D CAD design, digital workflows, and modern project controls for faster delivery.',
  },
  {
    num: '06',
    title: 'Regional Vision',
    description:
      'Scaling from Georgetown across all 10 regions of Guyana, the Caribbean, and North America.',
  },
];

export const ALL_GUYANA_REGIONS = [
  'Region 1 — Barima-Waini',
  'Region 2 — Pomeroon-Supenaam',
  'Region 3 — Essequibo Islands-West Demerara',
  'Region 4 — Demerara-Mahaica',
  'Region 5 — Mahaica-Berbice',
  'Region 6 — East Berbice-Corentyne',
  'Region 7 — Cuyuni-Mazaruni',
  'Region 8 — Potaro-Siparuni',
  'Region 9 — Upper Takutu-Upper Essequibo',
  'Region 10 — Upper Demerara-Berbice',
];

export const CAREER_DISCIPLINES = [
  'All',
  'Quality & Inspection',
  'Engineering & Supervision',
  'Industrial & Site Trades',
  'General Labour',
  'Electrical & Instrumentation',
  'Corporate & Digital',
];

export const FEATURED_CAREERS: CareerItem[] = [
  {
    title: 'Senior Welding & Piping QA/QC Inspector (AWS / API 570)',
    discipline: 'Quality & Inspection',
    location: 'Georgetown / Offshore',
    type: 'Full-Time / Rotation',
  },
  {
    title: 'NDT Technician (UT / MT / PT / RT)',
    discipline: 'Quality & Inspection',
    location: 'West Bank Demerara',
    type: 'Contract / Full-Time',
  },
  {
    title: 'Civil Site Engineer — Roads & Drainage',
    discipline: 'Engineering & Supervision',
    location: 'Region 4 & Region 3',
    type: 'Full-Time',
  },
  {
    title: 'HSE Advisor (Oil & Gas / Industrial)',
    discipline: 'Engineering & Supervision',
    location: 'Georgetown / Shore Base',
    type: 'Full-Time',
  },
  {
    title: '6G Certified Welder & Pipefitter Crew',
    discipline: 'Industrial & Site Trades',
    location: 'East Bank Demerara',
    type: 'Project-Based',
  },
  {
    title: 'Structural Steel Erector & Rigger',
    discipline: 'Industrial & Site Trades',
    location: 'Linden / Georgetown',
    type: 'Full-Time',
  },
  {
    title: 'Skilled Mason, Carpenter & Finisher',
    discipline: 'General Labour',
    location: 'Diamond / Providence',
    type: 'Full-Time',
  },
  {
    title: 'General Site Labour & Logistics Helper',
    discipline: 'General Labour',
    location: 'All Guyana Regions',
    type: 'Full-Time / Contract',
  },
  {
    title: 'E&I Commissioning Technician',
    discipline: 'Electrical & Instrumentation',
    location: 'Georgetown / FPSO Support',
    type: 'Rotation',
  },
  {
    title: 'Instrumentation & Controls Specialist',
    discipline: 'Electrical & Instrumentation',
    location: 'Shore Base',
    type: 'Contract',
  },
  {
    title: '2D / 3D Architectural CAD Designer',
    discipline: 'Corporate & Digital',
    location: 'Georgetown HQ / Hybrid',
    type: 'Full-Time',
  },
  {
    title: 'Quantity Surveyor & Tender Estimator',
    discipline: 'Corporate & Digital',
    location: 'Georgetown HQ',
    type: 'Full-Time',
  },
];
