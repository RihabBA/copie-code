
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Events = () => {
  // Dummy data for events
  const upcomingEvents = [
    {
      id: 1,
      title: "Author Spotlight: Maria Johnson",
      date: "May 15, 2025",
      time: "7:00 PM",
      description: "Join us for a virtual meet-and-greet with bestselling author Maria Johnson. She'll discuss her latest book 'The Silent Echo' and answer questions from readers.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2670&auto=format&fit=crop",
      host: "Bookly Editorial Team",
      attendees: 47,
    },
    {
      id: 2,
      title: "Book Club Discussion: Beyond the Horizon",
      date: "May 20, 2025",
      time: "6:30 PM",
      description: "An in-depth discussion about James Peterson's latest science fiction epic. Come prepared to share your thoughts and theories about the unexpected ending!",
      image: "https://images.unsplash.com/photo-1582617874003-011074a50e33?q=80&w=2671&auto=format&fit=crop",
      host: "SciFi Book Club",
      attendees: 28,
    },
    {
      id: 3,
      title: "Writing Workshop: Crafting Compelling Characters",
      date: "May 25, 2025",
      time: "2:00 PM",
      description: "Learn techniques to create memorable characters from professional writers. This workshop will include practical exercises and feedback sessions.",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2670&auto=format&fit=crop",
      host: "Writers Guild",
      attendees: 35,
    },
    {
      id: 4,
      title: "Poetry Reading Night",
      date: "June 3, 2025",
      time: "8:00 PM",
      description: "Join us for an evening of poetry readings by emerging and established poets. Feel free to bring your own poems to share during the open mic session.",
      image: "https://images.unsplash.com/photo-1610513320995-1ad4bbf25e55?q=80&w=2670&auto=format&fit=crop",
      host: "Poetry Enthusiasts",
      attendees: 22,
    },
  ];

  const pastEvents = [
    {
      id: 5,
      title: "Book Launch: The Great Adventure",
      date: "April 10, 2025",
      time: "6:00 PM",
      description: "Join us for the virtual launch of 'The Great Adventure' with a live Q&A session with the author.",
      image: "https://images.unsplash.com/photo-1544927690-68b8d72435e8?q=80&w=2670&auto=format&fit=crop",
      host: "Adventure Books Publishing",
      attendees: 98,
    },
    {
      id: 6,
      title: "Interview with Bestselling Author Thomas Wright",
      date: "April 5, 2025",
      time: "7:30 PM",
      description: "An exclusive interview with Thomas Wright discussing his creative process and upcoming projects.",
      image: "https://images.unsplash.com/photo-1560439514-e960a3ef5019?q=80&w=2670&auto=format&fit=crop",
      host: "Bookly Interviews",
      attendees: 76,
    },
  ];

  const handleRegister = (eventId) => {
    toast.success("Registration successful! Check your email for the event link.");
  };

  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <h1 className="text-3xl font-bold mb-2">Literary Events</h1>
        <p className="text-muted-foreground mb-8">
          Connect with authors and fellow readers at our virtual events.
        </p>
        
        <Tabs defaultValue="upcoming">
          <TabsList className="mb-6">
            <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
            <TabsTrigger value="past">Past Events</TabsTrigger>
          </TabsList>
          
          <TabsContent value="upcoming">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((event) => (
                <Card key={event.id}>
                  <div className="aspect-video relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="object-cover w-full h-full rounded-t-lg"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{event.title}</CardTitle>
                    <div className="flex flex-col mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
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
                      <div className="flex items-center mt-1">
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
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        Hosted by {event.host} · {event.attendees} attendees
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      className="w-full blue-gradient"
                      onClick={() => handleRegister(event.id)}
                    >
                      Register for Event
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="past">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastEvents.map((event) => (
                <Card key={event.id} className="opacity-90">
                  <div className="aspect-video relative">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="object-cover w-full h-full rounded-t-lg filter grayscale"
                    />
                    <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground text-xs px-2 py-1 rounded-full">
                      Past Event
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle>{event.title}</CardTitle>
                    <div className="flex flex-col mt-2 text-sm text-muted-foreground">
                      <div className="flex items-center">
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
                      <div className="flex items-center mt-1">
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
                          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>
                        Hosted by {event.host} · {event.attendees} attendees
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button 
                      variant="outline"
                      className="w-full"
                    >
                      Watch Recording
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Events;
