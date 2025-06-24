
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { toast } from "sonner";
import { useShoppingCart } from "@/hooks/use-shopping-cart";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const Books = () => {
  const { addItem } = useShoppingCart();
  const [selectedBook, setSelectedBook] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Dummy data for books
  const books = [
    {
      id: 1,
      title: "The Silent Echo",
      author: "Maria Johnson",
      description: "A mysterious tale of forgotten memories and hidden truths.",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2787&auto=format&fit=crop",
      price: 9.99,
      type: "ebook" as const,
      category: "Mystery",
      publisher: "Novel Horizons",
      pages: 320,
      language: "English",
      publishDate: "2024-03-15",
    },
    {
      id: 2,
      title: "Beyond the Horizon",
      author: "James Peterson",
      description: "An epic adventure across unknown worlds and distant galaxies.",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2798&auto=format&fit=crop",
      price: 12.99,
      type: "ebook" as const,
      category: "Science Fiction",
      publisher: "Tech Insights Press",
      pages: 450,
      language: "English",
      publishDate: "2024-02-20",
    },
    {
      id: 3,
      title: "Whispers in the Dark",
      author: "Elena Rodriguez",
      description: "A thrilling mystery that will keep you on the edge of your seat.",
      cover: "https://images.unsplash.com/photo-1633477189729-9290b3261d0a?q=80&w=2522&auto=format&fit=crop",
      price: 8.99,
      type: "ebook" as const,
      category: "Thriller",
      publisher: "Global Academic Press",
      pages: 280,
      language: "English",
      publishDate: "2024-01-10",
    },
    {
      id: 4,
      title: "The Last Sonata",
      author: "Thomas Wright",
      description: "A moving story about music, loss, and finding your way back.",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop",
      price: 10.99,
      type: "ebook" as const,
      category: "Drama",
      publisher: "Novel Horizons",
      pages: 310,
      language: "English",
      publishDate: "2024-04-05",
    },
    {
      id: 5,
      title: "Echoes of Tomorrow",
      author: "Sarah Chen",
      description: "A thought-provoking journey through time and consciousness.",
      cover: "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?q=80&w=3730&auto=format&fit=crop",
      price: 11.99,
      type: "ebook" as const,
      category: "Science Fiction",
      publisher: "Tech Insights Press",
      pages: 380,
      language: "English",
      publishDate: "2024-03-22",
    },
    {
      id: 6,
      title: "The Forgotten Path",
      author: "Michael Rivera",
      description: "An emotional tale of redemption and second chances.",
      cover: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?q=80&w=3730&auto=format&fit=crop",
      price: 9.99,
      type: "ebook" as const,
      category: "Self-Help",
      publisher: "Wellness Publications",
      pages: 250,
      language: "English",
      publishDate: "2024-02-28",
    },
  ];

  const handleAddToCart = (book) => {
    addItem({
      id: book.id.toString(),
      name: book.title,
      price: book.price,
      image: book.cover,
      quantity: 1
    });
    toast.success(`"${book.title}" added to cart!`);
  };

  const showDetails = (book) => {
    setSelectedBook(book);
    setIsDetailsOpen(true);
  };

  const filteredBooks = books.filter(book => {
    const query = searchQuery.toLowerCase();
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.publisher.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query)
    );
  });

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Digital Books</h1>
            <p className="text-muted-foreground">
              Explore our collection of digital books that you can read on any device.
            </p>
          </div>
          <div className="w-full md:w-1/3 mt-4 md:mt-0">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by title, author, publisher or category"
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <Card key={book.id} className="overflow-hidden">
              <div className="aspect-[3/4] relative">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="object-cover w-full h-full"
                />
              </div>
              <CardHeader className="p-4">
                <CardTitle className="line-clamp-1">{book.title}</CardTitle>
                <CardDescription>{book.author}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {book.description}
                </p>
                <p className="mt-2 text-lg font-medium">${book.price.toFixed(2)}</p>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => showDetails(book)}
                >
                  Details
                </Button>
                <Button 
                  size="sm" 
                  className="blue-gradient"
                  onClick={() => handleAddToCart(book)}
                >
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Book Details Dialog */}
        {selectedBook && (
          <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
            <DialogContent className="sm:max-w-[650px]">
              <DialogHeader>
                <DialogTitle>{selectedBook.title}</DialogTitle>
                <DialogDescription>{selectedBook.author}</DialogDescription>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                <div>
                  <img
                    src={selectedBook.cover}
                    alt={selectedBook.title}
                    className="w-full rounded-md object-cover aspect-[3/4]"
                  />
                </div>
                <div className="space-y-4">
                  <p>{selectedBook.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="font-semibold">Price:</div>
                    <div>${selectedBook.price.toFixed(2)}</div>
                    
                    <div className="font-semibold">Category:</div>
                    <div>{selectedBook.category}</div>
                    
                    <div className="font-semibold">Publisher:</div>
                    <div>{selectedBook.publisher}</div>
                    
                    <div className="font-semibold">Pages:</div>
                    <div>{selectedBook.pages}</div>
                    
                    <div className="font-semibold">Language:</div>
                    <div>{selectedBook.language}</div>
                    
                    <div className="font-semibold">Published:</div>
                    <div>{selectedBook.publishDate}</div>
                  </div>
                  
                  <Badge className="capitalize mt-2">{selectedBook.type}</Badge>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDetailsOpen(false)}>
                  Close
                </Button>
                <Button 
                  className="blue-gradient"
                  onClick={() => {
                    handleAddToCart(selectedBook);
                    setIsDetailsOpen(false);
                  }}
                >
                  Add to Cart
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </AppLayout>
  );
};

export default Books;
