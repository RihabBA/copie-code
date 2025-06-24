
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

// Mock data for recommended books - in a real app, this would come from a personalized API
const recommendedBooks = [
  {
    id: 9,
    title: "Mindfulness in Practice",
    author: "Dr. Emma Thompson",
    description: "A practical guide to incorporating mindfulness into your daily life.",
    cover: "https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?q=80&w=2680&auto=format&fit=crop",
    type: "audiobook",
    price: 18.99,
  },
  {
    id: 10,
    title: "The Art of Public Speaking",
    author: "Robert Johnson",
    description: "Master the skills of effective communication and public speaking.",
    cover: "https://images.unsplash.com/photo-1581078426770-6d336e5de7bf?q=80&w=2670&auto=format&fit=crop",
    type: "ebook",
    price: 13.99,
  },
  {
    id: 11,
    title: "Sustainable Living",
    author: "Maria Garcia",
    description: "Simple steps to reduce your environmental impact and live sustainably.",
    cover: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2626&auto=format&fit=crop",
    type: "ebook",
    price: 11.99,
  },
  {
    id: 12,
    title: "The Quantum Universe",
    author: "Dr. Alan Richards",
    description: "An accessible exploration of quantum physics for the curious mind.",
    cover: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2569&auto=format&fit=crop",
    type: "audiobook",
    price: 16.99,
  },
];

export function RecommendedBooks() {
  const { t } = useLanguage();
  const { addItem } = useShoppingCart();

  const handleAddToCart = (book: typeof recommendedBooks[0]) => {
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
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            {t("home.recommended.title")}
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            {t("home.recommended.subtitle")}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedBooks.map((book) => (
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
          <Link to="/recommendations">
            <Button size="lg">
              {t("home.recommended.viewAll")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
