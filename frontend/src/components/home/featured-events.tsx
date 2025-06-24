
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

// Mock data for featured events
const featuredEvents = [
  {
    id: 1,
    title: "Author Spotlight: Maria Johnson",
    date: "May 15, 2025",
    time: "7:00 PM",
    description: "Join us for a virtual meet-and-greet with bestselling author Maria Johnson.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Book Club Discussion: Beyond the Horizon",
    date: "May 20, 2025",
    time: "6:30 PM",
    description: "An in-depth discussion about James Peterson's latest science fiction epic.",
    image: "https://images.unsplash.com/photo-1582617874003-011074a50e33?q=80&w=2671&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Writing Workshop: Crafting Compelling Characters",
    date: "May 25, 2025",
    time: "2:00 PM",
    description: "Learn techniques to create memorable characters from professional writers.",
    image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2670&auto=format&fit=crop",
  },
];

export function FeaturedEvents() {
  return (
    <section className="py-12 md:py-16 lg:py-24 bg-secondary/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Upcoming Events
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Connect with authors and fellow readers at our virtual events.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <Card key={event.id}>
              <div className="aspect-[16/9] relative">
                <img
                  src={event.image}
                  alt={event.title}
                  className="object-cover w-full h-full rounded-t-lg"
                />
              </div>
              <CardHeader className="p-4">
                <CardTitle className="line-clamp-1">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mr-2"
                  >
                    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                    <line x1="16" x2="16" y1="2" y2="6" />
                    <line x1="8" x2="8" y1="2" y2="6" />
                    <line x1="3" x2="21" y1="10" y2="10" />
                  </svg>
                  {event.date} at {event.time}
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {event.description}
                </p>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Link to={`/events/${event.id}`} className="w-full">
                  <Button className="w-full">Learn More</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
        <div className="flex justify-center mt-12">
          <Link to="/events">
            <Button size="lg">
              View All Events
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
