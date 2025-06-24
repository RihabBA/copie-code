
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";

// Mock data for featured publishers
const publishers = [
  {
    id: 1,
    name: "Novel Horizons",
    description: "Specializing in contemporary fiction and literary classics.",
    logo: "https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?q=80&w=2574&auto=format&fit=crop",
    books: 87,
  },
  {
    id: 2,
    name: "Tech Insights Press",
    description: "Leading publisher of technology and computing books.",
    logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
    books: 124,
  },
  {
    id: 3,
    name: "Wellness Publications",
    description: "Health, wellness and self-improvement literature.",
    logo: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2628&auto=format&fit=crop",
    books: 65,
  },
  {
    id: 4,
    name: "Global Academic Press",
    description: "Academic and educational resources across disciplines.",
    logo: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2673&auto=format&fit=crop",
    books: 218,
  },
];

export function FeaturedPublishers() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            {t("home.publishers.title")}
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {t("home.publishers.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {publishers.map((publisher) => (
            <Card key={publisher.id} className="hover:shadow-lg transition-shadow">
              <div className="aspect-video relative overflow-hidden rounded-t-lg">
                <img
                  src={publisher.logo}
                  alt={publisher.name}
                  className="object-cover w-full h-full"
                />
              </div>
              <CardHeader className="p-4">
                <CardTitle className="line-clamp-1">{publisher.name}</CardTitle>
                <CardDescription>{publisher.books} books published</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {publisher.description}
                </p>
                <Link to={`/publishers/${publisher.id}`} className="block mt-4 text-primary hover:underline">
                  View catalog
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/publishers">
            <Button size="lg">
              {t("home.publishers.viewAll")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
