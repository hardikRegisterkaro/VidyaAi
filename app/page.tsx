import { CategoryGrid } from "@/components/home/category-grid";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { Newsletter } from "@/components/home/newsletter";
import { StatsBand } from "@/components/home/stats-band";
import { Trending } from "@/components/home/trending";
import { Reveal } from "@/components/reveal";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Reveal>
        <StatsBand />
      </Reveal>
      <Reveal>
        <CategoryGrid />
      </Reveal>
      <Reveal>
        <HowItWorks />
      </Reveal>
      <Reveal>
        <Trending />
      </Reveal>
      <Reveal>
        <Newsletter />
      </Reveal>
    </div>
  );
}
