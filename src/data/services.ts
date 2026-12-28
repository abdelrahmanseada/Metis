export type ServiceCategory = "software" | "it";

export type ServiceIconName =
  | "globe"
  | "smartphone"
  | "layout-grid"
  | "workflow"
  | "network"
  | "server"
  | "shield-check"
  | "cloud"
  | "headset"
  | "file-check";

export interface ServiceItem {
  slug: string;
  category: ServiceCategory;
  number: string;
  title: string;
  summary: string;
  icon: ServiceIconName;
  problemSolved: string;
  deliverables: string[];
}

export const serviceCategories: Record<
  ServiceCategory,
  {
    id: ServiceCategory;
    label: string;
    eyebrow: string;
    description: string;
  }
> = {
  software: {
    id: "software",
    label: "Software Solutions",
    eyebrow: "01 · Engineering",
    description:
      "Purpose-built applications and connected systems designed around how your team actually works—clean interfaces, maintainable code, and clear ownership.",
  },
  it: {
    id: "it",
    label: "IT Solutions",
    eyebrow: "02 · Infrastructure",
    description:
      "Stable networks, resilient servers, layered security, and responsive ongoing support that keep every office, team member, and workload running smoothly.",
  },
};

export const services: ServiceItem[] = [
  // Software Solutions (4)
  {
    slug: "web-apps",
    category: "software",
    number: "01",
    title: "Web Applications",
    summary:
      "Fast, secure browser-based applications tailored to customer portals, internal dashboards, and operational workflows.",
    icon: "globe",
    problemSolved:
      "Off-the-shelf web tools often force teams into rigid templates, scattered spreadsheets, and slow manual handoffs across departments.",
    deliverables: [
      "Interactive UX prototypes and responsive interface design",
      "Full-stack web application with role-based access control",
      "API layer, database schema, and automated deployment pipeline",
      "Technical documentation and team onboarding walkthrough",
    ],
  },
  {
    slug: "mobile-apps",
    category: "software",
    number: "02",
    title: "Mobile Applications",
    summary:
      "Dependable iOS and Android applications that put field operations, approvals, and customer experiences in users' hands.",
    icon: "smartphone",
    problemSolved:
      "Field staff and customers lose time when critical tasks depend on desktop-only portals, paper forms, or disconnected messaging threads.",
    deliverables: [
      "Mobile UX flows engineered for clarity on small screens",
      "Cross-platform or native app builds with offline-ready patterns",
      "Push notifications, secure authentication, and backend sync",
      "App Store and Google Play submission preparation",
    ],
  },
  {
    slug: "business-management-systems",
    category: "software",
    number: "03",
    title: "Business Management Systems",
    summary:
      "Centralized ERP, CRM, inventory, HR, or operations platforms aligned precisely with your internal rules and reporting needs.",
    icon: "layout-grid",
    problemSolved:
      "Growing organizations outgrow disconnected spreadsheets and siloed tools, making it hard to trust inventory counts, approvals, or financial status.",
    deliverables: [
      "Process mapping and modular system architecture",
      "Core modules covering records, workflows, approvals, and reporting",
      "Data migration scripts from legacy spreadsheets or systems",
      "Audit logging, permissions model, and admin training",
    ],
  },
  {
    slug: "custom-integrations",
    category: "software",
    number: "04",
    title: "Custom Integrations",
    summary:
      "Reliable APIs, middleware, and automation connecting your accounting, logistics, CRM, payment, and internal software.",
    icon: "workflow",
    problemSolved:
      "Re-keying data between systems introduces costly errors, delays reporting, and wastes hours of skilled staff time every week.",
    deliverables: [
      "Integration architecture and data-mapping specification",
      "Fault-tolerant API connectors with retry and error handling",
      "Monitoring alerts for failed syncs and schema changes",
      "Runbook documenting endpoints, credentials, and recovery steps",
    ],
  },

  // IT Solutions (6)
  {
    slug: "network-design-installation",
    category: "it",
    number: "01",
    title: "Network Design & Installation",
    summary:
      "Structured cabling, switching, routing, and enterprise Wi-Fi engineered for coverage, throughput, and clean future expansion.",
    icon: "network",
    problemSolved:
      "Dropouts, dead zones, flat unsegmented networks, and tangled racks disrupt calls, slow file transfers, and turn troubleshooting into guesswork.",
    deliverables: [
      "Site survey, RF heat-mapping, and network topology diagrams",
      "Structured cabling layout, labeled patch panels, and rack dressing",
      "Configured firewalls, VLAN segmentation, switches, and Wi-Fi access points",
      "As-built documentation, port maps, and throughput test results",
    ],
  },
  {
    slug: "server-setup-administration",
    category: "it",
    number: "02",
    title: "Server Setup & Administration",
    summary:
      "On-premises and virtualized server environments built for stability, predictable performance, and straightforward management.",
    icon: "server",
    problemSolved:
      "Aging hardware, ad-hoc configurations, and unpatched servers create single points of failure and unexpected downtime during peak business hours.",
    deliverables: [
      "Capacity planning, virtualization setup, and OS hardening",
      "Identity, directory, storage, and permission configuration",
      "Patch management schedule and health monitoring setup",
      "Administrator runbook covering backups and recovery procedures",
    ],
  },
  {
    slug: "cybersecurity",
    category: "it",
    number: "03",
    title: "Cybersecurity",
    summary:
      "Practical, layered defense across endpoints, networks, identities, and access policies to reduce real-world business risk.",
    icon: "shield-check",
    problemSolved:
      "Weak passwords, exposed services, and unmonitored devices leave organizations vulnerable to ransomware, phishing, and disruptive data breaches.",
    deliverables: [
      "Security posture review and prioritized remediation roadmap",
      "Endpoint protection, firewall policies, MFA, and least-privilege access",
      "Remote-access VPN hardening and basic logging configuration",
      "Incident-response checklist and staff security hygiene brief",
    ],
  },
  {
    slug: "cloud-and-backup",
    category: "it",
    number: "04",
    title: "Cloud & Backup",
    summary:
      "Right-sized cloud hosting, hybrid workloads, and verified off-site backups designed for dependable recovery when failures happen.",
    icon: "cloud",
    problemSolved:
      "Untested backups and unorganized cloud accounts lead to runaway bills, missing files, and prolonged outages after hardware loss or mistakes.",
    deliverables: [
      "Cloud readiness assessment and architecture design",
      "Automated encrypted backup jobs following multi-copy principles",
      "Periodic restore testing to verify recoverability before an emergency",
      "Cost-hygiene baseline and documented recovery objectives",
    ],
  },
  {
    slug: "it-support-help-desk",
    category: "it",
    number: "05",
    title: "IT Support & Help Desk",
    summary:
      "Structured remote and on-site technical support that keeps employees productive when devices, accounts, or systems misbehave.",
    icon: "headset",
    problemSolved:
      "When technical issues interrupt daily work without a clear support channel, teams lose momentum and rely on informal fixes that mask root causes.",
    deliverables: [
      "Defined ticketing intake channel and issue triage workflow",
      "Remote troubleshooting and scheduled on-site technical visits",
      "Device onboarding, software setup, and account lifecycle handling",
      "Periodic issue-trend summary to prevent recurring disruptions",
    ],
  },
  {
    slug: "maintenance-contracts",
    category: "it",
    number: "06",
    title: "Maintenance Contracts",
    summary:
      "Predictable preventive maintenance agreements covering inspections, updates, hardware checks, and priority response terms.",
    icon: "file-check",
    problemSolved:
      "Reactive, break-fix IT spending creates unpredictable costs and allows small hardware or configuration issues to escalate into costly outages.",
    deliverables: [
      "Clear preventive maintenance calendar and scope of covered assets",
      "Scheduled firmware, OS, and security patch windows",
      "Hardware health checks, rack audits, and asset inventory updates",
      "Agreed response targets and written service summary reports",
    ],
  },
];

export function getServicesByCategory(category: ServiceCategory): ServiceItem[] {
  return services.filter((service) => service.category === category);
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}
