import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const PublisherDetail = () => {
  const { id } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Mock data for publishers
  const publishers = [
    {
      id: "1",
      name: "Novel Horizons",
      description: "Specializing in contemporary fiction and literary classics, Novel Horizons has been at the forefront of publishing groundbreaking novels and timeless stories since 1985.",
      logo: "https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?q=80&w=2574&auto=format&fit=crop",
      books: 87,
      founded: 1985,
      location: "New York, USA",
      about: "Novel Horizons was established in 1985 with a vision to publish works that push the boundaries of contemporary fiction while also preserving the timeless appeal of literary classics. Over the decades, we've cultivated relationships with award-winning authors and emerging talents alike, creating a diverse catalog that spans genres and appeals to readers worldwide. Our editorial team is dedicated to discovering authentic voices and compelling narratives that resonate with today's readers while standing the test of time.",
      awards: ["Publisher of the Year 2022", "Fiction Excellence Award 2021", "Literary Discovery Prize 2019"]
    },
    {
      id: "2",
      name: "Tech Insights Press",
      description: "Leading publisher of technology and computing books, providing cutting-edge knowledge for professionals and enthusiasts in the digital world.",
      logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
      books: 124,
      founded: 1998,
      location: "San Francisco, USA",
      about: "Founded in the heart of Silicon Valley in 1998, Tech Insights Press has established itself as the premier publisher of technology and computing resources. Our catalog covers everything from programming languages and system architecture to emerging technologies like artificial intelligence and quantum computing. We work closely with industry experts and technology pioneers to create accessible content that helps professionals stay current with the rapidly evolving tech landscape.",
      awards: ["Technical Publishing Excellence 2023", "Innovation in Digital Learning 2022", "Technology Education Award 2020"]
    },
    // ... other publishers
  ];
  
  // Mock books data for the publisher
  const publisherBooks = [
    {
      id: 101,
      title: "The Silent Echo",
      author: "Maria Johnson",
      description: "A mysterious tale of forgotten memories and hidden truths.",
      cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2787&auto=format&fit=crop",
      price: 9.99,
      type: "ebook" as const,
      publisher: "Novel Horizons",
      publisherId: "1"
    },
    {
      id: 104,
      title: "The Last Sonata",
      author: "Thomas Wright",
      description: "A moving story about music, loss, and finding your way back.",
      cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=2730&auto=format&fit=crop",
      price: 10.99,
      type: "ebook" as const,
      publisher: "Novel Horizons",
      publisherId: "1"
    },
    {
      id: 108,
      title: "Whispers of Time",
      author: "Eleanor Martinez",
      description: "An emotional journey through generations of a family's untold stories.",
      cover: "https://images.unsplash.com/photo-1531928351158-2f736078e0a1?q=80&w=3730&auto=format&fit=crop",
      price: 11.99,
      type: "ebook" as const,
      publisher: "Novel Horizons",
      publisherId: "1"
    },
    {
      id: 102,
      title: "Beyond the Horizon",
      author: "James Peterson",
      description: "An epic adventure across unknown worlds and distant galaxies.",
      cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2798&auto=format&fit=crop",
      price: 12.99,
      type: "ebook" as const,
      publisher: "Tech Insights Press",
      publisherId: "2"
    },
    {
      id: 105,
      title: "Echoes of Tomorrow",
      author: "Sarah Chen",
      description: "A thought-provoking journey through time and consciousness.",
      cover: "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?q=80&w=3730&auto=format&fit=crop",
      price: 11.99,
      type: "ebook" as const,
      publisher: "Tech Insights Press",
      publisherId: "2"
    }
  ];
  
  // Find the current publisher
  const publisher = publishers.find(p => p.id === id);
  
  // Filter books for this publisher
  const books = publisherBooks.filter(book => book.publisherId === id);
  
  // Filter books based on search query
  const filteredBooks = books.filter(book => 
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  if (!publisher) {
    return (
      <AppLayout>
        <div className="container py-12 px-4 md:px-6 text-center">
          <h1 className="text-3xl font-bold mb-6">Publisher not found</h1>
          <Link to="/publishers">
            <Button>Back to Publishers</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }
  
  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <div className="sticky top-24">
              <div className="aspect-square relative mb-4">
                <img
                  src={publisher.logo}
                  alt={publisher.name}
                  className="object-cover w-full h-full rounded-lg"
                />
              </div>
              
              <h1 className="text-3xl font-bold mb-2">{publisher.name}</h1>
              <p className="text-muted-foreground mb-4">
                {publisher.location} • Established {publisher.founded}
              </p>
              
              <div className="text-sm text-muted-foreground mb-6">
                <p className="mb-4">{publisher.about}</p>
              </div>
              
              <h3 className="font-medium mb-2">Awards & Recognition</h3>
              <ul className="text-sm list-disc pl-5 mb-6">
                {publisher.awards.map((award, index) => (
                  <li key={index} className="mb-1">{award}</li>
                ))}
              </ul>
              
              <Button variant="outline" className="w-full">Contact Publisher</Button>
            </div>
          </div>
          
          <div className="md:col-span-2">
            <Tabs defaultValue="books">
              <div className="flex justify-between items-center mb-6">
                <TabsList>
                  <TabsTrigger value="books">Books ({books.length})</TabsTrigger>
                  <TabsTrigger value="audiobooks">Audiobooks</TabsTrigger>
                  <TabsTrigger value="events">Events</TabsTrigger>
                </TabsList>
                
                <div className="relative w-64">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    placeholder="Search catalog..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              <TabsContent value="books">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {filteredBooks.map((book) => (
                    <Card key={book.id} className="overflow-hidden flex flex-row h-48">
                      <div className="w-1/3">
                        <img
                          src={book.cover}
                          alt={book.title}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="w-2/3 flex flex-col">
                        <CardHeader className="p-3">
                          <CardTitle className="line-clamp-1 text-base">{book.title}</CardTitle>
                          <CardDescription>{book.author}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-3 pt-0 flex-grow">
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {book.description}
                          </p>
                        </CardContent>
                        <CardFooter className="p-3 pt-0 flex justify-between">
                          <p className="text-sm font-medium">${book.price.toFixed(2)}</p>
                          <Link to={`/books/${book.id}`}>
                            <Button size="sm">Details</Button>
                          </Link>
                        </CardFooter>
                      </div>
                    </Card>
                  ))}
                </div>
                
                {filteredBooks.length === 0 && (
                  <div className="text-center py-12">
                    <h2 className="text-xl font-medium">No books found matching your search</h2>
                    <p className="text-muted-foreground mt-2">Try different keywords or browse all books</p>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="audiobooks">
                <div className="text-center py-12">
                  <h2 className="text-xl font-medium">Coming soon</h2>
                  <p className="text-muted-foreground mt-2">
                    Audiobook catalog for {publisher.name} will be available soon
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="events">
                <div className="text-center py-12">
                  <h2 className="text-xl font-medium">No upcoming events</h2>
                  <p className="text-muted-foreground mt-2">
                    Check back later for events from {publisher.name}
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default PublisherDetail;
