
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

// Mock data for featured books
const featuredBooks = [
  {
    id: 1,
    title: "The Silent Echo",
    author: "Maria Johnson",
    description: "A mysterious tale of forgotten memories and hidden truths.",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2787&auto=format&fit=crop",
    type: "ebook",
  },
  {
    id: 2,
    title: "Beyond the Horizon",
    author: "James Peterson",
    description: "An epic adventure across unknown worlds and distant galaxies.",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2798&auto=format&fit=crop",
    type: "audiobook",
  },
  {
    id: 3,
    title: "Whispers in the Dark",
    author: "Elena Rodriguez",
    description: "A thrilling mystery that will keep you on the edge of your seat.",
    cover: "https://images.unsplash.com/photo-1633477189729-9290b3261d0a?q=80&w=2522&auto=format&fit=crop",
    type: "ebook",
  },
  {
    id: 4,
    title: "The Last Sonata",
    author: "Thomas Wright",
    description: "A moving story about music, loss, and finding your way back.",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop",
    type: "audiobook",
  },
];

export function FeaturedBooks() {
  return (
    <section className="py-12 md:py-16 lg:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Featured Books
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Discover our handpicked selection of the most engaging reads.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredBooks.map((book) => (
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
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <Link to={`/book/${book.id}`}>
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </Link>
                <Button size="sm" className="blue-gradient">Add to Cart</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/books">
            <Button size="lg">
              View All Books
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
