
import { Hero } from "@/components/home/hero";
import { FeaturedBooks } from "@/components/home/featured-books";
import { BestsellingBooks } from "@/components/home/bestselling-books";
import { ExploreCategories } from "@/components/home/explore-categories";
import { NewsAnnouncements } from "@/components/home/news-announcements";
import { RecommendedBooks } from "@/components/home/recommended-books";
import { FeaturedPublishers } from "@/components/home/featured-publishers";
import { FeaturedEvents } from "@/components/home/featured-events";
import { Features } from "@/components/home/features";
import { AppLayout } from "@/components/layout/app-layout";
import { useLanguage } from "@/hooks/use-language";

const Index = () => {
  const { t } = useLanguage();

  return (
    <AppLayout>
      <Hero />
      <FeaturedBooks />
      <BestsellingBooks />
      <ExploreCategories />
      <NewsAnnouncements />
      <RecommendedBooks />
      <FeaturedPublishers />
      <Features />
      <FeaturedEvents />
    </AppLayout>
  );
};

export default Index;
