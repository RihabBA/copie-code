
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";
import { Calendar, MapPin, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "sonner";

const EventDetail = () => {
  const { id } = useParams();
  const [isRegistered, setIsRegistered] = useState(false);
  
  // Mock data for events
  const events = [
    {
      id: "1",
      title: "Author Spotlight: Maria Johnson",
      date: "May 15, 2025",
      time: "7:00 PM",
      duration: "1 hour",
      location: "Virtual Event",
      description: "Join us for a virtual meet-and-greet with bestselling author Maria Johnson.",
      longDescription: "We're thrilled to welcome Maria Johnson, the acclaimed author of 'The Silent Echo,' for an intimate virtual conversation about her writing journey, creative process, and the inspirations behind her bestselling works. This event offers a unique opportunity to hear directly from one of today's most compelling storytellers as she discusses her approach to crafting unforgettable characters and gripping narratives. The session will include a reading from her latest work, followed by a moderated Q&A where attendees will have the chance to ask questions directly to the author.",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2670&auto=format&fit=crop",
      host: "Sarah Richards, Literary Editor",
      attendees: 47,
      maxAttendees: 100,
      type: "Author Interview",
      requirements: "A reliable internet connection and a device for joining the virtual meeting.",
    },
    {
      id: "2",
      title: "Book Club Discussion: Beyond the Horizon",
      date: "May 20, 2025",
      time: "6:30 PM",
      duration: "1.5 hours",
      location: "Virtual Event",
      description: "An in-depth discussion about James Peterson's latest science fiction epic.",
      longDescription: "Calling all science fiction enthusiasts and fans of James Peterson's work! Join our virtual book club for an engaging discussion of 'Beyond the Horizon,' Peterson's groundbreaking exploration of interstellar travel and human consciousness. Our session will dive deep into the novel's key themes, character development, and the scientific concepts that underpin the narrative. Whether you're a longtime fan of Peterson's work or new to his writing, this discussion offers insights into one of this year's most talked-about sci-fi releases. The event will be moderated by Dr. Alan Foster, professor of Science Fiction Literature, who will guide the conversation and offer expert analysis.",
      image: "https://images.unsplash.com/photo-1582617874003-011074a50e33?q=80&w=2671&auto=format&fit=crop",
      host: "Dr. Alan Foster, Professor of Science Fiction Literature",
      attendees: 35,
      maxAttendees: 50,
      type: "Book Discussion",
      requirements: "Participants should have read 'Beyond the Horizon' prior to the event.",
    },
    {
      id: "3",
      title: "Writing Workshop: Crafting Compelling Characters",
      date: "May 25, 2025",
      time: "2:00 PM",
      duration: "2 hours",
      location: "Virtual Event",
      description: "Learn techniques to create memorable characters from professional writers.",
      longDescription: "Character development is at the heart of any great story. In this interactive workshop, award-winning authors Emily Chen and David Morales will share their expertise on creating multidimensional characters that captivate readers. Participants will learn practical techniques for developing character backstories, crafting authentic dialogue, and creating meaningful character arcs. The workshop includes guided writing exercises, personalized feedback, and actionable strategies that writers of all levels can apply to their work immediately. Whether you're working on a novel, short story, or screenplay, this session will help you bring your characters to life in ways that resonate with your audience.",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=2670&auto=format&fit=crop",
      host: "Emily Chen and David Morales, Authors",
      attendees: 28,
      maxAttendees: 30,
      type: "Workshop",
      requirements: "A notebook or digital device for writing exercises. Basic writing experience recommended.",
    },
  ];
  
  const event = events.find(e => e.id === id);
  
  if (!event) {
    return (
      <AppLayout>
        <div className="container py-12 px-4 md:px-6 text-center">
          <h1 className="text-3xl font-bold mb-6">Event not found</h1>
          <Link to="/events">
            <Button>Back to Events</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }
  
  const handleRegister = () => {
    setIsRegistered(true);
    toast.success(`You have successfully registered for "${event.title}"`);
  };
  
  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h1 className="text-3xl font-bold mb-4">{event.title}</h1>
            <Badge className="mb-6">{event.type}</Badge>
            
            <div className="aspect-[16/9] relative mb-8">
              <img
                src={event.image}
                alt={event.title}
                className="object-cover w-full h-full rounded-lg"
              />
            </div>
            
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">About this event</h2>
                <p className="text-muted-foreground">{event.longDescription}</p>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-2">Host</h2>
                <p className="text-muted-foreground">{event.host}</p>
              </div>
              
              <div>
                <h2 className="text-xl font-semibold mb-2">Requirements</h2>
                <p className="text-muted-foreground">{event.requirements}</p>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-1">
            <div className="border rounded-lg p-6 sticky top-24">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <h3 className="font-medium">Date and time</h3>
                    <p className="text-sm text-muted-foreground">{event.date}</p>
                    <p className="text-sm text-muted-foreground">{event.time} ({event.duration})</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <h3 className="font-medium">Location</h3>
                    <p className="text-sm text-muted-foreground">{event.location}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <h3 className="font-medium">Duration</h3>
                    <p className="text-sm text-muted-foreground">{event.duration}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <h3 className="font-medium">Attendees</h3>
                    <p className="text-sm text-muted-foreground">
                      {event.attendees} registered (max {event.maxAttendees})
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 space-y-4">
                {isRegistered ? (
                  <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-900 p-4 rounded-md text-center">
                    <p className="text-green-800 dark:text-green-300 font-medium">
                      You're registered!
                    </p>
                    <p className="text-green-700 dark:text-green-400 text-sm mt-1">
                      Event details have been sent to your email
                    </p>
                  </div>
                ) : (
                  <Button 
                    className="w-full blue-gradient"
                    onClick={handleRegister}
                    disabled={event.attendees >= event.maxAttendees}
                  >
                    {event.attendees >= event.maxAttendees ? "Event Full" : "Register Now"}
                  </Button>
                )}
                
                <Button variant="outline" className="w-full">
                  Add to Calendar
                </Button>
                
                <Button variant="link" className="w-full">
                  Share Event
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default EventDetail;
