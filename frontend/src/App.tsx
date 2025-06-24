
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { ShoppingCartProvider } from "@/hooks/use-shopping-cart";
import { LanguageProvider } from "@/hooks/use-language";
import { AuthProvider } from "@/hooks/use-auth";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyEmail from "./pages/auth/VerifyEmail";
import Cart from "./pages/Cart";
import Books from "./pages/Books";
import Audiobooks from "./pages/Audiobooks";
import Events from "./pages/Events";
import News from "./pages/News";
import Categories from "./pages/Categories";
import Publishers from "./pages/Publishers";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import ReaderDashboard from "./pages/dashboard/Reader";
import PublisherDashboard from "./pages/dashboard/Publisher";
import AdminDashboard from "./pages/dashboard/Admin";
import PublisherDetail from "./pages/publishers/PublisherDetail";
import NewsDetail from "./pages/news/NewsDetail";
import EventDetail from "./pages/events/EventDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="light">
      <BrowserRouter>
        <LanguageProvider>
          <AuthProvider>
            <ShoppingCartProvider>
              <TooltipProvider>
                <Toaster />
                <Sonner />
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/verify-email" element={<VerifyEmail />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/books" element={<Books />} />
                  <Route path="/audiobooks" element={<Audiobooks />} />
                  <Route path="/events" element={<Events />} />
                  <Route path="/events/:id" element={<EventDetail />} />
                  <Route path="/news" element={<News />} />
                  <Route path="/news/:id" element={<NewsDetail />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/publishers" element={<Publishers />} />
                  <Route path="/publishers/:id" element={<PublisherDetail />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/dashboard/reader" element={<ReaderDashboard />} />
                  <Route path="/dashboard/publisher" element={<PublisherDashboard />} />
                  <Route path="/dashboard/admin" element={<AdminDashboard />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </TooltipProvider>
            </ShoppingCartProvider>
          </AuthProvider>
        </LanguageProvider>
      </BrowserRouter>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
