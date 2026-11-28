import { CtaBand } from "@/components/CtaBand";
import { HeroSection } from "@/components/HeroSection";
import { HomeBrandStatement } from "@/components/HomeBrandStatement";
import { HomeFeaturedCollections } from "@/components/HomeFeaturedCollections";
import { HomeReviewsSection } from "@/components/HomeReviewsSection";
import { HomeServicesAndProcess } from "@/components/HomeServicesAndProcess";
import { ScrollVideoSection } from "@/components/ScrollVideoSection";
import { getFeaturedDesigns } from "@/data/designs";
import { getProcessSteps } from "@/data/process";
import { getReviews } from "@/data/reviews";

export default function HomePage() {
  const featured = getFeaturedDesigns(6);
  const processSteps = getProcessSteps();
  const reviews = getReviews();

  return (
    <div className="w-full">
      <HeroSection />
      <HomeBrandStatement />
      <HomeFeaturedCollections designs={featured} />
      <HomeServicesAndProcess processSteps={processSteps} />
      <ScrollVideoSection />
      <HomeReviewsSection reviews={reviews} />
      <CtaBand />
    </div>
  );
}
