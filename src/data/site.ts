export interface ProblemItem {
  id: string;
  before: string;
  after: string;
  beforeIcon: string;
  afterIcon: string;
  benefit: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  whoNeedsIt: string;
  summary: string;
  idealUseCases: string[];
  deliverables: string[];
  icon: string;
}

export interface ConceptProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  demoHref: string;
  previewType: "retail" | "booking" | "automation";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PrinciplePillar {
  title: string;
  description: string;
  icon: string;
}

export interface IndustrySolution {
  id: string;
  label: string;
  headline: string;
  description: string;
  workflows: {
    area: string;
    before: string;
    after: string;
    outcome: string;
  }[];
}

export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  initials: string;
  avatarBg: string;
  github?: string;
  linkedin: string;
}

export const SITE_CONFIG = {
  companyName: "FOUR SILICON",
  shortTagline: "Custom software, modern web apps, and practical automation.",
  email: "hello@foursilicon.com",
  location: "India / Serving Global Clients",
  linkedin: "https://linkedin.com/company/foursilicon",
  github: "https://github.com/foursilicon",
  responseNote:
    "Direct response from our founders within 24 hours. No pushy sales calls.",
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const PROBLEMS_WE_SOLVE: ProblemItem[] = [
  {
    id: "inventory",
    before: "Manual Inventory Tracking",
    after: "Real-time stock & alert system",
    beforeIcon: "ClipboardList",
    afterIcon: "PackageCheck",
    benefit: "Spot low stock before you lose a sale.",
  },
  {
    id: "billing",
    before: "Manual Billing & Invoicing",
    after: "Automated digital billing & tax reports",
    beforeIcon: "FileSpreadsheet",
    afterIcon: "ReceiptText",
    benefit: "Generate accurate invoices in seconds.",
  },
  {
    id: "presence",
    before: "No Online Presence",
    after: "Fast, conversion-ready business website",
    beforeIcon: "GlobeLock",
    afterIcon: "Globe",
    benefit: "Turn visitors into qualified leads 24/7.",
  },
  {
    id: "admin",
    before: "Repetitive Admin Work",
    after: "Automated workflows & notifications",
    beforeIcon: "Repeat",
    afterIcon: "Workflow",
    benefit: "Reclaim hours spent on copy-paste tasks.",
  },
  {
    id: "crm",
    before: "Disorganized Customer Records",
    after: "Centralized custom CRM",
    beforeIcon: "FolderOpen",
    afterIcon: "Users",
    benefit: "Keep every client history in one place.",
  },
  {
    id: "scheduling",
    before: "Manual Appointment Scheduling",
    after: "Self-serve online booking & reminders",
    beforeIcon: "PhoneMissed",
    afterIcon: "CalendarCheck",
    benefit: "Cut back-and-forth calls and no-shows.",
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    whoNeedsIt: "For businesses needing credibility and leads",
    summary:
      "Fast business websites, portals, and web apps built to convert visitors into customers.",
    idealUseCases: [
      "Company websites that clearly explain your value",
      "Client portals for orders, files, and updates",
      "Landing pages built for ad and search traffic",
    ],
    deliverables: [
      "Mobile-first responsive design",
      "Search-ready structure & fast load times",
      "Simple content & inquiry management",
    ],
    icon: "Layout",
  },
  {
    id: "custom-software",
    title: "Custom Software",
    whoNeedsIt: "For teams outgrowing spreadsheets",
    summary:
      "Tailored billing, inventory, and internal tools designed around how your team actually works.",
    idealUseCases: [
      "Multi-store billing and stock dashboards",
      "Custom order tracking and approval tools",
      "Centralized customer and vendor records",
    ],
    deliverables: [
      "Role-based team access",
      "Clean, easy-to-learn screens",
      "Full ownership of your system",
    ],
    icon: "Blocks",
  },
  {
    id: "process-automation",
    title: "Process Automation",
    whoNeedsIt: "For teams tired of manual data entry",
    summary:
      "Connect the tools you already use and eliminate repetitive copy-paste work across teams.",
    idealUseCases: [
      "Auto-syncing web leads to spreadsheets or CRM",
      "Automated invoice creation and payment alerts",
      "Scheduled daily or weekly summary reports",
    ],
    deliverables: [
      "Reliable tool-to-tool integrations",
      "Instant error alerts & activity logs",
      "Zero manual handoffs between apps",
    ],
    icon: "Zap",
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    whoNeedsIt: "For teams wanting practical speed gains",
    summary:
      "Practical AI assistants and smart workflows embedded directly into your daily operations.",
    idealUseCases: [
      "Instant document & invoice data extraction",
      "Smart customer support & booking assistants",
      "Internal search across company manuals and records",
    ],
    deliverables: [
      "Safe, permission-scoped assistant workflows",
      "Human review steps where accuracy matters",
      "Measurable time savings from day one",
    ],
    icon: "Sparkles",
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: "retail-management",
    title: "Retail Management System",
    category: "Operations & Billing",
    summary:
      "Inventory tracking, fast billing, and daily sales analytics built for local retailers.",
    problem:
      "Local shops often rely on paper registers or disconnected spreadsheets, causing stockouts, slow checkout, and messy end-of-day math.",
    solution:
      "A unified counter and back-office app that updates stock automatically on every bill and highlights low-inventory items in real time.",
    features: [
      "Quick counter checkout with instant digital receipts",
      "Live stock counter with automatic low-stock alerts",
      "Daily sales summary and tax-ready totals",
    ],
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    demoHref: "/demos/retail-management",
    previewType: "retail",
  },
  {
    id: "appointment-booking",
    title: "Appointment Booking Platform",
    category: "Scheduling & Client Records",
    summary:
      "Online scheduling, calendar sync, customer records, and automated reminders in one place.",
    problem:
      "Clinics and service businesses lose bookings to missed phone calls and waste hours manually confirming appointments.",
    solution:
      "A self-serve booking portal where clients pick open slots online while staff manage schedules and visit notes from one clean calendar.",
    features: [
      "Self-serve slot selection with instant confirmation",
      "Automated reminder schedule to reduce no-shows",
      "Unified client visit history and notes",
    ],
    techStack: ["Next.js", "TypeScript", "Calendar Sync API", "Tailwind CSS"],
    demoHref: "/demos/appointment-booking",
    previewType: "booking",
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation Engine",
    category: "Operations Automation",
    summary:
      "Automated task routing, instant notifications, and clean data processing pipelines.",
    problem:
      "Growing teams lose leads and delay fulfillment when inquiries sit in inboxes waiting to be copied into trackers and team chats.",
    solution:
      "An automated routing hub that captures incoming requests, assigns the right owner, sends confirmations, and updates reporting live.",
    features: [
      "Instant lead & request capture with zero copy-paste",
      "Rule-based team routing and status alerts",
      "Clear audit log for every automated step",
    ],
    techStack: ["TypeScript", "Webhook Workers", "Queue Engine", "REST APIs"],
    demoHref: "/demos/workflow-automation",
    previewType: "automation",
  },
];

export const HOW_WE_WORK: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description: "Understand your daily bottlenecks and business goals.",
  },
  {
    step: "02",
    title: "Planning",
    description: "Define clear scope, timeline, and fixed milestones.",
  },
  {
    step: "03",
    title: "Development",
    description: "Build and test in transparent weekly sprints.",
  },
  {
    step: "04",
    title: "Deployment",
    description: "Launch smoothly and hand over full documentation.",
  },
  {
    step: "05",
    title: "Ongoing Support",
    description: "Reliable maintenance and upgrades as you grow.",
  },
];

export const PRINCIPLE_PILLARS: PrinciplePillar[] = [
  {
    title: "Direct Founder Access",
    description:
      "Work directly with the founders building your software—no account managers or middlemen.",
    icon: "MessageSquare",
  },
  {
    title: "Clear Scope & Full Ownership",
    description:
      "Transparent milestone delivery and 100% ownership of your code, data, and workflows.",
    icon: "ShieldCheck",
  },
  {
    title: "Built to Maintain",
    description:
      "Clean, practical systems without bloated features or over-engineered complexity.",
    icon: "Layers",
  },
  {
    title: "Honest Timelines & Support",
    description:
      "Realistic schedules upfront and dependable post-launch support when your team needs help.",
    icon: "Clock",
  },
];

export const ENGAGEMENT_OPTIONS = [
  {
    name: "Fixed-Scope Project",
    badge: "For Business Clients",
    summary:
      "Ideal when you have a specific bottleneck, website, or custom tool to launch.",
    points: [
      "Clear upfront scope, milestones, and timeline",
      "Weekly progress demos with the founders",
      "Full code ownership and team handoff training",
    ],
    ctaLabel: "Scope a Project",
  },
  {
    name: "White-Label Agency Partner",
    badge: "For Creative & Marketing Agencies",
    summary:
      "Reliable engineering capacity for agencies delivering client web apps and automations.",
    points: [
      "Seamless collaboration under your agency brand",
      "Predictable sprint delivery and clean documentation",
      "Fast turnaround for client builds and integrations",
    ],
    ctaLabel: "Partner With Us",
  },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: "retail",
    label: "Retail & E-Commerce",
    headline: "Keep stock, billing, and online orders in sync.",
    description:
      "Eliminate manual register reconciliations and stock surprises across physical counters and online storefronts.",
    workflows: [
      {
        area: "Inventory & Reordering",
        before: "Counting shelves manually and discovering stockouts too late.",
        after: "Live stock tracking with automatic low-stock reorder alerts.",
        outcome: "Fewer lost sales and less dead stock.",
      },
      {
        area: "Billing & Tax Reports",
        before: "Slow manual invoices and weekend spreadsheet cleanup.",
        after: "One-click counter billing with daily tax-ready summaries.",
        outcome: "Faster checkout and clean monthly accounting.",
      },
      {
        area: "Storefront & Order Updates",
        before: "Answering phone calls asking where orders are.",
        after: "Fast online catalog with automatic order status alerts.",
        outcome: "Higher conversion with fewer support calls.",
      },
    ],
  },
  {
    id: "startups",
    label: "Startups & SaaS",
    headline: "Launch clean products without engineering bloat.",
    description:
      "Go from validated idea to reliable customer-facing product and internal ops without hiring a large team.",
    workflows: [
      {
        area: "MVP & Product Launch",
        before: "Delayed launches caused by over-built, hard-to-change code.",
        after: "Focused, fast product shipped in clear weekly milestones.",
        outcome: "Reach early users faster and iterate cleanly.",
      },
      {
        area: "Onboarding & Lead Routing",
        before: "Signups sitting untouched across forms and spreadsheets.",
        after: "Automated CRM capture, instant welcome emails, and alerts.",
        outcome: "Zero missed leads during early growth.",
      },
      {
        area: "Internal Admin Portals",
        before: "Engineers interrupted daily for manual database edits.",
        after: "Clean internal dashboards for support and operations.",
        outcome: "Teams move fast without bottlenecks.",
      },
    ],
  },
  {
    id: "services",
    label: "Local Service Businesses & Clinics",
    headline: "Fill your calendar and cut front-desk busywork.",
    description:
      "Replace missed phone calls, paper files, and manual reminders with smooth self-serve scheduling and records.",
    workflows: [
      {
        area: "Appointment Booking",
        before: "Endless phone tag to confirm or reschedule slots.",
        after: "24/7 online booking synced with staff availability.",
        outcome: "More confirmed bookings outside work hours.",
      },
      {
        area: "No-Show Prevention",
        before: "Forgetting to text clients the day before their visit.",
        after: "Automated appointment confirmations and timely reminders.",
        outcome: "Fewer empty slots and wasted staff hours.",
      },
      {
        area: "Client Records & Follow-Ups",
        before: "Scattered paper notes and forgotten follow-up dates.",
        after: "Centralized client history with automated follow-up prompts.",
        outcome: "Higher repeat visits and smoother handoffs.",
      },
    ],
  },
];

export const FOUNDERS: FounderProfile[] = [
  {
    name: "Arjun Verma",
    role: "Co-Founder & Technical Lead",
    bio: "Leads software architecture, full-stack web engineering, and practical AI and workflow automation systems. Focuses on building clean, maintainable tools that solve real bottlenecks without unnecessary complexity.",
    initials: "AV",
    avatarBg: "bg-indigo-600",
    github: "https://github.com/foursilicon",
    linkedin: "https://linkedin.com/in/arjun-verma-foursilicon",
  },
  {
    name: "Kabir Sharma",
    role: "Co-Founder & Business Operations Lead",
    bio: "Leads client discovery, product scoping, and agency partnerships from initial brief through launch. Ensures every project stays anchored to clear timelines, plain-English communication, and measurable business outcomes.",
    initials: "KS",
    avatarBg: "bg-slate-800",
    linkedin: "https://linkedin.com/in/kabir-sharma-foursilicon",
  },
];
