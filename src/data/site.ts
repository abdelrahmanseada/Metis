export interface NavItem {
  label: string;
  href: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  deliverable: string;
}

export const siteConfig = {
  name: "Metis",
  tagline: "Software & IT Solutions",
  description:
    "Metis delivers custom software engineering and reliable IT infrastructure for businesses. Led directly by Abdelrahman Seada from Mansoura, Egypt.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://metis.example",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  contact: {
    owner: "Abdelrahman Seada",
    email: "abdelrahmanseada7@gmail.com",
    emailHref: "mailto:abdelrahmanseada7@gmail.com",
    phone: "01550663006",
    phoneHref: "tel:+201550663006",
    address: "Mansoura, Egypt",
    hours: "Sat–Thu · 9:00 AM – 12:00 AM (Friday off)",
    responseWindow:
      "You speak directly with Abdelrahman Seada during working hours: Saturday to Thursday, 9:00 AM – 12:00 AM (Friday off).",
  },
  social: [
    { label: "GitHub", href: "https://github.com/abdelrahmanseada" },
  ],
  budgetRanges: [
    "Under $10,000 (Placeholder Range)",
    "$10,000 – $25,000 (Placeholder Range)",
    "$25,000 – $50,000 (Placeholder Range)",
    "$50,000 – $100,000 (Placeholder Range)",
    "$100,000+ (Placeholder Range)",
    "Not sure yet — need an estimate",
  ],
  process: [
    {
      number: "01",
      title: "Assess",
      summary:
        "We map your current workflows, software stack, and physical or cloud infrastructure to identify bottlenecks, risks, and high-value opportunities.",
      deliverable: "Discovery notes & technical baseline",
    },
    {
      number: "02",
      title: "Design",
      summary:
        "We architect the solution before writing code or pulling cable—covering data models, interfaces, network topology, security controls, and realistic milestones.",
      deliverable: "Architecture blueprint & project plan",
    },
    {
      number: "03",
      title: "Implement",
      summary:
        "Software is built iteratively and hardware or cloud systems are deployed cleanly, keeping documentation current and disruption to daily operations minimal.",
      deliverable: "Working system & deployment docs",
    },
    {
      number: "04",
      title: "Test",
      summary:
        "Every feature, integration, failover path, and security control is verified against real operating scenarios before launch or cutover.",
      deliverable: "QA checklist & acceptance sign-off",
    },
    {
      number: "05",
      title: "Support",
      summary:
        "After go-live, I remain directly accountable—providing monitoring, patching, help-desk support, maintenance contracts, and ongoing improvements as your business grows.",
      deliverable: "Runbooks, monitoring & support cadence",
    },
  ] satisfies ProcessStep[],
  about: {
    story: [
      "In Greek thought, Metis represents wisdom, foresight, and clever problem-solving—the discipline of thinking clearly before acting decisively. I chose the name because technology works best when it is approached with that same composure.",
      "Too many businesses are forced to split their operations between a software vendor who ignores the network and an IT provider who cannot touch the application layer. Metis brings both disciplines together so systems fit cleanly from the server rack to the user screen.",
      "Based in Mansoura, Egypt, Metis is founded and operated directly by Abdelrahman Seada—meaning every inquiry, architecture decision, implementation, and follow-up goes straight to the person doing the work.",
    ],
    mission:
      "To design, build, and maintain dependable software and IT foundations that remove operational friction and help businesses make sharper decisions.",
  },
} as const;
