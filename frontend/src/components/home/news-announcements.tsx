
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";

// Mock data for news & announcements
const newsItems = [
  {
    id: 1,
    title: "Bookly Partners with Leading Publishers",
    date: "May 1, 2025",
    description: "Bookly announces strategic partnerships with five major publishing houses to expand our digital catalog.",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "New Audio Reading Features Released",
    date: "April 27, 2025",
    description: "Our latest platform update includes enhanced audio playback controls and bookmarking features.",
    image: "https://images.unsplash.com/photo-1487537023671-8dce1a785863?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Bookly Reaches 1 Million Registered Users",
    date: "April 20, 2025",
    description: "We're celebrating a major milestone as our community grows to over one million members worldwide.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
  },
];

export function NewsAnnouncements() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            {t("home.news.title")}
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {t("home.news.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <Card key={item.id}>
              <div className="aspect-[16/9] relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="object-cover w-full h-full rounded-t-lg"
                />
              </div>
              <CardHeader className="p-4">
                <CardDescription>{item.date}</CardDescription>
                <CardTitle className="line-clamp-1">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {item.description}
                </p>
                <Link to={`/news/${item.id}`} className="block mt-4 text-primary hover:underline">
                  Read more
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/news">
            <Button size="lg">
              {t("home.news.viewAll")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
