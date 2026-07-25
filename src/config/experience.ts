export type ExperienceItem = {
  company: string;
  role: string;
  periodShort: string;
  periodLong: string;
  locationShort: string;
  locationLong: string;
  working?: boolean;
  details?: string[];
  tech?: string[];
  logo?: string;
  tag?: string;
  certificateLink?: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "Easylauncher",
    role: "Web Developer",
    periodShort: "Feb 26 – Present",
    periodLong: "Feb 2026 - Present",
    locationShort: "Onsite",
    locationLong: "Onsite",
    working: true,
    details: [
      "Working on a video streaming platform, building and optimizing scalable features using Ruby on Rails and PostgreSQL.",
    ],
    tech: ["Ruby on Rails", "PostgreSQL"],
    logo: "/assets/easylauncher_logo.jpg",
    tag: "Full Time",
  },
  {
    company: "SoftPro",
    role: "Full Stack Developer",
    periodShort: "Feb 25 – May 25",
    periodLong: "Feb 2025 - May 2025",
    locationShort: "Onsite",
    locationLong: "Onsite",
    details: [
      "Worked on the Projects of MERN Stack"
    ],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    logo: "/assets/spi_logo.jpg",
    tag: "Full-Time",
    certificateLink: "/pdff.pdf",
  },
];
