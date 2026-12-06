import {
  CompetencyCard,
  CourseItem,
  EducationItem,
  ExperienceItem,
  SkillGroup
} from '../types';

export const PERSONAL_INFO = {
  name: 'Muhammad Adeel Iqbal',
  firstName: 'Muhammad Adeel',
  lastName: 'Iqbal',
  monogram: 'AI',
  avatar: '/images/adeel-profile.jpg',
  heroBg: '/images/bg-tower.jpg',
  officeBg: '/images/bg-office-interior.jpg',
  accountingBg: '/images/bg-accounting.jpg',
  strategyBg: '/images/bg-strategy.jpg',
  role: 'Finance Assistant • Accounting & ERP Specialist',
  currentRole: 'Finance Assistant',
  currentCompany: 'Mari Energies Limited.',
  currentPeriod: '07/2026 – Present',
  summary:
    "I am seeking a position in an organization with a professional working environment in which I can utilize my skills, abilities, and knowledge in the accounting field to ensure the organization's success and provide opportunities for my career growth.",
  location: 'Shamsabad, Rawalpindi, Pakistan',
  shortLocation: 'Shamsabad, Rawalpindi',
  timezone: 'PKT (UTC +5)',
  email: 'iadeel103@gmail.com',
  phone: '0315-6062204',
  phoneHref: 'tel:+923156062204',
  phoneFormatted: '+92 315 6062204',
  whatsapp: 'https://wa.me/923156062204',
  stats: [
    { label: 'Current Role', value: 'Finance Assistant', highlight: 'Mari Energies Limited.' },
    { label: 'Industry Roles', value: '6 Roles', highlight: 'Oil & Gas, Pharma, Feed' },
    { label: 'ERP & Software', value: '5 Tools', highlight: 'SAP, QuickBooks & ERPs' },
    { label: 'Qualification', value: 'BBA (Hons)', highlight: 'Finance • BZU' }
  ]
};

export const COMPETENCY_CARDS: CompetencyCard[] = [
  {
    id: 'mari-finance',
    index: '01',
    label: 'Energy & Seismic Finance',
    title: 'SAP, Closing & Audit Support',
    metric: '07/2026–Now',
    metricSub: 'Mari Energies Limited.',
    summary:
      'Managing seismic crew petty cash, expense claims, SAP/ERP financial entries, period-end closings, and audit documentation.',
    highlights: [
      'Crew expenses, petty cash & daily cash records',
      'SAP/ERP transaction processing & Excel ledgers',
      'Monthly, quarterly, half-year & annual closing support'
    ]
  },
  {
    id: 'ap-ar-vouchers',
    index: '02',
    label: 'Payables, Vouchers & Reconciliation',
    title: 'Bank, Cash & Vendor Ledgers',
    metric: 'A/P & A/R',
    metricSub: 'Monthly Reconciliations',
    summary:
      'Hands-on preparation of Bank and Cash Payment Vouchers, vendor bill verification, ledger reconciliations, and monthly bank reconciliations.',
    highlights: [
      'Bank & Cash Payment Vouchers preparation',
      'Vendor bills, fuel bills & ledger reconciliations',
      'Monthly bank reconciliations & ERP updates'
    ]
  },
  {
    id: 'factory-accounting',
    index: '03',
    label: 'Factory & Distribution Accounts',
    title: 'Inventory, Production & Invoicing',
    metric: 'ERP + Excel',
    metricSub: 'Operations & Sales',
    summary:
      'Stock verification of macro, micro, and feed materials, Excel production reporting, and factory/godown sales invoice verification.',
    highlights: [
      'Macro, micro & feed material stock verification',
      'Excel production reporting & godown invoicing',
      'QuickBooks A/P, A/R & payment receipt alignment'
    ]
  },
  {
    id: 'asset-valuation',
    index: '04',
    label: 'Asset Valuation & Settlement',
    title: 'OGDCL Corporate Finance',
    metric: '2 Terms',
    metricSub: 'OGDCL Islamabad',
    summary:
      'Completed two internships at Oil & Gas Development Company Limited (OGDCL) handling asset retirement, buyback/condemnation valuations, and final settlements.',
    highlights: [
      'Asset retirement & buyback valuations',
      'Condemnation valuations of unfit assets',
      'Lubricants/PSO payments & final settlement'
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'exp-mari',
    role: 'Finance Assistant',
    company: 'Mari Energies Limited.',
    period: '07/2026 – Present',
    location: 'Pakistan',
    current: true,
    bullets: [
      'Preparation and processing of crew expenses, invoices, and payments.',
      'Maintaining petty cash and daily cash records at seismic crew.',
      'Processing vendor invoices and employee expense claims in accordance with company policies.',
      'Verification of vendor bills, fuel bills, service invoices, and supporting documents.',
      'Data entry and financial transaction processing in SAP/ERP systems.',
      'Maintaining accurate financial records in SAP and Microsoft Excel.',
      'Assisting in monthly, quarterly, half year and annual closing activities and budget monitoring.',
      'Coordination with vendors, crew departments, and head office finance teams.',
      'Maintaining cash books, expense registers, and financial documentation.',
      'Assisting in audit requirements by providing supporting financial records and reports.'
    ]
  },
  {
    id: 'exp-rawal',
    role: 'Account Officer',
    company: 'Rawal Poultry Feed Pvt Ltd.',
    period: '11/2025 – 06/2026',
    location: 'Rawalpindi, Pakistan',
    bullets: [
      'Stock verification of macro, micro, and feed materials.',
      'Maintaining production reports using Excel.',
      'Overseeing factory sales with invoice verification and creation.',
      'Creating sales invoices for godown sales.'
    ]
  },
  {
    id: 'exp-genome',
    role: 'Account Assistant',
    company: 'Genome Pharmaceuticals Pvt Ltd.',
    period: '08/2025 – 10/2025',
    location: 'Rawalpindi, Pakistan',
    bullets: [
      'Maintaining bank payment records in Excel and updating them in ERP.',
      'Creating Bank Payment Vouchers.',
      'Creating Cash Payment Vouchers.',
      'Managing accounts payable, including vendor payments and reconciliations.',
      'Processing invoices, including verification and record maintenance.',
      'Conducting monthly bank reconciliations to ensure accurate financial records.'
    ]
  },
  {
    id: 'exp-eback',
    role: 'Bookkeeper',
    company: 'E-Back Office Services (Client: Radiant Distribution Pepsi)',
    period: '05/2025 – 08/2025',
    location: 'Rawalpindi, Pakistan',
    bullets: [
      'Managed comprehensive accounting tasks using QuickBooks, ensuring smooth accurate financial operations.',
      'Efficiently processed vendor bills, performed vendor ledger reconciliation, and managed accounts payable (A/P) and accounts receivable (A/R).',
      'Accurately managed sales invoices and processed payment receipts, making sure everything aligned perfectly with the corresponding transactions.'
    ]
  },
  {
    id: 'exp-ogdcl-2024',
    role: 'Internee',
    company: 'Oil & Gas Development Company Limited (OGDCL)',
    period: '04/2024 – 09/2024',
    location: 'Islamabad, Pakistan',
    bullets: [
      'Retiring of company assets.',
      'Conducting comprehensive valuations of assets for buyback purposes.',
      'Performed condemnation valuations, assessing and documenting unfit assets.',
      'Processed payments for lubricants and PSO services, ensuring timely and accurate financial transactions within the organization.',
      'Accurate final settlement and timely retirement payments.'
    ]
  },
  {
    id: 'exp-ogdcl-2022',
    role: 'Internee',
    company: 'Oil & Gas Development Company Limited (OGDCL)',
    period: '08/2022 – 09/2022',
    location: 'Islamabad, Pakistan',
    bullets: [
      'Retiring of company assets.',
      'Conducting comprehensive valuations of assets for buyback purposes and efficient asset utilization.',
      'Accurate final settlement and timely retirement payments.'
    ]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'edu-bba',
    institution: 'Bahauddin Zakariya University',
    degree: "BBA Hon's (Finance)",
    period: '09/2019 – 07/2023',
    location: 'Multan, Pakistan'
  }
];

export const CORE_SKILLS: string[] = [
  'Microsoft Office',
  'SAP S/4HANA',
  'QuickBooks Desktop',
  'EccountBook ERP',
  'Orbit ERP'
];

export const SKILL_GROUPS_DATA: SkillGroup[] = [
  {
    id: 'sk-software',
    label: 'Software & ERP Systems',
    items: [
      'Microsoft Office',
      'SAP S/4HANA',
      'QuickBooks Desktop',
      'EccountBook ERP',
      'Orbit ERP'
    ]
  },
  {
    id: 'sk-accounting',
    label: 'Core Finance & Accounting',
    items: [
      'SAP/ERP Financial Entries',
      'Petty Cash & Cash Books',
      'Closing & Budget Monitoring',
      'Audit Support & Documentation',
      'Accounts Payable (A/P) & Receivable (A/R)',
      'Bank & Cash Payment Vouchers',
      'Monthly Bank Reconciliation',
      'Asset & Condemnation Valuation'
    ]
  }
];

export const LANGUAGES_DATA: string[] = ['Urdu', 'English'];

export const COURSES_DATA: CourseItem[] = [
  {
    id: 'course-it',
    title: 'Basic IT Literacy Course',
    duration: 'Three-month duration'
  }
];
