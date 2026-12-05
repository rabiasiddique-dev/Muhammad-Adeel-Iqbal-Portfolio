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
  role: 'Account Officer • Accounting & Finance Professional',
  currentRole: 'Account Officer',
  currentCompany: 'Rawal Poultry Feed Pvt Ltd.',
  currentPeriod: '11/2025 – Present',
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
    { label: 'Work Roles', value: '5', highlight: 'Accounting & Finance' },
    { label: 'ERP & Accounting Tools', value: '5', highlight: 'SAP, QuickBooks & ERPs' },
    { label: 'Degree', value: 'BBA (Hons)', highlight: 'Finance • BZU' },
    { label: 'Current Role', value: 'Account Officer', highlight: 'Rawal Poultry Feed' }
  ]
};

export const COMPETENCY_CARDS: CompetencyCard[] = [
  {
    id: 'factory-accounting',
    index: '01',
    label: 'Factory & Sales Accounting',
    title: 'Inventory, Production & Invoicing',
    metric: '11/2025–Now',
    metricSub: 'Rawal Poultry Feed',
    summary:
      'Managing stock verification across macro, micro, and feed materials alongside daily Excel production reports and factory/godown sales invoicing.',
    highlights: [
      'Stock verification of macro, micro & feed materials',
      'Maintaining production reports using Excel',
      'Factory & godown sales invoice verification and creation'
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
      'Hands-on preparation of Bank and Cash Payment Vouchers, vendor bill processing, ledger reconciliations, and monthly bank reconciliations.',
    highlights: [
      'Bank & Cash Payment Vouchers preparation',
      'Vendor payments & ledger reconciliations',
      'Monthly bank reconciliations & ERP updates'
    ]
  },
  {
    id: 'erp-systems',
    index: '03',
    label: 'ERP & Bookkeeping Systems',
    title: 'Multi-Platform Financial Tools',
    metric: '5 Tools',
    metricSub: 'ERP & Office Suite',
    summary:
      'Practical operational command of enterprise and bookkeeping software to maintain accurate general ledgers, receipts, and financial records.',
    highlights: [
      'SAP S/4HANA & QuickBooks Desktop',
      'EccountBook ERP & Orbit ERP',
      'Microsoft Office & Excel reporting'
    ]
  },
  {
    id: 'asset-valuation',
    index: '04',
    label: 'Asset Valuation & Settlement',
    title: 'OGDCL Corporate Finance Internships',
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
    id: 'exp-rawal',
    role: 'Account Officer',
    company: 'Rawal Poultry Feed Pvt Ltd.',
    period: '11/2025 – Present',
    location: 'Rawalpindi, Pakistan',
    current: true,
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
      'Managed comprehensive accounting tasks using QuickBooks, ensuring smooth, accurate financial operations.',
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
    label: 'Accounting & Finance Operations',
    items: [
      'Accounts Payable (A/P)',
      'Accounts Receivable (A/R)',
      'Monthly Bank Reconciliation',
      'Bank & Cash Payment Vouchers',
      'Vendor Ledger Reconciliation',
      'Sales & Godown Invoicing',
      'Stock Verification & Production Reports',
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
