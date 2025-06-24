
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";

// Mock data for categories
const categories = [
  {
    id: 1,
    name: "Fiction",
    icon: "📚",
    count: 245,
    color: "bg-blue-100 text-blue-800",
  },
  {
    id: 2,
    name: "Business",
    icon: "💼",
    count: 187,
    color: "bg-green-100 text-green-800",
  },
  {
    id: 3,
    name: "Science",
    icon: "🔬",
    count: 143,
    color: "bg-purple-100 text-purple-800",
  },
  {
    id: 4,
    name: "Biography",
    icon: "👤",
    count: 98,
    color: "bg-yellow-100 text-yellow-800",
  },
  {
    id: 5,
    name: "Self-Help",
    icon: "🌱",
    count: 156,
    color: "bg-pink-100 text-pink-800",
  },
  {
    id: 6,
    name: "Technology",
    icon: "💻",
    count: 129,
    color: "bg-indigo-100 text-indigo-800",
  },
  {
    id: 7,
    name: "History",
    icon: "🏛️",
    count: 87,
    color: "bg-red-100 text-red-800",
  },
  {
    id: 8,
    name: "Cooking",
    icon: "🍳",
    count: 73,
    color: "bg-orange-100 text-orange-800",
  },
];

export function ExploreCategories() {
  const { t } = useLanguage();

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            {t("home.categories.title")}
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {t("home.categories.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              to={`/books?category=${category.name.toLowerCase()}`}
              className="hover:scale-105 transition-transform"
            >
              <div className={`rounded-lg p-6 text-center ${category.color}`}>
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold">{category.name}</h3>
                <p className="text-sm mt-1">{category.count} books</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/categories">
            <Button size="lg" className="blue-gradient text-white px-8 py-6">
              {t("home.categories.viewAll")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
