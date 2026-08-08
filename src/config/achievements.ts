export type Achievement = {
  slug: string;
  title: string;
  organization: string;
  year: string;
  periodShort: string;
  periodLong: string;
  details?: string[];
  /** Cover image for cards and detail header */
  image?: string;
  /** Pinterest-style photo gallery on the detail page */
  gallery?: string[];
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    slug: "leetcode-knight",
    title: "Knight Badge",
    organization: "LeetCode",
    year: "2025",
    periodShort: "2025",
    periodLong: "2025",
    details: [
      "Earned the prestigious Knight Badge on LeetCode by achieving high rating performance in weekly contests.",
      "Solved 500+ data structures and algorithms problems demonstrating consistent problem-solving skills.",
    ],
    image: "/assets/achievements/knight.jpg",
    gallery: ["/assets/achievements/knight.jpg"],
    featured: true,
  },
  {
    slug: "typing-speed",
    title: "124 WPM",
    organization: "Monkeytype",
    year: "2025",
    periodShort: "2025",
    periodLong: "2025",
    details: [
      "Achieved a peak typing speed of 124 WPM (Words Per Minute) on Monkeytype.",
    ],
    image: "/assets/achievements/monkey.jpg",
    gallery: ["/assets/achievements/monkey.jpg"],
    featured: true,
  },
  {
    slug: "sih-2025",
    title: "Runner-Up",
    organization: "Smart India Hackathon 2025",
    year: "2025",
    periodShort: "Aug 25",
    periodLong: "August 2025",
    details: [
      "National-level hackathon runner-up with team BruteForce_X.",
      "Built and demoed an AI-powered solution under tight deadlines.",
      "Protsahan Award — ₹25,000 at the SIH Software Edition Grand Finale.",
    ],
    featured: true,
  },
  {
    slug: "sih-2024",
    title: "Finalist",
    organization: "Smart India Hackathon 2024",
    year: "2024",
    periodShort: "Dec 24",
    periodLong: "December 2024",
    details: [
      "Finalist at SIH 2024 Grand Finale with Team AURA (PS ID: SIH1620).",
      "Represented IPS Academy Institute of Engineering & Science, Indore.",
      "Shipped a working prototype under pressure — focused on scope, speed, and clear communication.",
    ],
    featured: true,
  },
];

export function getAchievement(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
