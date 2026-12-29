export type ProjectType = "software" | "it";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectResult {
  label: string;
  value: string;
  note: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  type: ProjectType;
  industry: string;
  year: string;
  featured: boolean;
  isPlaceholder?: boolean;
  repoUrl?: string;
  clientPlaceholder: string;
  summary: string;
  tags: string[];
  thumbnail: ProjectImage;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  gallery: ProjectImage[];
  results: ProjectResult[];
}

/**
 * Portfolio projects data file.
 * To add a new project, append a new object matching `ProjectItem` below.
 * The Projects grid, industry filters, featured home cards, next-project links,
 * and sitemap.xml will update automatically.
 */
export const projects: ProjectItem[] = [
  {
    slug: "tawthiq-employee-verification",
    title: "Tawthiq — Employee Identity & QR Verification Platform",
    type: "software",
    industry: "Workforce & Identity",
    year: "2026",
    featured: true,
    isPlaceholder: false,
    repoUrl: "https://github.com/abdelrahmanseada/Tawthiq-project",
    clientPlaceholder: "Independent / Open-Source Build (GitHub)",
    summary:
      "Full-stack platform for managing employee records, printing tamper-resistant CR80 ID cards with vector QR codes, and verifying live status from any smartphone camera.",
    tags: ["Next.js", "PostgreSQL", "Docker", "Security"],
    thumbnail: {
      src: "/images/projects/tawthiq-dashboard.jpg",
      alt: "Tawthiq admin dashboard showing 463 active employees, 463 active cards, 24-hour scan totals, and scans over time chart",
      caption:
        "Tawthiq live dashboard showing workforce count, active cards, and scan activity.",
    },
    overview:
      "Tawthiq is a full-stack workforce identity, ID card printing, and real-time QR verification platform. Administrators manage employees individually or through Excel/CSV bulk imports, issue CR80 ID cards with vector QR codes, and allow anyone to verify an employee’s current status instantly by scanning the card with a standard phone camera—no mobile app or login required.",
    problem:
      "Static printed ID badges cannot reflect revocations, suspensions, or expired contracts once issued, and manual spreadsheet-driven badge production often introduces layout mismatches, duplicates, and exposed employee details during verification.",
    solution:
      "Engineered a single-source CR80 layout engine (85.6 × 54 mm) shared between browser previews and PDF exports, backed by live status resolution at /v/{token}. Public verification pages conceal internal reasons on invalid or suspended cards, while administrators get RBAC, audit trails, scan logs, encrypted tokens, and encrypted backups.",
    features: [
      "Public QR verification at /v/{token} with live status resolution (Valid, Expired, Cancelled, Not valid) and privacy-preserving responses",
      "Single-source CR80 print engine exporting card-printer PDFs, 3 mm bleed print-shop sheets, A4 duplex sheets (8 per page), ZIP archives, and watermarked test prints",
      "Guided 4-step Excel/CSV bulk import with validation preview, duplicate strategies (Skip, Update, Fail), BullMQ/Redis background processing, and atomic batch rollback",
      "Role-Based Access Control (Owner, Admin, Viewer), TOTP 2FA support, scan logs, audit trails, and system health diagnostics",
      "Hardened security including SHA-256 token hashing, AES-256-GCM token encryption at rest, CSP nonces, rate limiting, and HMAC-hashed visitor IPs",
    ],
    stack: [
      "Next.js / React / TypeScript",
      "PostgreSQL 16 & Prisma",
      "Redis 7 & BullMQ",
      "NextAuth / Argon2 / TOTP",
      "pdf-lib / qrcode / ExcelJS",
      "Docker & Cloudflare Tunnel",
      "Vitest & Playwright (+ axe)",
      "next-intl / Tailwind CSS",
    ],
    gallery: [
      {
        src: "/images/projects/tawthiq-dashboard.jpg",
        alt: "Tawthiq dashboard view showing 463 active employees, 463 active cards, 24-hour scans, and scans over time chart",
        caption: "Dashboard overview with live KPI cards and valid/invalid scan activity.",
      },
      {
        src: "/images/projects/tawthiq-employees.jpg",
        alt: "Tawthiq employees directory with search, filters, bulk actions, departments, and card status (employee names blurred)",
        caption: "Employees directory with search, filters, and bulk lifecycle actions (names blurred).",
      },
      {
        src: "/images/projects/tawthiq-cards.png",
        alt: "Tawthiq ID cards screen showing employee selection, front/back print toggles, and PDF download (employee names blurred)",
        caption: "ID cards print screen with front/back options and on-demand PDF export (names blurred).",
      },
      {
        src: "/images/projects/tawthiq-scan-log.jpg",
        alt: "Tawthiq scan log listing valid verification requests with timestamps, token prefixes, and hashed IPs (employee names blurred)",
        caption: "Verification scan log with result badges, token prefixes, and hashed IPs (names blurred).",
      },
      {
        src: "/images/projects/tawthiq-invalid-scans.png",
        alt: "Tawthiq recent invalid scans panel alongside expiring-soon cards status (employee names blurred)",
        caption: "Recent invalid scans monitoring panel on the dashboard (names blurred).",
      },
    ],
    results: [
      {
        label: "Print Formats",
        value: "5",
        note: "CR80, 3 mm bleed, A4 duplex sheet, ZIP archive, and watermarked test print",
      },
      {
        label: "Verification Model",
        value: "Live QR",
        note: "No app required; instant status reflection when cards are revoked or updated",
      },
      {
        label: "Test Coverage Layers",
        value: "3",
        note: "Unit (Vitest), PostgreSQL integration, and Playwright E2E + axe checks",
      },
    ],
  },
  {
    slug: "line-manager-telecom-tracker",
    title: "Line Manager — WE & Vodafone Telecom Tracker",
    type: "software",
    industry: "Telecom Operations",
    year: "2026",
    featured: true,
    isPlaceholder: false,
    repoUrl: "https://github.com/abdelrahmanseada/Line-Manager",
    clientPlaceholder: "Independent / Open-Source Build (GitHub)",
    summary:
      "Local-first bilingual (EN/AR RTL) web app for tracking WE and Vodafone Egypt lines—monitoring quotas, burn rates, renewals, bills, payments, and encrypted portal credentials.",
    tags: ["React 19", "Express", "SQLite", "Playwright"],
    thumbnail: {
      src: "/images/projects/line-manager-analytics.jpg",
      alt: "Line Manager dashboard showing top consumers chart, usage trend graph, and line filter controls",
      caption:
        "Top consumers breakdown, usage trend chart, and line filters in Line Manager.",
    },
    overview:
      "Line Manager is a local-only web application bound strictly to 127.0.0.1 for tracking telecom lines from WE (Telecom Egypt) and Vodafone Egypt. It tracks quota and usage, prepaid credit, postpaid bills, renewals, payment history, and optional portal refreshes in both English and Arabic (RTL) with Africa/Cairo timezone and EGP formatting.",
    problem:
      "Managing multiple internet, landline, mobile, and data lines across WE and Vodafone manually makes it easy to miss quota exhaustion before renewal, overdue bills, or stale balances—while storing portal passwords plainly creates unnecessary security risk.",
    solution:
      "Built a React 19 + Vite frontend served by an Express backend with Node.js 24’s built-in node:sqlite database. Added urgency classification, burn-rate estimation, bilingual SMS/portal paste parsing (including Arabic-Indic digits), Excel export, sanitized backups, CallMeBot WhatsApp alerts, and a memory-only AES-256-GCM credential vault.",
    features: [
      "Dashboard scoped by service type (All, Home internet, Landline, Mobile, Data line) with provider auto-detection (WE / Vodafone) and urgency-sorted Needs Attention queue",
      "Burn-rate estimation and renewal/bill timeline covering the next 30 days, with stale-data safeguards",
      "Smart paste parser extracting usage numbers from English and Arabic provider SMS or portal text, including Arabic-Indic digits",
      "Memory-only credential vault encrypting saved portal passwords with AES-256-GCM (scrypt-derived key), excluded from API responses, exports, and backups",
      "Optional Playwright portal refresh with manual in-app CAPTCHA/OTP prompting (zero bypass), plus Excel (.xlsx) export and sanitized SQLite backup download",
    ],
    stack: [
      "React 19 / Vite",
      "Express / Node.js 24",
      "Built-in node:sqlite",
      "Playwright Automation",
      "AES-256-GCM / scrypt Vault",
      "ExcelJS Exports",
      "CallMeBot WhatsApp Alerts",
      "node:test & Playwright E2E",
    ],
    gallery: [
      {
        src: "/images/projects/line-manager-analytics.jpg",
        alt: "Line Manager dashboard displaying Top consumers quota bars, Usage trend area chart, and search/filter controls",
        caption: "Top consumers bar chart, Usage trend graph, and filterable dashboard controls.",
      },
      {
        src: "/images/projects/line-manager-table.jpg",
        alt: "Line Manager lines table showing WE and Vodafone badges, quota progress bars, renewal countdowns, credit balances, portal status, urgency pills, and quick actions",
        caption: "Lines table with WE & Vodafone badges, burn-rate estimates, urgency status, and quick actions.",
      },
    ],
    results: [
      {
        label: "Supported Providers",
        value: "2",
        note: "WE (Telecom Egypt) and Vodafone Egypt across 4 line types",
      },
      {
        label: "Network Exposure",
        value: "Local-Only",
        note: "Server enforces loopback binding (127.0.0.1) with strict CSP & CSRF checks",
      },
      {
        label: "Languages",
        value: "EN / AR",
        note: "Bilingual interface with full RTL layout and Arabic-Indic digit parsing",
      },
    ],
  },
  {
    slug: "placeholder-network-modernization",
    title: "[IT Placeholder 01] Multi-Floor Office Network Redesign",
    type: "it",
    industry: "Professional Services",
    year: "[YEAR]",
    featured: true,
    isPlaceholder: true,
    clientPlaceholder: "[Client Name Placeholder — Multi-Office Firm]",
    summary:
      "Placeholder IT infrastructure case study covering structured cabling, VLAN segmentation, redundant firewalling, and managed enterprise Wi-Fi.",
    tags: ["Networking", "Cybersecurity", "Placeholder"],
    thumbnail: {
      src: "/images/projects/project-02-cover.svg",
      alt: "Placeholder architectural topology diagram of a segmented multi-floor office network",
      caption: "[Replace with approved rack or floor-plan photo]",
    },
    overview:
      "[PLACEHOLDER OVERVIEW] A full local-area network redesign and installation across multiple office floors, replacing ad-hoc consumer hardware with documented, segmented, centrally managed enterprise equipment.",
    problem:
      "[PLACEHOLDER PROBLEM] Staff experienced frequent call drops, Wi-Fi dead zones, and slow internal file transfers. Guest devices shared the same flat network as company workstations, increasing security exposure.",
    solution:
      "[PLACEHOLDER SOLUTION] Metis completed an RF and cabling survey, rebuilt the main comms rack with labeled patch panels, segmented corporate, voice, guest, and server VLANs, and deployed unified Wi-Fi management.",
    features: [
      "[Feature placeholder] Labeled structured cabling and dressed comms rack",
      "[Feature placeholder] Separate VLANs for staff, guests, VoIP, and servers",
      "[Feature placeholder] Dual-WAN failover firewall configuration",
      "[Feature placeholder] Complete port map and as-built topology handover",
    ],
    stack: [
      "[Equipment placeholder] Managed L2/L3 Switches",
      "[Equipment placeholder] Business Firewall Appliance",
      "[Equipment placeholder] Ceiling-Mounted Wi-Fi Access Points",
      "[Equipment placeholder] Cat6A Structured Cabling & UPS",
    ],
    gallery: [
      {
        src: "/images/projects/project-02-cover.svg",
        alt: "Placeholder multi-floor network topology graphic",
        caption: "[Gallery 01 — Replace with comms rack photo]",
      },
      {
        src: "/images/projects/gallery-detail-b.svg",
        alt: "Placeholder VLAN segmentation diagram",
        caption: "[Gallery 02 — Replace with Wi-Fi coverage heatmap]",
      },
      {
        src: "/images/projects/gallery-detail-a.svg",
        alt: "Placeholder documentation checklist graphic",
        caption: "[Gallery 03 — Replace with floor installation photo]",
      },
    ],
    results: [
      {
        label: "Network Availability",
        value: "[TBD]",
        note: "Placeholder — insert verified uptime record",
      },
      {
        label: "Wi-Fi Coverage",
        value: "[TBD]",
        note: "Placeholder — insert verified survey outcome",
      },
      {
        label: "Support Tickets",
        value: "[TBD]",
        note: "Placeholder — insert verified ticket reduction",
      },
    ],
  },
  {
    slug: "placeholder-server-backup-resilience",
    title: "[IT Placeholder 02] Server Consolidation & Backup Architecture",
    type: "it",
    industry: "Healthcare",
    year: "[YEAR]",
    featured: false,
    isPlaceholder: true,
    clientPlaceholder: "[Client Name Placeholder — Outpatient Clinic Group]",
    summary:
      "Placeholder IT infrastructure case study covering virtualized server consolidation, encrypted off-site backups, and tested recovery procedures.",
    tags: ["Servers", "Cloud & Backup", "Placeholder"],
    thumbnail: {
      src: "/images/projects/project-04-cover.svg",
      alt: "Placeholder schematic showing virtualized servers replicating to encrypted off-site backup storage",
      caption: "[Replace with approved infrastructure photo or diagram]",
    },
    overview:
      "[PLACEHOLDER OVERVIEW] A server consolidation and disaster-recovery initiative replacing aging standalone machines with a virtualized cluster paired with encrypted local and off-site backup replication.",
    problem:
      "[PLACEHOLDER PROBLEM] Critical clinic records sat across several aging servers with inconsistent backup schedules and no documented restore procedure, creating operational and compliance anxiety.",
    solution:
      "[PLACEHOLDER SOLUTION] Metis consolidated workloads onto redundant virtualized hosts, established automated encrypted backups across local and cloud targets, implemented role-based access, and validated recovery drills.",
    features: [
      "[Feature placeholder] Redundant virtualization host cluster with UPS backup",
      "[Feature placeholder] Automated encrypted local and off-site backup jobs",
      "[Feature placeholder] Documented step-by-step disaster recovery runbook",
      "[Feature placeholder] Scheduled patch windows and health alerting",
    ],
    stack: [
      "[Equipment placeholder] Enterprise Rack Servers & RAID Storage",
      "[Equipment placeholder] Hypervisor Virtualization Platform",
      "[Equipment placeholder] NAS Appliance & Off-Site Cloud Vault",
      "[Equipment placeholder] Monitoring & Alerting Agent",
    ],
    gallery: [
      {
        src: "/images/projects/project-04-cover.svg",
        alt: "Placeholder server and backup replication diagram",
        caption: "[Gallery 01 — Replace with server rack photo]",
      },
      {
        src: "/images/projects/gallery-detail-b.svg",
        alt: "Placeholder backup schedule matrix graphic",
        caption: "[Gallery 02 — Replace with backup policy visual]",
      },
      {
        src: "/images/projects/gallery-detail-a.svg",
        alt: "Placeholder recovery verification workflow graphic",
        caption: "[Gallery 03 — Replace with restore drill summary]",
      },
    ],
    results: [
      {
        label: "Recovery Time Objective",
        value: "[TBD]",
        note: "Placeholder — insert verified drill duration",
      },
      {
        label: "Backup Verification",
        value: "[TBD]",
        note: "Placeholder — insert verified test frequency",
      },
      {
        label: "Hardware Footprint",
        value: "[TBD]",
        note: "Placeholder — insert verified consolidation count",
      },
    ],
  },
];

export function getFeaturedProjects(limit = 3): ProjectItem[] {
  return projects.filter((project) => project.featured).slice(0, limit);
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem | undefined {
  if (projects.length <= 1) return undefined;
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}

export function getProjectIndustries(): string[] {
  return Array.from(new Set(projects.map((p) => p.industry))).sort();
}
