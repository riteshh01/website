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
      "Earned the prestigious Knight Badge on LeetCode by achieving high rating performance in weekly and biweekly contests.",
      "Solved 1000+ data structures and algorithms problems demonstrating consistent problem-solving skills.",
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
  }
];

export function getAchievement(slug: string) {
  return achievements.find((item) => item.slug === slug);
}
