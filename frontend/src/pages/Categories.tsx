
import { AppLayout } from "@/components/layout/app-layout";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";

// Mock data for categories
const categoriesList = [
  {
    id: 1,
    name: "Fiction",
    icon: "📚",
    count: 245,
    color: "bg-blue-100 text-blue-800",
    description: "Novels, short stories, and other fictional narratives"
  },
  {
    id: 2,
    name: "Business",
    icon: "💼",
    count: 187,
    color: "bg-green-100 text-green-800",
    description: "Business management, strategy, and entrepreneurship resources"
  },
  {
    id: 3,
    name: "Science",
    icon: "🔬",
    count: 143,
    color: "bg-purple-100 text-purple-800",
    description: "Scientific literature covering various disciplines"
  },
  {
    id: 4,
    name: "Biography",
    icon: "👤",
    count: 98,
    color: "bg-yellow-100 text-yellow-800",
    description: "Life stories of notable individuals"
  },
  {
    id: 5,
    name: "Self-Help",
    icon: "🌱",
    count: 156,
    color: "bg-pink-100 text-pink-800",
    description: "Personal development and self-improvement guides"
  },
  {
    id: 6,
    name: "Technology",
    icon: "💻",
    count: 129,
    color: "bg-indigo-100 text-indigo-800",
    description: "Computing, programming, and digital technology resources"
  },
  {
    id: 7,
    name: "History",
    icon: "🏛️",
    count: 87,
    color: "bg-red-100 text-red-800",
    description: "Historical accounts and analyses of past events"
  },
  {
    id: 8,
    name: "Cooking",
    icon: "🍳",
    count: 73,
    color: "bg-orange-100 text-orange-800",
    description: "Cookbooks, culinary techniques, and food writing"
  },
  {
    id: 9,
    name: "Art & Design",
    icon: "🎨",
    count: 64,
    color: "bg-teal-100 text-teal-800",
    description: "Visual arts, design principles, and creative instruction"
  },
  {
    id: 10,
    name: "Health & Wellness",
    icon: "🧘",
    count: 112,
    color: "bg-cyan-100 text-cyan-800",
    description: "Physical and mental wellness guides"
  },
  {
    id: 11,
    name: "Travel",
    icon: "✈️",
    count: 59,
    color: "bg-lime-100 text-lime-800",
    description: "Travel guides, memoirs, and destination information"
  },
  {
    id: 12,
    name: "Philosophy",
    icon: "🧠",
    count: 45,
    color: "bg-amber-100 text-amber-800",
    description: "Philosophical works and explorations of thought"
  },
  {
    id: 13,
    name: "Poetry",
    icon: "📜",
    count: 37,
    color: "bg-violet-100 text-violet-800",
    description: "Collections of poems and poetic works"
  },
  {
    id: 14,
    name: "Fantasy",
    icon: "🔮",
    count: 82,
    color: "bg-fuchsia-100 text-fuchsia-800",
    description: "Fantasy fiction and magical realms"
  },
  {
    id: 15,
    name: "Science Fiction",
    icon: "🚀",
    count: 68,
    color: "bg-blue-100 text-blue-800",
    description: "Speculative fiction focused on science and technology"
  },
  {
    id: 16,
    name: "Mystery & Thriller",
    icon: "🔍",
    count: 93,
    color: "bg-slate-100 text-slate-800",
    description: "Mystery novels, thrillers, and suspense"
  }
];

const Categories = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredCategories = categoriesList.filter(category => 
    category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    category.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Book Categories</h1>
            <p className="text-muted-foreground">
              Browse our extensive collection by category
            </p>
          </div>
          <div className="w-full md:w-1/3 mt-4 md:mt-0">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search categories..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCategories.map((category) => (
            <Link 
              key={category.id} 
              to={`/books?category=${category.name.toLowerCase()}`}
              className="hover:scale-105 transition-transform"
            >
              <div className={`rounded-lg p-6 text-center ${category.color}`}>
                <div className="text-4xl mb-2">{category.icon}</div>
                <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                <p className="text-sm mb-2 line-clamp-2">{category.description}</p>
                <p className="text-sm font-medium">{category.count} books</p>
              </div>
            </Link>
          ))}
        </div>
        
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <h2 className="text-xl font-medium">No categories found matching your search</h2>
            <p className="text-muted-foreground mt-2">Try different keywords or browse all categories</p>
          </div>
        )}
      </div>
    </AppLayout>
  );
};

export default Categories;
