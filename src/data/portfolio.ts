/**
 * Single source of truth for all portfolio content.
 * Edit this file to update text, links, skills, projects, experience,
 * achievements, certificates, and contact details.
 */

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export type TechIconKey =
  | "nodejs"
  | "express"
  | "postgresql"
  | "flask"
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "nextjs"
  | "tailwind"
  | "python"
  | "c"
  | "cplusplus"
  | "java"
  | "git"
  | "github"
  | "framer";

export interface SkillItem {
  name: string;
  iconKey: TechIconKey;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  description: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  type: "work" | "hackathon";
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle?: string;
  detail?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  filePath: string;
}

/** Helper to check whether a link or field has real content. */
export function isProvided(value?: string): value is string {
  return Boolean(
    value &&
      value.trim() !== "" &&
      value.trim() !== "#" &&
      value.trim() !== "[TO BE PROVIDED]"
  );
}

const certificateItems: CertificateItem[] = [
  {
    id: "hult-national-top-8",
    title: "Hult Prize Nepal, National Top 8 Finalist",
    issuer: "Hult Prize Nepal",
    year: "2026",
    filePath: "/certificates/HUlt National.jpg",
  },
  {
    id: "hult-national-participation",
    title: "Hult Prize Nepal, National Participation",
    issuer: "Hult Prize Nepal",
    year: "2026",
    filePath: "/certificates/National Hult participate.jpg",
  },
  {
    id: "national-ai-hackathon",
    title: "National AI Hackathon 2026",
    issuer: "Kodedristi Software Pvt Ltd",
    year: "2026",
    filePath: "/certificates/National AI.jpg",
  },
];

const baseNavItems: NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  ...(certificateItems.length > 0
    ? [{ label: "Certificates", href: "#certificates", id: "certificates" }]
    : []),
  { label: "Contact", href: "#contact", id: "contact" },
];

export const portfolioData = {
  seo: {
    title: "Manish Koirala | Engineering Student & Backend Developer",
    description:
      "Manish Koirala is an Information Technology engineering student at Cosmos College of Management and Technology in Kathmandu, Nepal, focused on backend development with Node.js, Express.js, and PostgreSQL.",
    siteUrl: "https://manishkoirala.vercel.app",
    ogImage: "/images/profile.jpg",
  },

  navItems: baseNavItems,

  hero: {
    greeting: "Hello, I'm",
    name: "Manish Koirala",
    subtitle: "Engineering Student & Backend Developer",
    highlights: ["Backend Development", "Node.js", "PostgreSQL"],
    bio: "I'm an Information Technology engineering student focused on backend development. I like understanding how systems actually work, from database design to the APIs on top of them, using Node.js, Express.js and PostgreSQL.",
    badge: "Hult Prize Nepal 2026 • National Top 8 Finalist",
    cvPath: "/cv/Manish_Koirala_CV.pdf",
    profileImage: "/images/profile.jpg",
    githubUrl: "https://github.com/Manishkoirala15",
  },

  about: {
    heading: "About Me",
    subheading: "A bit about me and what I work on",
    paragraphs: [
      "I'm studying Information Technology engineering at Cosmos College of Management and Technology, affiliated to Pokhara University.",
      "My focus is backend engineering. I'm interested in how a system works underneath: how data is structured, how the database is designed, and how the backend serves it. I work with Node.js, Express.js and PostgreSQL, and I also use React.js and Next.js on the frontend.",
      "In 2026, I was a National Top 8 finalist at the Hult Prize Nepal and won the Hult Prize college round. I also built the ambulance dispatch system for LifeLink at the National AI Hackathon 2026.",
    ],
    infoCard: [
      { label: "Location", value: "Kathmandu, Nepal", icon: "mapPin" as const },
      { label: "Email", value: "koiralamanish286@gmail.com", icon: "mail" as const },
      { label: "Phone", value: "+977 9768945920", icon: "phone" as const },
      {
        label: "Education",
        value: "Information Technology Engineering, Cosmos College (Pokhara University)",
        icon: "graduationCap" as const,
      },
    ],
  },

  skills: {
    heading: "Technical Skills",
    subheading: "Languages, frameworks, and tools I use",
    categories: [
      {
        title: "Backend & Database",
        skills: [
          { name: "Node.js", iconKey: "nodejs" },
          { name: "Express.js", iconKey: "express" },
          { name: "PostgreSQL", iconKey: "postgresql" },
          { name: "Flask", iconKey: "flask" },
        ],
      },
      {
        title: "Frontend",
        skills: [
          { name: "HTML", iconKey: "html" },
          { name: "CSS", iconKey: "css" },
          { name: "JavaScript", iconKey: "javascript" },
          { name: "React.js", iconKey: "react" },
          { name: "Next.js", iconKey: "nextjs" },
          { name: "Tailwind CSS", iconKey: "tailwind" },
        ],
      },
      {
        title: "Languages",
        skills: [
          { name: "Python", iconKey: "python" },
          { name: "C", iconKey: "c" },
          { name: "C++", iconKey: "cplusplus" },
          { name: "Java", iconKey: "java" },
          { name: "JavaScript", iconKey: "javascript" },
        ],
      },
      {
        title: "Tools",
        skills: [
          { name: "Git", iconKey: "git" },
          { name: "GitHub", iconKey: "github" },
        ],
      },
    ] as SkillCategory[],
  },

  projects: {
    heading: "Projects",
    subheading: "Things I've built",
    items: [
      {
        id: "company-assets-tracker",
        title: "Company Assets Tracker",
        year: "2026",
        description:
          "A system for managing company assets and employee records, showing which assets are assigned to which employees. I built the frontend with React.js and Next.js, connected to a Node.js, Express.js and PostgreSQL backend.",
        tech: ["React.js", "Next.js", "JavaScript", "Node.js", "Express.js", "PostgreSQL"],
      },
      {
        id: "lifelink",
        title: "LifeLink",
        year: "2026",
        description:
          "An AI-powered emergency response system for road accidents, built at the National AI Hackathon 2026. I built the ambulance dispatch system with Flask, which sends verified accident reports to available ambulances.",
        tech: ["Python", "Flask", "PostgreSQL"],
      },
      {
        id: "portfolio-website",
        title: "Portfolio Website",
        year: "2026",
        description:
          "My personal portfolio, built with Next.js and Tailwind CSS.",
        tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
      },
    ] as ProjectItem[],
  },

  experience: {
    heading: "Experience",
    subheading: "Work and hackathons",
    timeline: [
      {
        id: "exp-assets-tracker",
        period: "2026",
        title: "Frontend Engineer, Company Assets Tracker",
        organization: "Company Assets Tracker",
        description:
          "Built the user interface and connected it to the Node.js and Express.js backend.",
        type: "work",
      },
      {
        id: "exp-lifelink",
        period: "2026",
        title: "National AI Hackathon 2026, LifeLink",
        organization: "Kodedristi Software Pvt Ltd",
        description:
          "Built the ambulance dispatch system with Flask as part of the team.",
        type: "hackathon",
      },
    ] as ExperienceItem[],
    achievementsHeading: "Achievements",
    achievements: [
      {
        id: "ach-hult-national",
        title: "Hult Prize Nepal 2026, National Top 8 Finalist",
      },
      {
        id: "ach-hult-college",
        title: "Hult Prize 2026, College Round Winner",
      },
      {
        id: "ach-hackathon",
        title:
          "National AI Hackathon 2026: built the ambulance dispatch system for LifeLink",
        detail: "Organizer: Kodedristi Software Pvt Ltd",
      },
    ] as AchievementItem[],
  },

  certificates: {
    heading: "Certificates",
    subheading: "Competitions and hackathons",
    items: certificateItems,
  },

  contact: {
    heading: "Let's Connect",
    subheading:
      "I'm open to internships, collaborations and new projects. Send me a message and I'll reply as soon as I can.",
    email: "koiralamanish286@gmail.com",
    phone: "+977 9768945920",
    location: "Kathmandu, Nepal",
    socials: {
      github: "https://github.com/Manishkoirala15",
      linkedin: "",
      linkedinLabel: "Manish Koirala",
    },
  },

  footer: {
    copyright: "© 2026 Manish Koirala. All rights reserved.",
  },
};
