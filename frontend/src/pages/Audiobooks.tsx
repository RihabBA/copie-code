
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

const Audiobooks = () => {
  const { addItem } = useShoppingCart();

  // Dummy data for audiobooks
  const audiobooks = [
    {
      id: 101,
      title: "The Silent Echo",
      author: "Maria Johnson",
      narrator: "John Smith",
      description: "A mysterious tale of forgotten memories and hidden truths.",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2787&auto=format&fit=crop",
      duration: "7h 42m",
      price: 14.99,
      type: "audiobook" as const,
    },
    {
      id: 102,
      title: "Beyond the Horizon",
      author: "James Peterson",
      narrator: "Emma Davis",
      description: "An epic adventure across unknown worlds and distant galaxies.",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2798&auto=format&fit=crop",
      duration: "9h 15m",
      price: 16.99,
      type: "audiobook" as const,
    },
    {
      id: 103,
      title: "Whispers in the Dark",
      author: "Elena Rodriguez",
      narrator: "Michael Williams",
      description: "A thrilling mystery that will keep you on the edge of your seat.",
      cover: "https://images.unsplash.com/photo-1633477189729-9290b3261d0a?q=80&w=2522&auto=format&fit=crop",
      duration: "6h 58m",
      price: 12.99,
      type: "audiobook" as const,
    },
    {
      id: 104,
      title: "The Last Sonata",
      author: "Thomas Wright",
      narrator: "Sarah Johnson",
      description: "A moving story about music, loss, and finding your way back.",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop",
      duration: "8h 23m",
      price: 15.99,
      type: "audiobook" as const,
    },
    {
      id: 105,
      title: "Echoes of Tomorrow",
      author: "Sarah Chen",
      narrator: "David Martinez",
      description: "A thought-provoking journey through time and consciousness.",
      cover: "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?q=80&w=3730&auto=format&fit=crop",
      duration: "11h 05m",
      price: 17.99,
      type: "audiobook" as const,
    },
    {
      id: 106,
      title: "The Forgotten Path",
      author: "Michael Rivera",
      narrator: "Lisa Thompson",
      description: "An emotional tale of redemption and second chances.",
      cover: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?q=80&w=3730&auto=format&fit=crop",
      duration: "7h 10m",
      price: 14.99,
      type: "audiobook" as const,
    },
  ];

  const handleAddToCart = (audiobook) => {
    addItem({
      id: audiobook.id.toString(),
      name: audiobook.title,
      price: audiobook.price,
      image: audiobook.cover,
      quantity: 1
    });
    toast.success(`"${audiobook.title}" added to cart!`);
  };

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-2">Audiobooks</h1>
        <p className="text-muted-foreground mb-8">
          Browse our collection of professionally narrated audiobooks.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiobooks.map((audiobook) => (
            <Card key={audiobook.id} className="overflow-hidden">
              <div className="aspect-[3/4] relative">
                <img
                  src={audiobook.cover}
                  alt={audiobook.title}
                  className="object-cover w-full h-full"
                />
                <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
                  Audiobook
                </div>
              </div>
              <CardHeader className="p-4">
                <CardTitle className="line-clamp-1">{audiobook.title}</CardTitle>
                <CardDescription>
                  {audiobook.author} · Narrated by {audiobook.narrator}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {audiobook.description}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-lg font-medium">${audiobook.price.toFixed(2)}</span>
                  <span className="text-sm text-muted-foreground">{audiobook.duration}</span>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0 flex justify-between">
                <Button variant="outline" size="sm">
                  Listen to Sample
                </Button>
                <Button 
                  size="sm" 
                  className="blue-gradient"
                  onClick={() => handleAddToCart(audiobook)}
                >
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Audiobooks;
