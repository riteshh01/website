export type Project = {
  slug: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  href: string;
  website?: string;
  featured?: boolean;
  /** Optional cover image for project cards */
  cover?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    slug: "heapify",
    title: "Heapify",
    date: "08.2026",
    description:
      "A comprehensive DSA practice platform featuring company-wise problems, topic-based filtering, custom DSA sheets, progress tracking, and an optimized learning experience for coding interview preparation.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    href: "https://github.com/riteshh01/heapify-frontend",
    website: "https://heapify.gitwit.in",
    cover: "/assets/projects/heapify.jpg",
    featured: true,
    gradient: "from-blue-500/25 via-indigo-500/15 to-violet-500/25",
  },

  {
    slug: "farmly",
    title: "Farmly",
    date: "06.2026",
    description:
      "A smart agriculture platform that helps farmers manage crops, monitor farm activities, and access data-driven insights to improve productivity.",

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Stripe"
    ],
    href: "https://github.com/riteshh01/Farmly",
    website: "https://farmly.gitwit.in",
    cover: "/assets/projects/farmly.jpg",
    featured: true,
    gradient: "from-emerald-500/25 via-green-500/15 to-lime-500/25",
  },
  {
    slug: "graphify",
    title: "Graphify",
    date: "04.2026",
    description:
      "A shortest-path visualization application that demonstrates graph algorithms to find optimal routes between locations with an interactive map interface.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Graph Algorithms",
    ],
    href: "https://github.com/riteshh01/Geo-Path-Finder",
    website: "https://graphify.gitwit.in",
    cover: "/assets/projects/graphify.jpg",
    featured: true,
    gradient: "from-sky-500/20 via-cyan-500/15 to-blue-500/20",
  }
];
