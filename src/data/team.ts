export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  discipline: "Founder" | "Software" | "IT Infrastructure";
  bio: string;
  email?: string;
  phone?: string;
  githubUrl?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "abdelrahman-seada",
    initials: "AS",
    name: "Abdelrahman Seada",
    role: "Founder · Software & IT Solutions",
    discipline: "Founder",
    bio: "Currently the sole founder and engineer behind Metis, based in Mansoura, Egypt. Handles client discovery, custom software development, IT infrastructure work, and direct ongoing support.",
    email: "abdelrahmanseada7@gmail.com",
    phone: "01550663006",
    githubUrl: "https://github.com/abdelrahmanseada",
  },
];
