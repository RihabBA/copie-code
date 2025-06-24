
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useLanguage } from "@/hooks/use-language";
import { useShoppingCart } from "@/hooks/use-shopping-cart";
import { toast } from "sonner";

// Mock data for bestselling books
const bestsellingBooks = [
  {
    id: 5,
    title: "The Modern Chef",
    author: "Jamie Wilson",
    description: "Revolutionary cooking techniques for the modern home chef.",
    cover: "https://images.unsplash.com/photo-1556909211-36987daf7b4d?q=80&w=2670&auto=format&fit=crop",
    type: "ebook",
    price: 14.99,
  },
  {
    id: 6,
    title: "Digital Marketing Essentials",
    author: "Sarah Johnson",
    description: "A comprehensive guide to mastering digital marketing strategies.",
    cover: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
    type: "ebook",
    price: 19.99,
  },
  {
    id: 7,
    title: "The Hidden Path",
    author: "Michael Roberts",
    description: "A journey of self-discovery through ancient wisdom and modern science.",
    cover: "https://images.unsplash.com/photo-1531072901881-d644216d4bf9?q=80&w=2514&auto=format&fit=crop",
    type: "audiobook",
    price: 12.99,
  },
  {
    id: 8,
    title: "Financial Freedom",
    author: "Lisa Chen",
    description: "Learn how to take control of your finances and build wealth.",
    cover: "https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?q=80&w=2670&auto=format&fit=crop",
    type: "ebook",
    price: 15.99,
  },
];

export function BestsellingBooks() {
  const { t } = useLanguage();
  const { addItem } = useShoppingCart();

  const handleAddToCart = (book: typeof bestsellingBooks[0]) => {
    addItem({
      id: book.id.toString(), // Convert to string to match the expected type
      name: book.title,
      price: book.price,
      image: book.cover,
      quantity: 1
    });
    toast.success(`"${book.title}" added to cart!`);
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            {t("home.bestselling.title")}
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {t("home.bestselling.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellingBooks.map((book) => (
            <Card key={book.id} className="overflow-hidden">
              <div className="aspect-[3/4] relative">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="object-cover w-full h-full"
                />
                <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                  {book.type === "audiobook" ? "Audiobook" : "eBook"}
                </div>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="line-clamp-1">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {book.description}
                </p>
                <p className="mt-2 font-semibold">${book.price}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <Link to={`/book/${book.id}`}>
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </Link>
                <Button size="sm" className="blue-gradient" onClick={() => handleAddToCart(book)}>
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/books">
            <Button size="lg">
              {t("home.bestselling.viewAll")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
