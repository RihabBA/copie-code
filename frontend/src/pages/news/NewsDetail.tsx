
import { AppLayout } from "@/components/layout/app-layout";
import { Button } from "@/components/ui/button";
import { Link, useParams } from "react-router-dom";

const NewsDetail = () => {
  const { id } = useParams();
  
  // Mock data for news item
  const newsItems = [
    {
      id: "1",
      title: "Bookly Partners with Leading Publishers",
      date: "May 1, 2025",
      description: "Bookly announces strategic partnerships with five major publishing houses to expand our digital catalog.",
      content: `
        <p>Bookly is thrilled to announce strategic partnerships with five major publishing houses, significantly expanding our digital catalog and bringing more diverse content to our readers worldwide.</p>
        
        <p>The partnerships include collaborations with Novel Horizons, Tech Insights Press, Wellness Publications, Global Academic Press, and Literacy Foundations. These alliances will add over 50,000 new titles to our platform in the coming months, spanning genres from contemporary fiction to specialized academic resources.</p>
        
        <p>"This marks a significant milestone in Bookly's mission to make quality literature accessible to everyone," said our CEO. "These partnerships reflect our commitment to offering diverse, enriching content to our growing community of readers."</p>
        
        <p>As part of these collaborations, Bookly will feature exclusive releases, author interviews, and special promotions throughout the year. The first wave of new titles will be available starting next month, with regular updates to follow.</p>
        
        <p>Stay tuned for more exciting announcements as we continue to grow our library and enhance your reading experience!</p>
      `,
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2670&auto=format&fit=crop",
    },
    {
      id: "2",
      title: "New Audio Reading Features Released",
      date: "April 27, 2025",
      description: "Our latest platform update includes enhanced audio playback controls and bookmarking features.",
      content: `
        <p>We're excited to announce the release of our enhanced audio reading features, designed to elevate your audiobook experience on Bookly.</p>
        
        <p>The update includes sophisticated playback controls that allow for variable speed adjustment (0.5x to 3x), chapter navigation, and a sleep timer with custom duration options. We've also introduced a new bookmarking system that synchronizes across all your devices, making it easier than ever to pick up exactly where you left off.</p>
        
        <p>Our development team has focused on improving audio quality as well, with adaptive bitrate streaming that adjusts to your connection speed and enhanced sound processing for clearer narration.</p>
        
        <p>These features were developed in response to valuable feedback from our community. "We're committed to continuously improving the Bookly experience," said our Head of Product. "These audio enhancements reflect our dedication to making digital reading more accessible, convenient, and enjoyable."</p>
        
        <p>The update is available now across all platforms. Simply update your app to access these new features and enhance your audiobook experience.</p>
      `,
      image: "https://images.unsplash.com/photo-1487537023671-8dce1a785863?q=80&w=2670&auto=format&fit=crop",
    },
    {
      id: "3",
      title: "Bookly Reaches 1 Million Registered Users",
      date: "April 20, 2025",
      description: "We're celebrating a major milestone as our community grows to over one million members worldwide.",
      content: `
        <p>Bookly is proud to announce that we've reached a significant milestone: one million registered users worldwide!</p>
        
        <p>Since our launch, we've been on a mission to make digital reading more accessible, engaging, and community-oriented. Today's milestone is a testament to the growing community of book lovers who have embraced our platform.</p>
        
        <p>"We're incredibly grateful to every reader who has made Bookly part of their literary journey," said our founder. "This milestone isn't just about numbers—it represents a million unique relationships with literature that we've helped facilitate."</p>
        
        <p>To celebrate this achievement, we're launching a week-long celebration with special promotions, including free credits for select titles, exclusive author events, and community reading challenges with prizes.</p>
        
        <p>We're also using this opportunity to give back. For every book purchased during our celebration week, Bookly will donate a digital book to educational programs in underserved communities.</p>
        
        <p>Thank you for being part of our journey to one million readers. We're excited about the chapters yet to come as we continue growing and enhancing the Bookly experience for readers everywhere.</p>
      `,
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2574&auto=format&fit=crop",
    },
  ];
  
  const newsItem = newsItems.find(item => item.id === id);
  
  if (!newsItem) {
    return (
      <AppLayout>
        <div className="container py-12 px-4 md:px-6 text-center">
          <h1 className="text-3xl font-bold mb-6">News item not found</h1>
          <Link to="/news">
            <Button>Back to News</Button>
          </Link>
        </div>
      </AppLayout>
    );
  }
  
  return (
    <AppLayout>
      <div className="container py-12 px-4 md:px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-muted-foreground mb-2">{newsItem.date}</p>
          <h1 className="text-3xl font-bold mb-6">{newsItem.title}</h1>
          
          <div className="aspect-[16/9] relative mb-8">
            <img
              src={newsItem.image}
              alt={newsItem.title}
              className="object-cover w-full h-full rounded-lg"
            />
          </div>
          
          <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: newsItem.content }} />
          
          <div className="mt-12 flex justify-between">
            <Link to="/news">
              <Button variant="outline">Back to News</Button>
            </Link>
            
            <div className="flex gap-4">
              <Button variant="outline">Share</Button>
              <Button>Read Related</Button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default NewsDetail;
