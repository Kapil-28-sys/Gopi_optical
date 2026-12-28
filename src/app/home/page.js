import HeroExperience from "./components/HeroExperience";
import CategoriesSection from "./components/CategoriesSection";
import FaceFitSection from "./components/FaceFitSection";
import BestSellersSection from "./components/BestSellersSection";
import FeaturedCollectionsSection from "./components/FeaturedCollectionsSection";
import JoinTheHypeSection from "./components/JoinTheHypeSection";
import FromTheBlogSection from "./components/FromTheBlogSection";
import WordsWeLiveBySection from "./components/WordsWeLiveBySection";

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
