
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ReaderDashboard = () => {
  // Dummy data for the reader's books and recommendations
  const myBooks = [
    {
      id: 101,
      title: "The Silent Echo",
      author: "Maria Johnson",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2787&auto=format&fit=crop",
      progress: 45,
    },
    {
      id: 102,
      title: "Beyond the Horizon",
      author: "James Peterson",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2798&auto=format&fit=crop",
      progress: 18,
    }
  ];

  const recommendations = [
    {
      id: 201,
      title: "Whispers in the Dark",
      author: "Elena Rodriguez",
      cover: "https://images.unsplash.com/photo-1633477189729-9290b3261d0a?q=80&w=2522&auto=format&fit=crop",
    },
    {
      id: 202,
      title: "The Last Sonata",
      author: "Thomas Wright",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop",
    },
    {
      id: 203,
      title: "Echoes of Tomorrow",
      author: "Sarah Chen",
      cover: "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?q=80&w=3730&auto=format&fit=crop",
    }
  ];

  return (
    <AppLayout>
      <div className="container py-8 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-6">Reader Dashboard</h1>
        
        <Tabs defaultValue="my-books">
          <TabsList className="mb-6">
            <TabsTrigger value="my-books">My Books</TabsTrigger>
            <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            <TabsTrigger value="events">Upcoming Events</TabsTrigger>
          </TabsList>
          
          <TabsContent value="my-books">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myBooks.map(book => (
                <Card key={book.id}>
                  <div className="aspect-[3/4] relative">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="object-cover w-full h-full rounded-t-lg"
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="line-clamp-1">{book.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progress</span>
                        <span>{book.progress}%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2.5">
                        <div 
                          className="bg-gradient-to-r from-bookly-blue-light to-bookly-blue-dark h-2.5 rounded-full" 
                          style={{ width: `${book.progress}%` }}
                        ></div>
                      </div>
                      <Button className="w-full mt-4">Continue Reading</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              <Link to="/books" className="group">
                <Card className="border-dashed h-full flex flex-col items-center justify-center p-6 hover:border-primary transition-colors group-hover:bg-muted/50">
                  <div className="rounded-full bg-muted p-4">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="text-muted-foreground group-hover:text-primary"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </div>
                  <p className="mt-4 text-center text-muted-foreground group-hover:text-primary">
                    Browse more books
                  </p>
                </Card>
              </Link>
            </div>
          </TabsContent>
          
          <TabsContent value="recommendations">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {recommendations.map(book => (
                <Card key={book.id}>
                  <div className="aspect-[3/4] relative">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="object-cover w-full h-full rounded-t-lg"
                    />
                  </div>
                  <CardHeader className="p-4">
                    <CardTitle className="line-clamp-1">{book.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                    <Button className="w-full blue-gradient">Add to Cart</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="events">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Author Spotlight: Maria Johnson</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    May 15, 2025 at 7:00 PM
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">Join us for a virtual meet-and-greet with bestselling author Maria Johnson.</p>
                  <Button>Register</Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Book Club Discussion: Beyond the Horizon</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    May 20, 2025 at 6:30 PM
                  </p>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">An in-depth discussion about James Peterson's latest science fiction epic.</p>
                  <Button>Register</Button>
                </CardContent>
              </Card>
              
              <Link to="/events" className="group">
                <Card className="border-dashed h-full flex flex-col items-center justify-center p-6 hover:border-primary transition-colors group-hover:bg-muted/50">
                  <div className="rounded-full bg-muted p-4">
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="24" 
                      height="24" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="text-muted-foreground group-hover:text-primary"
                    >
                      <path d="M5 12h14" />
                      <path d="M12 5v14" />
                    </svg>
                  </div>
                  <p className="mt-4 text-center text-muted-foreground group-hover:text-primary">
                    Explore more events
                  </p>
                </Card>
              </Link>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default ReaderDashboard;
