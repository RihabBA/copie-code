
import { AppLayout } from "@/components/layout/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const News = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data for news items
  const newsItems = [
    {
      id: 1,
      title: "Bookly Partners with Leading Publishers",
      date: "May 1, 2025",
      description: "Bookly announces strategic partnerships with five major publishing houses to expand our digital catalog.",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2670&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "New Audio Reading Features Released",
      date: "April 27, 2025",
      description: "Our latest platform update includes enhanced audio playback controls and bookmarking features.",
      image: "https://images.unsplash.com/photo-1487537023671-8dce1a785863?q=80&w=2670&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Bookly Reaches 1 Million Registered Users",
      date: "April 20, 2025",
      description: "We're celebrating a major milestone as our community grows to over one million members worldwide.",
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "New Mobile App Update Launches Today",
      date: "April 15, 2025",
      description: "Our latest app version brings improved performance, new features, and an enhanced user interface.",
      image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?q=80&w=2574&auto=format&fit=crop",
    },
    {
      id: 5,
      title: "Summer Reading Challenge Announced",
      date: "April 10, 2025",
      description: "Join our annual summer reading challenge with prizes and exclusive content for participants.",
      image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=2574&auto=format&fit=crop",
    },
    {
      id: 6,
      title: "Author Spotlight Series Begins Next Week",
      date: "April 5, 2025",
      description: "Don't miss our weekly interviews with bestselling authors, starting with Maria Johnson.",
      image: "https://images.unsplash.com/photo-1514894780887-121968d00567?q=80&w=2574&auto=format&fit=crop",
    },
  ];
  
  const filteredNews = newsItems.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">News & Announcements</h1>
            <p className="text-muted-foreground">
              Stay updated with the latest from Bookly
            </p>
          </div>
          <div className="w-full md:w-1/3 mt-4 md:mt-0">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search news..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <Card key={item.id}>
              <div className="aspect-[16/9] relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="object-cover w-full h-full rounded-t-lg"
                />
              </div>
              <CardHeader className="p-4">
                <CardDescription>{item.date}</CardDescription>
                <CardTitle className="line-clamp-1">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {item.description}
                </p>
                <Link to={`/news/${item.id}`} className="block mt-4 text-primary hover:underline">
                  Read more
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {filteredNews.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium">No news found matching your search</h2>
            <p className="text-muted-foreground mt-2">Try different keywords or browse all news</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default News;
