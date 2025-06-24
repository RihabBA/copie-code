
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const Publishers = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data for publishers
  const publishers = [
    {
      id: 1,
      name: "Novel Horizons",
      description: "Specializing in contemporary fiction and literary classics, Novel Horizons has been at the forefront of publishing groundbreaking novels and timeless stories since 1985.",
      logo: "https://images.unsplash.com/photo-1567446537708-ac4aa75c9c28?q=80&w=2574&auto=format&fit=crop",
      books: 87,
      founded: 1985,
      location: "New York, USA"
    },
    {
      id: 2,
      name: "Tech Insights Press",
      description: "Leading publisher of technology and computing books, providing cutting-edge knowledge for professionals and enthusiasts in the digital world.",
      logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
      books: 124,
      founded: 1998,
      location: "San Francisco, USA"
    },
    {
      id: 3,
      name: "Wellness Publications",
      description: "Dedicated to health, wellness and self-improvement literature that inspires readers to live their best lives through mindful practices and healthy habits.",
      logo: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2628&auto=format&fit=crop",
      books: 65,
      founded: 2005,
      location: "Los Angeles, USA"
    },
    {
      id: 4,
      name: "Global Academic Press",
      description: "Academic and educational resources across disciplines, serving students, researchers, and educators with authoritative content for over three decades.",
      logo: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2673&auto=format&fit=crop",
      books: 218,
      founded: 1970,
      location: "Chicago, USA"
    },
    {
      id: 5,
      name: "Vibrant Children's Books",
      description: "Creators of imaginative and educational content for young minds, publishing colorful picture books and engaging early reader series.",
      logo: "https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=2798&auto=format&fit=crop",
      books: 143,
      founded: 1992,
      location: "Boston, USA"
    },
    {
      id: 6,
      name: "Heritage Literary House",
      description: "Preserving cultural heritage through literary works that highlight diverse voices and historical perspectives from around the world.",
      logo: "https://images.unsplash.com/photo-1496483648148-47c686dc86a8?q=80&w=3730&auto=format&fit=crop",
      books: 76,
      founded: 1978,
      location: "London, UK"
    },
    {
      id: 7,
      name: "Quantum Science Publishing",
      description: "Dedicated to scientific literature that makes complex concepts accessible to both academic and general audiences.",
      logo: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=2574&auto=format&fit=crop",
      books: 92,
      founded: 2001,
      location: "Cambridge, UK"
    },
    {
      id: 8,
      name: "Culinary Arts Press",
      description: "Celebrating the art of cooking through beautifully illustrated cookbooks and culinary history volumes from renowned chefs and food historians.",
      logo: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=2787&auto=format&fit=crop",
      books: 58,
      founded: 1995,
      location: "Paris, France"
    },
  ];

  const filteredPublishers = publishers.filter(publisher => 
    publisher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    publisher.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Publishers</h1>
            <p className="text-muted-foreground">
              Discover our trusted publishing partners
            </p>
          </div>
          <div className="w-full md:w-1/3 mt-4 md:mt-0">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search publishers..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPublishers.map((publisher) => (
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
                <CardDescription>
                  {publisher.books} books published • Est. {publisher.founded}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                  {publisher.description}
                </p>
                <Link to={`/publishers/${publisher.id}`}>
                  <Button variant="outline" className="w-full">View Catalog</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {filteredPublishers.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium">No publishers found matching your search</h2>
            <p className="text-muted-foreground mt-2">Try different keywords or browse all publishers</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Publishers;
