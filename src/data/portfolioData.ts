import {
  CvProjectItem,
  EducationItem,
  ExperienceItem,
  FaqItem,
  PackageTier,
  Project,
  ServiceItem,
  TechnicalSkillGroup,
  Testimonial
} from '../types';

export const PERSONAL_INFO = {
  name: "Rabia Siddique",
  shortName: "Rabia Siddique",
  monogram: "RS",
  avatar: "/images/rabia-profile.jpg",
  cvPdfUrl: "/cv/Rabia-Siddique-CV.pdf",
  cvFileName: "Rabia-Siddique-CV.pdf",
  role: "Web & Digital Marketing Specialist — Frontend Developer",
  currentRole: "Web & Digital Marketing Specialist",
  currentCompany: "Time Tech Software / Macmark Real Estate & Marketing",
  currentPeriod: "Sep 2024 – Present",
  experienceYears: "1.5+",
  tagline: "Building High-Performance Custom Web Applications & Scaling Brands with Meta Ads and Viral Content.",
  bio: "Dual-skilled professional with hands-on experience in both social media management and frontend development. Proficient in creating engaging content, managing multiple platforms, designing graphics, and building responsive web applications using React, Node.js, and MongoDB.",
  location: "Islamabad, Pakistan (Remote & Freelance Worldwide)",
  status: "Available for Freelancing Projects & Remote Contracts",
  timezone: "PKT (UTC +5)",
  email: "rabiasiddique.dev@gmail.com",
  phone: "03279605058",
  phoneFormatted: "+92 327 9605058",
  whatsapp: "https://wa.me/923279605058",
  vercel: "https://vercel.com/rabiasiddiques-projects",
  github: "https://github.com/rabiasiddique-dev",
  linkedin: "https://www.linkedin.com/in/rabia-siddique/",
  facebook: "https://www.facebook.com/profile.php?id=61580017799095",
  stats: [
    { label: "Years Experience", value: "1.5+", highlight: "Custom Dev" },
    { label: "Live Deployments", value: "10+", highlight: "Production Apps" },
    { label: "Ad Spend Managed", value: "$40K+", highlight: "Meta Ads" },
    { label: "Client Retention", value: "99%", highlight: "High Trust" }
  ]
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "fullstack-dev",
    title: "Full-Stack Custom Web Development",
    category: "Engineering",
    badge: "1.5+ Years Experience",
    icon: "Code2",
    description: "Developing custom, responsive, and scalable web applications tailored to your business workflow — clean architecture, reliable APIs, and effortless user experiences.",
    highlights: [
      "Custom React & Next.js Web Applications",
      "Scalable REST APIs with Node.js & Express",
      "Database Architecture (MongoDB, PostgreSQL, MySQL)",
      "Authentication, Stripe / Payment Gateways & Integrations",
      "Speed Optimization, SEO & Responsive Layouts"
    ],
    deliverables: [
      "Clean, Documented Production Source Code",
      "Live Cloud Deployment (Vercel / Custom Domains)",
      "Cross-Device Mobile & Desktop Compatibility",
      "Dedicated Post-Launch Technical Support"
    ]
  },
  {
    id: "meta-ads",
    title: "Meta Ads & Paid Growth Marketing",
    category: "Paid Acquisition",
    badge: "High ROAS Campaigns",
    icon: "TrendingUp",
    description: "Data-driven advertising across Facebook and Instagram. Building targeted conversion funnels, custom retargeting audiences, and accurate pixel tracking to scale revenue.",
    highlights: [
      "Audience Research & Competitor Ad Analysis",
      "Meta Pixel, Conversions API (CAPI) & Event Tracking",
      "A/B Split Testing for Creatives, Hooks & Copy",
      "Warm & Abandoned-Cart Retargeting Funnels",
      "Weekly Performance Reporting & ROAS Scaling"
    ],
    deliverables: [
      "Complete Meta Ads Campaign Architecture",
      "Conversion-Focused Ad Copy & Creative Direction",
      "Transparent ROAS & Spend Analytics Reports",
      "Ongoing Bid & Budget Optimization"
    ]
  },
  {
    id: "social-management",
    title: "Social Media Page & Client Management",
    category: "Brand & Clients",
    badge: "Client Stewardship",
    icon: "Users2",
    description: "Complete day-to-day management of social media pages, customer inquiries, and client accounts — keeping brands responsive, consistent, and deeply trusted.",
    highlights: [
      "Strategic Content Calendars & Consistent Posting",
      "Active Community Engagement & DM Lead Handling",
      "Professional Brand Voice & Page Aesthetics",
      "Client Onboarding, Sprint Updates & Relationship Care",
      "Customer Support & Query Resolution Workflows"
    ],
    deliverables: [
      "Monthly Content Schedules & Visual Grid Plans",
      "Engagement, Reach & Lead Growth Summaries",
      "Prompt Client Handling & Dedicated SLA"
    ]
  },
  {
    id: "creative-editing",
    title: "Creative Visuals & Video Editing (Canva / CapCut)",
    category: "Creative Studio",
    badge: "Scroll-Stopping Content",
    icon: "Sparkles",
    description: "Cohesive Canva graphic design and high-retention CapCut short-form video editing crafted to capture attention in the first three seconds and boost click-through rates.",
    highlights: [
      "Branded Canva Carousels, Ad Creatives & Banners",
      "CapCut High-Retention Reels, TikToks & Shorts",
      "Dynamic Captions, Sound Design, Pacing & Transitions",
      "Consistent Brand Kits (Typography, Colors & Templates)",
      "Visual Storytelling Built for Organic & Paid Reach"
    ],
    deliverables: [
      "Ready-to-Publish HD Vertical Video Reels",
      "Editable Canva Brand Templates & Post Kits",
      "High-Resolution Marketing & Ad Assets"
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-appsgrid",
    title: "AppsGrid — Unified AI Model API Platform",
    tagline: "One API gateway for OpenAI, Anthropic, Google, and ElevenLabs with USD & PKR billing.",
    description: "Built a developer-focused unified AI API platform offering a single key and single balance across text, image, video, and voice AI models, complete with interactive SDK code previews, pricing calculators, and PKR payment support.",
    challenge: "Developers in South Asia & globally had to juggle separate API keys, billing dashboards, and USD-only cards across OpenAI, Anthropic, and ElevenLabs.",
    solution: "Architected a unified gateway UI with an interactive multi-language SDK playground, transparent token calculator, and dual USD/PKR checkout flows.",
    category: "web",
    categoryLabel: "SaaS & AI Platform",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "REST API", "Payments"],
    metrics: "18+ AI Models • USD & PKR Billing",
    featured: true,
    image: "/images/projects/appsgrid.jpg",
    liveUrl: "https://dev.appsgrid.co/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Unified API Portal", "Interactive Code Playground", "Multi-Currency Pricing", "Model Directory"],
    beforeAfter: [
      { label: "API Integration Time", before: "3-5 Days", after: "< 15 Mins" },
      { label: "Payment Coverage", before: "USD Only", after: "USD + PKR" },
      { label: "Page Load Speed", before: "2.8s", after: "0.7s LCP" }
    ]
  },
  {
    id: "proj-volcanos",
    title: "Volcanos — Luxury Direct E-Commerce Mall",
    tagline: "High-end runway fashion marketplace featuring 11 luxury maisons & VIP concierge.",
    description: "Designed and engineered a multi-house luxury fashion e-commerce platform with category filtering across 11 designer houses, PKR/multi-currency switcher, search bar, member discount vouchers, shopping bag, orders portal, and WhatsApp VIP concierge.",
    challenge: "High-ticket luxury shoppers expect editorial visual polish paired with effortless multi-brand filtering and instant concierge assistance.",
    solution: "Built a bespoke luxury storefront with live 11-maison search filtering, multi-currency switcher, voucher checkout, and 1-click WhatsApp VIP concierge.",
    category: "ecommerce",
    categoryLabel: "Luxury E-Commerce",
    tags: ["React", "Next.js", "Tailwind CSS", "E-Commerce", "WhatsApp API"],
    metrics: "11 Luxury Houses • 64+ Runway Pieces",
    featured: true,
    image: "/images/projects/volcanos.jpg",
    liveUrl: "https://volcanos-olive.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Custom Luxury Storefront", "Multi-Maison Search & Filter", "Voucher & Cart Flow", "VIP Concierge Integration"],
    beforeAfter: [
      { label: "Browse-to-Cart Rate", before: "1.9%", after: "4.8%" },
      { label: "VIP Inquiries", before: "Manual DM", after: "1-Click WhatsApp" },
      { label: "Catalog Filtering", before: "Static Grid", after: "11-Maison Live Filter" }
    ]
  },
  {
    id: "proj-quickbite",
    title: "QuickBite Pro — Food Ordering & Kitchen App",
    tagline: "Modern food ordering platform with live meal tracking and kitchen management dashboard.",
    description: "Developed an end-to-end food ordering web application crafted with modern glassmorphism UI, interactive menu browsing, shopping cart, delivery tracking timeline, and a dedicated kitchen operations dashboard.",
    category: "ecommerce",
    categoryLabel: "Food Tech & Web App",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Cart State"],
    metrics: "25–30 Min Live Tracking • Kitchen Portal",
    featured: true,
    image: "/images/projects/quickbite.jpg",
    liveUrl: "https://quick-bite-pro-food-ordering-web-ap-three.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Interactive Food Menu", "Live Delivery Timeline", "Kitchen Dashboard", "Responsive Mobile UI"]
  },
  {
    id: "proj-kalaam",
    title: "Kalaam — Privacy-Focused Meeting Platform",
    tagline: "Digital sovereignty video conferencing solution tailored for institutions & universities.",
    description: "Built the web platform for Kalaam, a privacy-focused enterprise video conferencing product hosted locally at COMSATS for universities, businesses, and public authorities, featuring role-specific solutions, pricing tiers, and interactive video showcase.",
    category: "web",
    categoryLabel: "Enterprise Web App",
    tags: ["React", "Next.js", "Tailwind CSS", "Video UI", "Responsive"],
    metrics: "Institutional Security • Multi-Tier SaaS",
    featured: true,
    image: "/images/projects/kalaam.jpg",
    liveUrl: "https://kalaam-one.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Enterprise Landing System", "Sector Solution Pages", "Pricing & Auth Flows", "Embedded Intro Media"]
  },
  {
    id: "proj-brm",
    title: "Blessing Marketing & Real Estate (BRM)",
    tagline: "Strategic real estate marketing & consultancy web platform with direct lead funnels.",
    description: "Created a luxury corporate website for Blessing Marketing & Real Estate showcasing real estate projects, marketing consultancy services, media insights, and integrated WhatsApp/consultation CTAs for instant client conversion.",
    category: "growth",
    categoryLabel: "Real Estate & Marketing",
    tags: ["React", "Tailwind CSS", "Lead Generation", "WhatsApp CTA", "SEO"],
    metrics: "High-Intent Lead Funnel • Direct WhatsApp",
    featured: true,
    image: "/images/projects/brm.jpg",
    liveUrl: "https://brm-mu.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Corporate Brand Website", "Project Showcase Portal", "Lead Capture & WhatsApp", "Mobile Optimization"]
  },
  {
    id: "proj-sascan",
    title: "SAS-CAN — HVAC Services & Thermal Engineering",
    tagline: "Enterprise industrial website for next-gen applied air quality and chiller solutions.",
    description: "Engineered a comprehensive corporate portal for SAS-CAN HVAC Services & Solutions featuring multi-level mega navigation (Products, Industry Solutions, Resources, Parts, Decarbonization), 24/7 emergency hotline banner, and local rep finder.",
    category: "web",
    categoryLabel: "Industrial Enterprise",
    tags: ["React", "TypeScript", "Tailwind CSS", "Mega Menu", "Corporate UI"],
    metrics: "24/7 Support Portal • Multi-Division UI",
    featured: false,
    image: "/images/projects/sas-can.jpg",
    liveUrl: "https://sas-can-services.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Industrial Portal UI", "Product & Parts Navigation", "Rep Locator CTA", "Compliance & Cookie UX"]
  },
  {
    id: "proj-aquarius",
    title: "Aquarius International — Global Rail Infrastructure",
    tagline: "Corporate engineering platform for high-speed passenger corridors & rail diagnostics.",
    description: "Built an authoritative international infrastructure website for Aquarius International highlighting rail engineering solutions, sustainability initiatives, global technology diagnostics, and project showcases with multi-language readiness.",
    category: "web",
    categoryLabel: "Global Infrastructure",
    tags: ["React", "Next.js", "Tailwind CSS", "Enterprise UI", "Vercel"],
    metrics: "Global Engineering • Multi-Section Architecture",
    featured: false,
    image: "/images/projects/aquarius.jpg",
    liveUrl: "https://aquarius-international01.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["International Corporate Site", "Solutions & Industries Hub", "Sustainability & Careers", "Fast Vercel Edge Deploy"]
  },
  {
    id: "proj-sentinelsys",
    title: "SentinelSys — Security & Privacy Solutions",
    tagline: "Cyber-privacy product site with interactive visuals, FAQs, and security services.",
    description: "Designed and built SentinelSys, a specialized mobile security and anti-tracking solutions web platform featuring bold conversion hooks, 3D visual elements, security features breakdown, blogs, and direct inquiry chat.",
    category: "web",
    categoryLabel: "Cybersecurity Web",
    tags: ["React", "Tailwind CSS", "Framer Motion", "3D Visuals", "Conversion UI"],
    metrics: "Security Product UX • Interactive Chat",
    featured: false,
    image: "/images/projects/sentinelsys.jpg",
    liveUrl: "https://sentinal-system.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Security Product Showcase", "Interactive Feature Sections", "FAQ & Blog Architecture", "Live Chat Integration"]
  },
  {
    id: "proj-novatech",
    title: "NovaTech — Next-Gen Electronics E-Commerce",
    tagline: "Modern consumer tech storefront with live cart badge, deals, and dark/light toggle.",
    description: "Built an ultra-clean consumer electronics online store showcasing curated laptops, smart devices, and gear with interactive product filtering, shopping cart counter, theme switcher, and product review sections.",
    category: "ecommerce",
    categoryLabel: "Tech E-Commerce",
    tags: ["React", "Tailwind CSS", "Cart System", "Theme Toggle", "Responsive"],
    metrics: "Live Cart & Search • Dark/Light Mode",
    featured: false,
    image: "/images/projects/novatech.jpg",
    liveUrl: "https://nova-tech-xyfu.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Electronics Storefront", "Interactive Cart & Search", "Category & Deals Pages", "Theme Switcher"]
  },
  {
    id: "proj-portfolio-v1",
    title: "Rabia Siddique — Developer Portfolio v1",
    tagline: "Personal frontend developer showcase featuring downloadable CV & client trust metrics.",
    description: "Previous edition of my personal portfolio highlighting frontend engineering, SEO-optimized web builds, interactive typing effects, downloadable CV access, and international client trust indicators.",
    category: "web",
    categoryLabel: "Personal Brand",
    tags: ["React", "Tailwind CSS", "Framer Motion", "SEO", "Vercel"],
    metrics: "100% Response Rate • 10+ Clients",
    featured: false,
    image: "/images/projects/rabia-prev.jpg",
    liveUrl: "https://rabiasiddiques.vercel.app/",
    githubUrl: "https://github.com/rabiasiddique-dev",
    deliverables: ["Personal Brand UI", "Interactive Role Cycler", "Downloadable CV Flow", "Vercel Production Deploy"]
  },
  {
    id: "proj-meta-ads",
    title: "Meta Ads & Social Page Growth Funnels",
    tagline: "Full-funnel Facebook & Instagram advertising, page stewardship & client handling.",
    description: "Orchestrated data-driven Meta Ads campaigns, Pixel & CAPI conversion tracking, DM lead funnels, and active Facebook/Instagram page management delivering consistent 4.6x average ROAS and responsive customer handling.",
    challenge: "Rising Meta CPMs and broken browser-only pixel tracking caused wasted ad spend and slow manual DM follow-ups.",
    solution: "Implemented server-side Conversions API (CAPI), high-hook creative testing, warm retargeting funnels, and <15 minute DM lead qualification.",
    category: "growth",
    categoryLabel: "Meta Ads & Social",
    tags: ["Meta Ads Manager", "Pixel & CAPI", "Page Management", "Client Handling"],
    metrics: "4.6x Avg ROAS • $40K+ Ad Spend",
    featured: true,
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80",
    liveUrl: "https://www.facebook.com/profile.php?id=61580017799095",
    deliverables: ["Campaign & Funnel Setup", "Audience Retargeting", "Daily Page & DM Handling", "ROAS Optimization"],
    beforeAfter: [
      { label: "Return on Ad Spend", before: "1.4x ROAS", after: "4.6x ROAS" },
      { label: "Cost Per Lead", before: "$6.80", after: "$1.95" },
      { label: "DM Response Time", before: "4+ Hours", after: "< 15 Mins" }
    ]
  },
  {
    id: "proj-creative-studio",
    title: "Canva Brand Kits & CapCut Viral Reels",
    tagline: "Scroll-stopping short-form video edits and cohesive Canva ad creatives.",
    description: "Produced high-retention Reels, TikToks, and promotional video ads in CapCut Pro alongside branded Canva carousels, banners, and ad creative templates engineered to boost organic reach and ad CTR.",
    challenge: "Static brand posts were losing feed attention within the first 2 seconds, hurting both organic reach and paid ad click-through rates.",
    solution: "Engineered kinetic 3-second CapCut video hooks, rhythmic sound design, bold subtitles, and cohesive Canva brand carousel kits.",
    reelPreview: {
      hookTitle: "3-Second Pattern-Interrupt Ad Hook",
      duration: "00:28s",
      watchRetention: "68% Avg Retention",
      format: "9:16 Vertical Reel • CapCut Pro + Canva",
    },
    category: "growth",
    categoryLabel: "Canva & CapCut",
    tags: ["CapCut Pro", "Canva Pro", "Short-Form Reels", "Ad Creatives"],
    metrics: "850K+ Views • 68% Avg Watch Time",
    featured: false,
    image: "/images/studio/creative-studio.jpg",
    liveUrl: "https://www.facebook.com/profile.php?id=61580017799095",
    deliverables: ["High-Retention Video Reels", "Canva Master Templates", "Ad Creative Hooks", "Brand Visual Consistency"],
    beforeAfter: [
      { label: "3-Sec Hook Retention", before: "24%", after: "68%" },
      { label: "Ad Click-Through Rate", before: "0.9%", after: "3.4% CTR" },
      { label: "Monthly Reel Reach", before: "12K Views", after: "850K+ Views" }
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    clientName: "David Harrison",
    role: "Founder & CEO",
    company: "OmniTech Solutions (UK)",
    content: "Rabia is an absolute powerhouse! She delivered our custom full-stack web application ahead of schedule with spotless execution and also guided us on user conversion tracking.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    projectType: "Custom Web App",
    rating: 5
  },
  {
    id: "test-2",
    clientName: "Sarah Al-Mansoor",
    role: "Marketing Director",
    company: "Velvet Bloom Cosmetics",
    content: "Our Meta Ads went from struggling to generating a consistent 4.2x ROAS within four weeks. Her combination of CapCut reels, Canva creatives, and sharp audience targeting made all the difference.",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    projectType: "Meta Ads & Creative",
    rating: 5
  },
  {
    id: "test-3",
    clientName: "Hamza Malik",
    role: "Managing Director",
    company: "Apex Real Estate",
    content: "Exceptional client handling and communication. Every milestone had clear updates, customer queries were managed promptly, and our custom portal runs seamlessly.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    projectType: "Custom Portal & Management",
    rating: 5
  }
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "Understanding your business goals, audience, technical scope, and growth targets to craft a clear execution plan."
  },
  {
    step: "02",
    title: "Custom Build & Visual Craft",
    description: "Developing your custom web application while creating conversion-focused Canva designs, CapCut reels, or ad funnels."
  },
  {
    step: "03",
    title: "Quality & Tracking Setup",
    description: "Thorough responsiveness checks, speed tuning, Meta Pixel / CAPI verification, and seamless user journey audits."
  },
  {
    step: "04",
    title: "Launch, Scale & Client Care",
    description: "Smooth production launch, data-driven campaign optimization, active page management, and dedicated client support."
  }
];

export const PACKAGES_DATA: PackageTier[] = [
  {
    id: "pkg-launch",
    name: "Launch & Custom Web MVP",
    tagline: "Ideal for startups & businesses needing a fast, high-converting website or web app.",
    price: "$450+",
    billingCycle: "Per Project",
    badge: "Custom Build",
    serviceMatch: "Full-Stack Custom Web Development",
    budgetMatch: "$500 - $1,500",
    features: [
      "Custom React / Next.js & Tailwind CSS UI",
      "Responsive Mobile-First Architecture",
      "Contact, WhatsApp & Lead Capture Integrations",
      "On-Page SEO, Speed Tuning & Vercel Deploy",
      "14 Days Post-Launch Support"
    ],
    ctaText: "Book Web Build"
  },
  {
    id: "pkg-growth",
    name: "Meta Ads & Creative Growth",
    tagline: "Built for brands ready to scale leads & e-commerce sales with high-ROAS creatives.",
    price: "$650",
    billingCycle: "Per Month",
    badge: "Most Popular",
    popular: true,
    serviceMatch: "Meta Ads & Growth Marketing",
    budgetMatch: "$500 - $1,500",
    features: [
      "Full-Funnel Facebook & Instagram Ad Campaigns",
      "Meta Pixel, Conversions API (CAPI) & Retargeting",
      "8–12 CapCut Reels + Canva Ad Creative Variations",
      "Active Social Page & DM Inbox Lead Handling",
      "Weekly ROAS Analytics & Strategy Calls"
    ],
    ctaText: "Scale My Brand"
  },
  {
    id: "pkg-partner",
    name: "360° Full-Stack + Growth Partner",
    tagline: "End-to-end engineering, branding, paid acquisition, and dedicated client stewardship.",
    price: "$1,500+",
    billingCycle: "Milestone / Retainer",
    badge: "Complete Suite",
    serviceMatch: "All-in-One Web + Growth Package",
    budgetMatch: "$1,500 - $3,000",
    features: [
      "Custom Full-Stack Web App / Storefront + APIs",
      "Payment Gateway, Auth & Admin Dashboards",
      "Complete Meta Ads Funnel + Daily Bid Scaling",
      "Monthly Canva Brand Kit & CapCut Video Pack",
      "Priority WhatsApp & Dedicated Sprint Updates"
    ],
    ctaText: "Request 360° Proposal"
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-1",
    category: "Development",
    question: "How long does a custom full-stack website or web app take to build?",
    answer: "A high-converting landing page or brand website typically takes 5–10 days. Full-stack web applications, SaaS portals, or custom e-commerce storefronts with backend APIs and payment integrations take 2–4 weeks depending on scope, with clear milestone demos every few days."
  },
  {
    id: "faq-2",
    category: "Meta Ads",
    question: "What minimum ad budget do you recommend for Meta Ads campaigns?",
    answer: "For testing winning creatives and audiences effectively, I recommend starting with at least $300–$500/month in ad spend (or PKR equivalent) alongside proper Meta Pixel & CAPI tracking. Once winning ad sets hit profitable ROAS, we scale budgets systematically."
  },
  {
    id: "faq-3",
    category: "Creative Studio",
    question: "Do you handle both the ad creatives (Canva / CapCut) and the ad campaigns?",
    answer: "Yes! That is my core advantage — instead of hiring separate video editors, designers, and media buyers, I produce scroll-stopping CapCut Reels, branded Canva ad visuals, and run the Meta Ads A/B tests directly so creative performance and campaign data stay tightly aligned."
  },
  {
    id: "faq-4",
    category: "Ownership",
    question: "Will I get full ownership of my source code, domains, and ad accounts?",
    answer: "100% yes. Every line of production source code is pushed to your GitHub / deployed to your Vercel or custom hosting, and all Meta Business Manager, Pixel, and Canva brand assets remain completely under your ownership."
  },
  {
    id: "faq-5",
    category: "Management",
    question: "How does your Social Media & Client Management workflow work?",
    answer: "I manage your content calendar, publish posts/Reels consistently, respond promptly to customer comments and DMs (under 15 minutes during active hours), qualify incoming leads, and share transparent weekly performance summaries."
  },
  {
    id: "faq-6",
    category: "Process",
    question: "How do we get started and what are the payment milestones?",
    answer: "Simply click 'Let’s Collaborate' or message me on WhatsApp with your goals. After a quick discovery chat, you receive a clear scope, timeline, and milestone plan (typically 50% kickoff, 50% upon delivery for custom dev, or monthly retainer for growth)."
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-current",
    role: "Web & Digital Marketing Specialist",
    company: "Time Tech Software / Macmark Real Estate & Marketing",
    period: "Sep 2024 – Present",
    location: "Islamabad, Pakistan",
    current: true,
    bullets: [
      "Running and optimizing Meta Ads campaigns to drive lead generation and brand awareness.",
      "Managing and handling social media pages, creating content, and engaging with the online community.",
      "Developing and maintaining responsive websites, ensuring smooth functionality and UI/UX.",
      "Handling various IT-related tasks, troubleshooting, and providing technical support as required."
    ]
  },
  {
    id: "exp-intern",
    role: "Frontend Developer Intern",
    company: "Khas Tech Solutions",
    period: "Nov 2025 – May 2026",
    location: "Islamabad, Pakistan",
    bullets: [
      "Developed Appgrid (SaaS AI tools platform) with polished UI/UX.",
      "Deployed projects on Vercel with zero-downtime releases via GitHub.",
      "Used AI tools (ChatGPT, Copilot) to speed debugging and code review."
    ]
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "edu-bsit",
    institution: "Bahauddin Zakariya University",
    degree: "B.Sc. Information Technology (BSIT) – CGPA: 3.48 / 4.0",
    period: "Sep 2021 – Jul 2025",
    location: "Multan, Pakistan"
  },
  {
    id: "edu-tevta",
    institution: "PBTE / TEVTA",
    degree: "6 Months Certificate in Computer Applications",
    period: "Sep 2019 – Feb 2020"
  }
];

export const TECHNICAL_SKILLS_DATA: TechnicalSkillGroup[] = [
  {
    id: "sk-frontend",
    label: "Frontend",
    items: ["React", "HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS", "Responsive UI/UX Design"]
  },
  {
    id: "sk-backend",
    label: "Backend & Databases",
    items: ["Node.js", "Express", "MongoDB", "MS SQL", "REST APIs", "JWT Authentication & RBAC"]
  },
  {
    id: "sk-marketing",
    label: "Marketing & Tools",
    items: ["Meta Ads Manager", "SEO", "Git", "GitHub", "Vercel", "Canva", "CapCut", "InShot"]
  },
  {
    id: "sk-ai",
    label: "AI & Productivity",
    items: ["MS Office", "ChatGPT", "GitHub Copilot (Debugging & Code Review)"]
  }
];

export const CV_SYSTEM_PROJECTS: CvProjectItem[] = [
  {
    id: "cv-elms",
    title: "Employee Leave Management System (FYP)",
    stack: "React • Node.js • MS SQL • JWT",
    description: "Secure HR system with RBAC (Admin/Manager/Employee), leave workflows, approval flows, and history tracking."
  },
  {
    id: "cv-sms",
    title: "Society Management System",
    stack: "React • Node.js • MongoDB • REST APIs",
    description: "Dashboard for blocks, flats, clients, agreements, bookings, expense reports, and real-time notifications."
  },
  {
    id: "cv-khawab",
    title: "Khawab Ghar (Real Estate Website)",
    stack: "React • Node.js • MongoDB",
    description: "Real estate platform featuring advanced property listing, comprehensive search filters, responsive UI/UX, and visit scheduling."
  },
  {
    id: "cv-terracore",
    title: "TerraCoreMinex (Minerals & Mines)",
    stack: "Portfolio Web • Performance & SEO",
    description: "Corporate portfolio website for a minerals and mining company showcasing products, services, and optimized SEO presence.",
    liveUrl: "https://terracoreminex.com"
  }
];
