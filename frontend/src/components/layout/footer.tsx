
import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="border-t py-10 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Link to="/" className="flex items-center gap-2 font-bold text-2xl">
              <span className="blue-gradient p-1 rounded">B</span>
              <span>Bookly</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your digital book fair platform. Discover, read, and engage with books and authors.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-medium">Resources</h3>
            <Link to="/books" className="text-sm text-muted-foreground hover:text-foreground">
              Books
            </Link>
            <Link to="/audiobooks" className="text-sm text-muted-foreground hover:text-foreground">
              Audiobooks
            </Link>
            <Link to="/events" className="text-sm text-muted-foreground hover:text-foreground">
              Events
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-medium">Company</h3>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground">
              About
            </Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-foreground">
              Contact
            </Link>
            <Link to="/careers" className="text-sm text-muted-foreground hover:text-foreground">
              Careers
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-medium">Legal</h3>
            <Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground">
              Terms of Service
            </Link>
            <Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground">
              Privacy Policy
            </Link>
            <Link to="/cookies" className="text-sm text-muted-foreground hover:text-foreground">
              Cookie Policy
            </Link>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Bookly. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
