import { Hero } from "@/components/landing/hero";
import { TechStackSection } from "@/components/landing/tech-stack-section";
import { ExperienceSection } from "@/components/landing/experience-section";
import { EducationSection } from "@/components/landing/education-section";
import { AchievementsSection } from "@/components/landing/achievements-section";
import { FeaturedProjects } from "@/components/landing/featured-projects";
import { GitHubContributions } from "@/components/landing/github-contributions";
import { LeetCodeStats } from "@/components/landing/leetcode-stats";
import { QuoteVisitorCard } from "@/components/landing/quote-visitor-card";
import { siteConfig } from "@/config/meta";
import { createPageMetadata } from "@/lib/metadata";
import { getRandomQuote } from "@/config/quote";

export const metadata = createPageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const quote = getRandomQuote();

  return (
    <div className="space-y-16 pb-20 pt-14">
      <Hero />
      <TechStackSection />
      <ExperienceSection limit={3} showAllLink />
      <EducationSection limit={3} />
      <AchievementsSection limit={3} showAllLink />
      <FeaturedProjects limit={2} />
      <GitHubContributions />
      <LeetCodeStats username="riteshh_0" />
      <QuoteVisitorCard quote={quote} />
    </div>
  );
}
