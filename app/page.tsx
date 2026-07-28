import { CategoryGrid } from "@/components/home/category-grid";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Newsletter } from "@/components/home/newsletter";
import { Trending } from "@/components/home/trending";
import { Reveal } from "@/components/reveal";
import { getQuickSuggestions, getStats, getTrending } from "@/lib/data";

export default function HomePage() {
  const stats = getStats();

  return (
    <div className="min-h-screen bg-background">
      {/* The redesigned hero carries the stats strip along its bottom edge. */}
      <Hero stats={stats} suggestions={getQuickSuggestions()} />
      <CategoryGrid stats={stats} />
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Trending items={getTrending()} />
      <Reveal>
        <Newsletter />
      </Reveal>
    </div>
  );
}
