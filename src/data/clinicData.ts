export type TreatmentCategory =
  | 'All'
  | 'Preventive & General'
  | 'Restorative & Aligners'
  | 'Skin & Aesthetics'
  | 'Diagnostics';

export type CareTrack =
  | 'Dental Checkup'
  | 'Whitening / Veneers'
  | 'Skin / Aesthetics'
  | 'Emergency Relief';

export type BranchName = 'Victoria Island' | 'Lekki Phase 1' | 'Ikeja GRA';

export interface TreatmentItem {
  id: string;
  name: string;
  category: Exclude<TreatmentCategory, 'All'>;
  careTrack: CareTrack;
  shortPurpose: string;
  detailedDescription: string;
  duration: string;
  downtime: string;
  feeLabel: string;
  feeNote: string;
  image: string | null;
  imageAlt: string;
  imagePosition?: string;
  iconKey: 'shield' | 'sparkle' | 'layers' | 'scan' | 'droplet' | 'heart';
  includes: string[];
  prepNote: string;
  featured?: boolean;
}

export interface SpecialistProfile {
  id: string;
  name: string;
  specialty: string;
  credentials: string;
  registration: string;
  branches: BranchName[];
  focus: string;
  languages: string;
  bio: string;
  image: string | null;
  imageAlt: string;
  imagePosition?: string;
  initials: string;
}

export interface ClinicBranch {
  name: BranchName;
  streetAddress: string;
  landmark: string;
  weekdayHours: string;
  saturdayHours: string;
  accessNote: string;
  phone: string;
}

export interface StandardItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string[];
  iconKey: 'sterilize' | 'intake' | 'prep' | 'payment';
}

export interface FeeFaqItem {
  question: string;
  answer: string;
}

export const CLINIC_INFO = {
  name: 'opssy dental & skins',
  shortName: 'opssy',
  phoneDisplay: '08139496263',
  phoneIntl: '+234 813 949 6263',
  phoneHref: 'tel:08139496263',
  whatsappNumber: '2348139496263',
  email: 'opssydentals@gmail.com',
  emailHref: 'mailto:opssydentals@gmail.com',
  handle: '@opssydental',
  locationsShort: 'Victoria Island · Lekki Phase 1 · Ikeja GRA',
  emergencyNote:
    'For severe toothache, facial swelling, or dental trauma outside clinic hours, call or send a WhatsApp message to 08139496263 for same-day triage guidance.',
};

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const CLINIC_ASSETS = {
  heroSuite: '/assets/aistudio/Did_you_know__We_have_a_new_branch_along_Ntinda__79027849.jpeg',
  bentoCenter: '/assets/aistudio/1099582065806423040_abfbd817.jpeg',
  bentoSkyline: '/assets/aistudio/Every_detail_designed_for_peace__This_is_not_just__5280aed7.jpeg',
  checkupPhoto: '/assets/aistudio/Dental_checkup_850854ad.jpeg',
  whiteningSuite: '/assets/aistudio/1099582065800062213_54c5c410.jpeg',
  restorativeCare: '/assets/aistudio/The_Future_of_Restorative_Dentistry_in_Nigeria_496c9a6c.jpeg',
  sterileProcedure: '/assets/aistudio/__Bethel_Dental_Bus____The_Bethel_of_Delray__6cb2e463.jpeg',
  whiteningComfort: '/assets/aistudio/Premium_teeth_whitening_8ef179c5.jpeg',
  specialistKemi: '/assets/aistudio/Get_your_perfect_smile_03fa7800.jpeg',
};

export const TREATMENT_CATEGORIES: TreatmentCategory[] = [
  'All',
  'Preventive & General',
  'Restorative & Aligners',
  'Skin & Aesthetics',
  'Diagnostics',
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'comprehensive-checkup',
    name: 'Comprehensive Dental Exam & Scaling',
    category: 'Preventive & General',
    careTrack: 'Dental Checkup',
    shortPurpose: 'Full oral examination, gum charting, ultrasonic plaque removal, and polish.',
    detailedDescription:
      'Every new patient begins with an unhurried exam assessing teeth, gums, bite alignment, and soft tissues, paired with gentle ultrasonic scaling and stain polishing.',
    duration: '45–60 min',
    downtime: 'No downtime',
    feeLabel: 'From ₦45,000',
    feeNote: 'Includes routine consultation and polishing; X-rays billed separately if indicated.',
    image: CLINIC_ASSETS.checkupPhoto,
    imageAlt: 'Dentist conducting a calm routine oral examination with patient holding a mirror',
    imagePosition: 'center 22%',
    iconKey: 'shield',
    includes: [
      'Oral cancer and soft-tissue screening',
      'Periodontal gum pocket measurement',
      'Ultrasonic scaling and gentle air-polish',
      'Written preventive care summary',
    ],
    prepNote: 'Brush as normal before your visit and bring a list of any regular medications.',
  },
  {
    id: 'in-chair-whitening',
    name: 'In-Chair LED Teeth Whitening',
    category: 'Restorative & Aligners',
    careTrack: 'Whitening / Veneers',
    shortPurpose: 'Clinician-supervised brightening with gum barrier protection and sensitivity control.',
    detailedDescription:
      'Performed after confirming healthy enamel and gums. A protective gingival barrier isolates soft tissue while controlled whitening gel and cool LED activation lift intrinsic and surface stains.',
    duration: '75–90 min',
    downtime: 'Mild sensitivity 24 hrs',
    feeLabel: 'From ₦180,000',
    feeNote: 'Pre-whitening scale & polish recommended within 14 days prior for even shade lift.',
    image: CLINIC_ASSETS.whiteningSuite,
    imageAlt: 'Bright Lagos dental suite with reclining chairs for supervised LED teeth whitening',
    imagePosition: 'center 38%',
    iconKey: 'sparkle',
    includes: [
      'Digital baseline and post-session shade record',
      'Desensitizing enamel gel application',
      'Protective gingival barrier isolation',
      '48-hour low-stain dietary guidance card',
    ],
    prepNote: 'Avoid staining drinks (coffee, red wine, hibiscus tea) for 48 hours after treatment.',
    featured: true,
  },
  {
    id: 'porcelain-veneers',
    name: 'Composite Bonding & Porcelain Veneers',
    category: 'Restorative & Aligners',
    careTrack: 'Whitening / Veneers',
    shortPurpose: 'Conservative reshaping for chipped edges, spacing, or persistent discolouration.',
    detailedDescription:
      'We evaluate enamel thickness and bite force before recommending additive composite bonding or laboratory-crafted ceramic veneers. Mock-ups are reviewed together prior to preparation.',
    duration: '2–3 visits',
    downtime: 'No downtime',
    feeLabel: 'Consultation Required',
    feeNote: 'Composite bonding starts from ₦95,000 per tooth; ceramic veneers quoted after wax-up.',
    image: CLINIC_ASSETS.restorativeCare,
    imageAlt: 'Dentist preparing restorative instruments carefully beside patient in treatment chair',
    imagePosition: 'center 25%',
    iconKey: 'layers',
    includes: [
      'Clinical photography and smile proportion review',
      'Shade matching under balanced daylight lighting',
      'Conservative enamel preservation plan',
      'Post-placement bite refinement check',
    ],
    prepNote: 'Please mention any history of nighttime teeth grinding or jaw tension during intake.',
  },
  {
    id: 'clear-aligners',
    name: 'Clear Aligner Orthodontics',
    category: 'Restorative & Aligners',
    careTrack: 'Dental Checkup',
    shortPurpose: 'Removable, staged aligner trays to correct crowding, gaps, and bite balance.',
    detailedDescription:
      'Following digital arch scans and panoramic review, a tailored sequence of custom aligners moves teeth gradually with scheduled progress checks every 6 to 8 weeks.',
    duration: '6–14 months',
    downtime: 'Adjustment 2–3 days',
    feeLabel: 'Consultation Required',
    feeNote: 'Staged payment plans available following diagnostic scan and case acceptance.',
    image: CLINIC_ASSETS.bentoSkyline,
    imageAlt: 'Consultation room overlooking Lagos skyline during orthodontic planning discussion',
    imagePosition: 'center 35%',
    iconKey: 'layers',
    includes: [
      'Digital intraoral scan and treatment preview',
      'Full set of staged removable aligner trays',
      'Mid-course tracking check-ups',
      'Retention guidance upon completion',
    ],
    prepNote: 'All active decay or gum inflammation must be stabilized before aligner fabrication.',
  },
  {
    id: 'periodontal-therapy',
    name: 'Targeted Gum Care & Deep Cleaning',
    category: 'Preventive & General',
    careTrack: 'Dental Checkup',
    shortPurpose: 'Localized scaling and root planing for bleeding gums, tartar build-up, or odour.',
    detailedDescription:
      'Focused periodontal therapy addresses inflammation below the gumline using local comfort numbing where needed, accompanied by home interdental hygiene coaching.',
    duration: '60 min',
    downtime: 'Tender gums 1–2 days',
    feeLabel: 'From ₦85,000',
    feeNote: 'Full-mouth staging performed over one or two visits depending on pocket depth.',
    image: CLINIC_ASSETS.sterileProcedure,
    imageAlt: 'Clinician in sterile gown and gloves performing careful clinical periodontal care',
    imagePosition: 'center 30%',
    iconKey: 'shield',
    includes: [
      'Full 6-point gum depth mapping',
      'Topical or local comfort anaesthesia if needed',
      'Sub-gingival plaque and calculus removal',
      '6-week reassessment schedule',
    ],
    prepNote: 'Inform the clinician if you take blood thinners or are managing diabetes or pregnancy.',
  },
  {
    id: 'emergency-relief',
    name: 'Same-Day Toothache & Trauma Care',
    category: 'Preventive & General',
    careTrack: 'Emergency Relief',
    shortPurpose: 'Prompt assessment, pain stabilization, temporary dressing, or urgent extraction.',
    detailedDescription:
      'Reserved daily slots for acute pain, broken fillings, lost crowns, or swelling. Our priority is accurate diagnosis, calm pain relief, and a clear follow-up restoration plan.',
    duration: '30–60 min',
    downtime: 'Depends on procedure',
    feeLabel: 'From ₦35,000',
    feeNote: 'Emergency triage fee; definitive root canal, dressing, or extraction quoted upfront.',
    image: null,
    imageAlt: 'Same-day dental emergency stabilization overview card',
    iconKey: 'heart',
    includes: [
      'Focused clinical exam and periapical X-ray check',
      'Immediate comfort and pain stabilization',
      'Infection control guidance and prescriptions if required',
      'Written next-step treatment estimate',
    ],
    prepNote: 'If you have facial swelling affecting swallowing or fever, call 08139496263 immediately.',
  },
  {
    id: 'clinical-facial',
    name: 'Corrective Medical Facial & Extraction',
    category: 'Skin & Aesthetics',
    careTrack: 'Skin / Aesthetics',
    shortPurpose: 'Structured deep cleansing, gentle enzyme exfoliation, and congestion extraction.',
    detailedDescription:
      'Tailored for melanin-rich skin types prone to post-inflammatory marks, clogged pores, or urban humidity build-up. Focuses on barrier stability rather than harsh stripping.',
    duration: '60 min',
    downtime: 'Minimal · 0–24 hrs',
    feeLabel: 'From ₦65,000',
    feeNote: 'Includes skin barrier assessment and simplified home regimen notes.',
    image: null,
    imageAlt: 'Clinical facial care overview card',
    iconKey: 'droplet',
    includes: [
      'Cleansing, tone assessment, and barrier check',
      'Atraumatic comedone and congestion extraction',
      'Soothing niacinamide and peptide hydration mask',
      'Broad-spectrum SPF finish and aftercare sheet',
    ],
    prepNote: 'Pause retinoids, AHAs, BHAs, and scrubs for 72 hours before your skin appointment.',
  },
  {
    id: 'chemical-peel',
    name: 'Melanin-Safe Chemical Peel',
    category: 'Skin & Aesthetics',
    careTrack: 'Skin / Aesthetics',
    shortPurpose: 'Controlled acid resurfacing for uneven tone, acne marks, and dull surface texture.',
    detailedDescription:
      'Graduated lactic, mandelic, or salicylic blends chosen carefully for Fitzpatrick IV–VI skin to minimize rebound hyperpigmentation and support gradual clarity over 3–4 sessions.',
    duration: '40–45 min',
    downtime: 'Light flaking 2–4 days',
    feeLabel: 'From ₦90,000',
    feeNote: 'Patch test or barrier conditioning recommended prior to medium-depth protocols.',
    image: null,
    imageAlt: 'Chemical peel treatment protocol card',
    iconKey: 'droplet',
    includes: [
      'Pre-peel history and pigmentation risk review',
      'Calibrated single- or multi-layer acid application',
      'Neutralizing cool compress and barrier balm',
      'Written SPF and peeling aftercare checklist',
    ],
    prepNote: 'Avoid direct sun, waxing, retinoids, and vitamin C serums for 5 days prior.',
  },
  {
    id: 'microneedling',
    name: 'Clinical Microneedling (Collagen Induction)',
    category: 'Skin & Aesthetics',
    careTrack: 'Skin / Aesthetics',
    shortPurpose: 'Targeted dermal therapy for acne scarring, enlarged pores, and skin firmness.',
    detailedDescription:
      'Performed with single-use sterile needle cartridges after topical numbing cream. Calibrated depth settings support steady dermal repair with clear post-procedure recovery guidance.',
    duration: '75 min',
    downtime: 'Redness 24–48 hrs',
    feeLabel: 'Consultation Required',
    feeNote: 'Single sessions start from ₦140,000; series of 3 spaced 4–6 weeks apart advised.',
    image: null,
    imageAlt: 'Clinical microneedling treatment specification card',
    iconKey: 'sparkle',
    includes: [
      'Topical comfort numbing (25 min prior)',
      'Single-use sterile cartridge protocol',
      'Hyaluronic recovery serum infusion',
      '48-hour gentle cleansing instructions',
    ],
    prepNote: 'Avoid aspirin, ibuprofen, alcohol, and active exfoliants 48 hours before treatment.',
  },
  {
    id: 'injectable-consult',
    name: 'Facial Aesthetics & Skin Booster Consult',
    category: 'Skin & Aesthetics',
    careTrack: 'Skin / Aesthetics',
    shortPurpose: 'Medical assessment for hydration boosters, expression lines, and volume balance.',
    detailedDescription:
      'Doctor-led consultation reviewing facial anatomy, skin laxity, medical history, and realistic outcomes before any injectable or biostimulatory treatment is scheduled.',
    duration: '30 min',
    downtime: 'Varies by plan',
    feeLabel: 'Consultation Required',
    feeNote: '₦30,000 consultation fee is credited toward treatment booked within 30 days.',
    image: null,
    imageAlt: 'Medical skin consultation overview card',
    iconKey: 'droplet',
    includes: [
      'Medical contraindication and allergy review',
      'Conservative dosage and timeline discussion',
      'Written risk, benefit, and fee disclosure',
      'Two-week follow-up review built into care plan',
    ],
    prepNote: 'Please inform us of any blood thinners, recent dental work, or upcoming travel.',
  },
  {
    id: 'digital-xray',
    name: 'Low-Dose Digital X-Ray & OPG Scan',
    category: 'Diagnostics',
    careTrack: 'Dental Checkup',
    shortPurpose: 'High-clarity imaging to detect hidden decay, bone levels, and impacted wisdom teeth.',
    detailedDescription:
      'Digital intraoral radiographs and panoramic scans reduce radiation exposure significantly while allowing clinicians to review clear images beside you in real time.',
    duration: '15–20 min',
    downtime: 'No downtime',
    feeLabel: 'From ₦20,000',
    feeNote: 'Periapical X-ray from ₦20,000; full panoramic (OPG) from ₦35,000.',
    image: null,
    imageAlt: 'Digital dental diagnostics overview card',
    iconKey: 'scan',
    includes: [
      'Protective lead apron protocol',
      'Immediate chairside image explanation',
      'Digital copy emailed upon request',
      'Coordinated report for referring doctors',
    ],
    prepNote: 'Notify the team before imaging if you are pregnant or suspect you may be pregnant.',
  },
  {
    id: 'skin-analysis',
    name: 'Comprehensive Skin & Barrier Diagnostic',
    category: 'Diagnostics',
    careTrack: 'Skin / Aesthetics',
    shortPurpose: 'Magnified tone, pigment depth, sebum, and sensitivity review with written plan.',
    detailedDescription:
      'A structured baseline appointment for patients unsure which treatments suit their skin. Maps pigmentation, acne triggers, and barrier hydration to prevent unnecessary procedures.',
    duration: '30 min',
    downtime: 'No downtime',
    feeLabel: 'From ₦25,000',
    feeNote: 'Includes written morning and evening product routine matched to local climate.',
    image: null,
    imageAlt: 'Skin barrier diagnostic overview card',
    iconKey: 'scan',
    includes: [
      'Multi-zone oil, pore, and pigmentation check',
      'Review of current skincare products (bring photos)',
      'Clear 90-day treatment priority roadmap',
      'SPF selection guide for humid weather',
    ],
    prepNote: 'Arrive with bare skin or light cleanser/SPF if possible for accurate assessment.',
  },
];

export const SPECIALISTS: SpecialistProfile[] = [
  {
    id: 'dr-adesewa-ogunleye',
    name: 'Dr. Adesewa Ogunleye',
    specialty: 'Chief Dental Surgeon',
    credentials: 'BDS (Lagos), FWACS',
    registration: 'MDCN Registered',
    branches: ['Victoria Island', 'Lekki Phase 1'],
    focus: 'Complex restorative care, crown & bridge work, and calm treatment planning for anxious patients.',
    languages: 'English, Yoruba',
    bio: 'With over 11 years in private restorative dentistry across Lagos, Dr. Ogunleye leads clinical protocols, sterilization oversight, and multi-stage dental rehabilitation.',
    image: CLINIC_ASSETS.restorativeCare,
    imageAlt: 'Dr. Adesewa Ogunleye performing restorative care in a calm dental operatory',
    imagePosition: 'center 15%',
    initials: 'AO',
  },
  {
    id: 'dr-tobi-adeyemi',
    name: 'Dr. Tobi Adeyemi',
    specialty: 'Restorative & Aesthetic Dentist',
    credentials: 'BDS (Ibadan), MSc Restorative Dent.',
    registration: 'MDCN Registered',
    branches: ['Lekki Phase 1', 'Victoria Island'],
    focus: 'Minimally invasive composite bonding, ceramic veneers, supervised whitening, and bite alignment.',
    languages: 'English, Yoruba',
    bio: 'Focused on conservative enamel preservation, Dr. Adeyemi works closely with dental technicians to achieve natural tooth translucency suited to each patient’s features.',
    image: CLINIC_ASSETS.checkupPhoto,
    imageAlt: 'Dr. Tobi Adeyemi speaking with a patient during a routine dental checkup',
    imagePosition: 'center 18%',
    initials: 'TA',
  },
  {
    id: 'dr-kemi-balogun',
    name: 'Dr. Kemi Balogun',
    specialty: 'Preventive & Periodontal Lead',
    credentials: 'BDS (Benin), Dip. Periodontology',
    registration: 'MDCN Registered',
    branches: ['Ikeja GRA', 'Victoria Island'],
    focus: 'Gum health stabilization, diabetic and prenatal dental care, and gentle maintenance cleanings.',
    languages: 'English, Yoruba, Pidgin',
    bio: 'Dr. Balogun oversees preventive recall systems and gum therapy protocols, helping patients manage bleeding gums, sensitivity, and long-term periodontal stability.',
    image: CLINIC_ASSETS.specialistKemi,
    imageAlt: 'Dr. Kemi Balogun providing gentle chairside dental care',
    imagePosition: '72% 16%',
    initials: 'KB',
  },
  {
    id: 'dr-chidi-nnadi',
    name: 'Dr. Chidi Nnadi',
    specialty: 'Clinical Aesthetics & Skin Health',
    credentials: 'MBBS (Lagos), Dip. Clinical Dermatology',
    registration: 'MDCN Registered',
    branches: ['Victoria Island', 'Ikeja GRA'],
    focus: 'Melanin-safe chemical peels, acne scar protocols, microneedling, and medical facial assessments.',
    languages: 'English, Igbo',
    bio: 'Dr. Nnadi brings a measured medical approach to skin health, prioritizing barrier repair, pigmentation safety for darker skin tones, and transparent expectations.',
    image: null,
    imageAlt: 'Clinical profile card for Dr. Chidi Nnadi',
    initials: 'CN',
  },
];

export const PATIENT_STANDARDS: StandardItem[] = [
  {
    id: 'sterilization',
    number: '01',
    title: 'Class-B Sterilization',
    summary: 'Every handpiece and instrument undergoes ultrasonic cleaning, pouching, and vacuum autoclave cycles.',
    details: [
      'Individually sealed sterile pouches opened chairside',
      'Single-use suction tips, gloves, needles, and patient bibs',
      'Logged spore-test verification across all three suites',
    ],
    iconKey: 'sterilize',
  },
  {
    id: 'intake',
    number: '02',
    title: 'First-Visit Intake',
    summary: 'Arrive 10 minutes early for a short medical history review, blood pressure check, and consent briefing.',
    details: [
      'Bring valid photo ID and HMO card if applicable',
      'List current prescriptions, supplements, and allergies',
      'Written treatment plan and ₦ fee sheet before any procedure',
    ],
    iconKey: 'intake',
  },
  {
    id: 'prep',
    number: '03',
    title: 'Pre-Treatment Prep',
    summary: 'A few practical steps help reduce sensitivity, bruising, and recovery time after dental or skin visits.',
    details: [
      'Skin visits: pause retinoids, AHAs/BHAs, and scrubs 72 hrs prior',
      'Injectables / deep care: avoid blood thinners or NSAIDs if cleared by your doctor',
      'Teeth whitening: complete routine scaling 1–2 weeks beforehand',
    ],
    iconKey: 'prep',
  },
  {
    id: 'payment',
    number: '04',
    title: 'Payment & HMO Notes',
    summary: 'Clear Naira fee guidance up front with staged payment options for multi-visit restorative plans.',
    details: [
      'Accepts instant bank transfer, POS debit/credit cards, and cash',
      'Pre-authorization support for Hygeia, AXA Mansard, Reliance & Avon HMOs',
      'Elective aesthetics and whitening are private-pay with itemized receipts',
    ],
    iconKey: 'payment',
  },
];

export const FEE_FAQS: FeeFaqItem[] = [
  {
    question: 'Do you publish exact prices before seeing a patient?',
    answer:
      'Diagnostic exams, routine cleanings, digital X-rays, and standard skin facials have clear starting fees listed in our treatment menu. Procedures such as veneers, clear aligners, or root canals depend on tooth count, imaging findings, and laboratory requirements, so you always receive a written quote after your exam before committing.',
  },
  {
    question: 'How does HMO coverage work for dental visits?',
    answer:
      'Selected dental benefits (consultations, scaling, simple fillings, and extractions) are supported through major Nigerian HMOs including Hygeia, AXA Mansard, Reliance, and Avon. Send your HMO name and enrollee ID via WhatsApp 24 hours ahead so our desk can request pre-authorization smoothly.',
  },
  {
    question: 'Are skin aesthetics procedures covered by insurance?',
    answer:
      'Cosmetic whitening, veneers, peels, microneedling, and facial aesthetics are typically excluded by standard HMO plans and are settled directly by transfer or card. Itemized medical receipts are issued for every visit.',
  },
  {
    question: 'Can I book a consultation without proceeding with treatment the same day?',
    answer:
      'Yes. You are welcome to come strictly for an assessment, digital scan, and second opinion. We never pressure patients into same-day procedures.',
  },
];

export const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    name: 'Victoria Island',
    streetAddress: '14 Adeola Odeku Street, 3rd Floor, Victoria Island, Lagos',
    landmark: 'Opposite Mega Plaza annex · Lift access to 3rd floor',
    weekdayHours: 'Mon – Fri: 8:30 AM – 6:30 PM',
    saturdayHours: 'Sat: 9:00 AM – 4:00 PM',
    accessNote: 'Reserved basement parking and elevator access',
    phone: '08139496263',
  },
  {
    name: 'Lekki Phase 1',
    streetAddress: '28 Admiralty Way, Suite 2B, Lekki Phase 1, Lagos',
    landmark: 'Near Ebeano Supermarket · Ground-level entry',
    weekdayHours: 'Mon – Fri: 9:00 AM – 6:30 PM',
    saturdayHours: 'Sat: 9:30 AM – 4:00 PM',
    accessNote: 'Gated compound parking with security assistance',
    phone: '08139496263',
  },
  {
    name: 'Ikeja GRA',
    streetAddress: '7 Isaac John Street, Ground Floor, Ikeja GRA, Lagos',
    landmark: 'Beside Radisson Blu axis · Step-free entrance',
    weekdayHours: 'Mon – Fri: 8:30 AM – 6:00 PM',
    saturdayHours: 'Sat: 9:00 AM – 3:00 PM',
    accessNote: 'On-site patient parking and wheelchair ramp',
    phone: '08139496263',
  },
];
