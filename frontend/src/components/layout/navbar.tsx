
import { useState } from "react";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Globe, LogOut, User, Search } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useShoppingCart } from "@/hooks/use-shopping-cart";
import { useLanguage } from "@/hooks/use-language";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartItemsCount } = useShoppingCart();
  const { language, setLanguage, t } = useLanguage();
  const { user, logout } = useAuth();

  // Mock search results
  const searchResults = [
    { type: "book", id: 1, title: "The Silent Echo", author: "Maria Johnson" },
    { type: "book", id: 2, title: "Beyond the Horizon", author: "James Peterson" },
    { type: "book", id: 3, title: "Whispers in the Dark", author: "Elena Rodriguez" },
    { type: "publisher", id: 1, title: "Novel Horizons" },
    { type: "publisher", id: 2, title: "Tech Insights Press" },
    { type: "category", id: 1, title: "Fiction" },
    { type: "category", id: 2, title: "Science Fiction" },
  ];

  const filteredResults = searchQuery.length > 1
    ? searchResults.filter(
        result => result.title.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  // Get initials for avatar fallback
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Get dashboard link based on user role
  const getDashboardLink = () => {
    if (!user) return '/login';
    
    switch (user.role) {
      case 'reader':
        return '/dashboard/reader';
      case 'publisher':
        return '/dashboard/publisher';
      case 'admin':
        return '/dashboard/admin';
      default:
        return '/login';
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link 
            to="/" 
            className="flex items-center gap-2 font-bold text-2xl"
          >
            <div className="w-8 h-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="2" y="4" width="28" height="24" rx="2" stroke="#2563eb" strokeWidth="2"/>
                <path d="M9 4V28M16 8H23" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
                <path d="M16 12H21" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
                <path d="M16 16H19" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <span className="text-blue-600">Bookly</span>
          </Link>
          <div className="hidden md:flex gap-6">
            <Link to="/books" className="text-muted-foreground hover:text-foreground transition-colors">
              {t("nav.books")}
            </Link>
            <Link to="/audiobooks" className="text-muted-foreground hover:text-foreground transition-colors">
              {t("nav.audiobooks")}
            </Link>
            <Link to="/events" className="text-muted-foreground hover:text-foreground transition-colors">
              {t("nav.events")}
            </Link>
          </div>
        </div>

        <div className="relative md:w-[350px] lg:w-[450px] hidden md:flex">
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute left-2 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            tabIndex={-1}
          >
            <Search className="h-5 w-5" />
          </Button>
          <Input 
            className="pl-10 pr-4 w-full rounded-full border border-input" 
            placeholder="Search books, authors, publishers..."
            onClick={() => setSearchOpen(true)}
            readOnly
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Search Button for Mobile */}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            className="md:hidden"
          >
            <Search className="h-5 w-5" />
          </Button>

          {/* Language Switcher */}
          <div className="relative">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("en")}>
                  {language === "en" && "✓ "}English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("fr")}>
                  {language === "fr" && "✓ "}Français
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("ar")}>
                  {language === "ar" && "✓ "}العربية
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Shopping Cart */}
          <Link to="/cart" className="relative">
            <Button variant="ghost" size="icon">
              <ShoppingCart className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <Badge variant="blue" className="absolute -top-1 -right-1 px-1.5 min-w-[1.5rem] h-5 flex items-center justify-center rounded-full">
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
          </Link>

          <ThemeToggle />
          
          {/* User menu or login/signup buttons */}
          {user ? (
            <div className="hidden md:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:inline-block">{user.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem>
                    <Link to={getDashboardLink()} className="flex w-full">
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to="/profile" className="flex w-full">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link to="/settings" className="flex w-full">
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log Out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost">{t("nav.signIn")}</Button>
              </Link>
              <Link to="/register">
                <Button className="blue-gradient">{t("nav.signUp")}</Button>
              </Link>
            </div>
          )}
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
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
                >
                  <line x1="4" x2="20" y1="12" y2="12" />
                  <line x1="4" x2="20" y1="6" y2="6" />
                  <line x1="4" x2="20" y1="18" y2="18" />
                </svg>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-8">
                {user && (
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                  </div>
                )}
                
                <Link 
                  to="/books" 
                  className="text-lg font-medium" 
                  onClick={() => setIsOpen(false)}
                >
                  {t("nav.books")}
                </Link>
                <Link 
                  to="/audiobooks" 
                  className="text-lg font-medium" 
                  onClick={() => setIsOpen(false)}
                >
                  {t("nav.audiobooks")}
                </Link>
                <Link 
                  to="/events" 
                  className="text-lg font-medium" 
                  onClick={() => setIsOpen(false)}
                >
                  {t("nav.events")}
                </Link>
                <Link 
                  to="/cart" 
                  className="text-lg font-medium" 
                  onClick={() => setIsOpen(false)}
                >
                  {t("nav.cart")}
                </Link>
                
                {user ? (
                  <>
                    <Link 
                      to={getDashboardLink()} 
                      className="text-lg font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <Button 
                      variant="outline" 
                      className="w-full mt-4" 
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log Out
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 mt-4">
                    <Link to="/login" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full">
                        {t("nav.signIn")}
                      </Button>
                    </Link>
                    <Link to="/register" onClick={() => setIsOpen(false)}>
                      <Button className="w-full blue-gradient">
                        {t("nav.signUp")}
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-[550px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-10 pr-4 w-full rounded-full border border-input"
              placeholder="Search books, authors, publishers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off"
              autoFocus
            />
          </div>
          
          <Command className="rounded-lg border shadow-md mt-4">
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              {searchQuery.length > 1 && (
                <>
                  <CommandGroup heading="Books">
                    {filteredResults
                      .filter(item => item.type === "book")
                      .map(item => (
                        <CommandItem
                          key={`${item.type}-${item.id}`}
                          onSelect={() => {
                            setSearchOpen(false);
                            // Navigate to the book
                            window.location.href = `/books/${item.id}`;
                          }}
                        >
                          <div className="flex flex-col">
                            <span>{item.title}</span>
                            {item.author && (
                              <span className="text-sm text-muted-foreground">by {item.author}</span>
                            )}
                          </div>
                        </CommandItem>
                      ))}
                  </CommandGroup>
                  
                  <CommandGroup heading="Categories">
                    {filteredResults
                      .filter(item => item.type === "category")
                      .map(item => (
                        <CommandItem
                          key={`${item.type}-${item.id}`}
                          onSelect={() => {
                            setSearchOpen(false);
                            // Navigate to the category
                            window.location.href = `/books?category=${item.title.toLowerCase()}`;
                          }}
                        >
                          {item.title}
                        </CommandItem>
                      ))}
                  </CommandGroup>
                  
                  <CommandGroup heading="Publishers">
                    {filteredResults
                      .filter(item => item.type === "publisher")
                      .map(item => (
                        <CommandItem
                          key={`${item.type}-${item.id}`}
                          onSelect={() => {
                            setSearchOpen(false);
                            // Navigate to the publisher
                            window.location.href = `/publishers/${item.id}`;
                          }}
                        >
                          {item.title}
                        </CommandItem>
                      ))}
                  </CommandGroup>
                </>
              )}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </nav>
  );
}
