import HeroExperience from "./home/components/HeroExperience";
import CategoriesSection from "./home/components/CategoriesSection";
import FaceFitSection from "./home/components/FaceFitSection";
import BestSellersSection from "./home/components/BestSellersSection";
import FeaturedCollectionsSection from "./home/components/FeaturedCollectionsSection";
import JoinTheHypeSection from "./home/components/JoinTheHypeSection";
import FromTheBlogSection from "./home/components/FromTheBlogSection";
import WordsWeLiveBySection from "./home/components/WordsWeLiveBySection";

export default function HomePage() {
  return (
    <main>
      <HeroExperience />
      <CategoriesSection />
      <FaceFitSection />
      <BestSellersSection />
      <FeaturedCollectionsSection />
      <JoinTheHypeSection />
      <FromTheBlogSection />
      <WordsWeLiveBySection />
    </main>
  );
}
