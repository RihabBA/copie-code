
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";

export function Hero() {
  const { t } = useLanguage();

  return (
    <div className="relative overflow-hidden">
      {/* Video background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <video 
          className="w-full h-full object-cover"
          autoPlay 
          muted 
          loop 
          playsInline
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-book-31487-large.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
      
      {/* Content */}
      <div className="container relative z-20 px-4 py-24 md:py-32 lg:py-48">
        <div className="max-w-3xl animate-fade-in">
          <h1 className="text-white mb-6 text-4xl font-bold lg:text-5xl">
            {t("home.hero.title")}
          </h1>
          <p className="text-gray-300 mb-8 text-lg md:text-xl">
            {t("home.hero.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/books">
              <Button size="lg" className="blue-gradient">
                {t("home.hero.exploreBooks")}
              </Button>
            </Link>
            <Link to="/register">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                {t("home.hero.joinBookly")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
