
export function Features() {
  const features = [
    {
      title: "Digital Books",
      description: "Access thousands of digital books across various genres, readable on any device.",
      icon: (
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
          className="h-10 w-10"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
    },
    {
      title: "Audiobooks",
      description: "Listen to professionally narrated audiobooks on-the-go for a hands-free reading experience.",
      icon: (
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
          className="h-10 w-10"
        >
          <path d="M18.586 20H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2v10.5a.5.5 0 0 0 .5.5.5.5 0 0 0 .5-.5V6h2v10.5a.5.5 0 0 0 .5.5.5.5 0 0 0 .5-.5V6h2v10.5a.5.5 0 0 0 .5.5.5.5 0 0 0 .5-.5V6h2.586a1 1 0 0 1 .707.293l3.414 3.414a1 1 0 0 1 .293.707V18a2 2 0 0 1-2 2Z" />
        </svg>
      ),
    },
    {
      title: "Virtual Events",
      description: "Participate in author meet-ups, book clubs, and writing workshops from anywhere.",
      icon: (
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
          className="h-10 w-10"
        >
          <path d="M7 22a5 5 0 0 1-2-4" />
          <path d="M14 22a5 5 0 0 0 2-4" />
          <rect width="14" height="14" x="5" y="3" rx="2" />
          <path d="M12 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
          <path d="M9 14v-1a3 3 0 0 1 6 0v1" />
        </svg>
      ),
    },
    {
      title: "For Publishers",
      description: "Share your books with the world, track sales, and connect directly with your readers.",
      icon: (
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
          className="h-10 w-10"
        >
          <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
            Why Choose Bookly
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed max-w-[800px]">
            Our platform offers a unique digital reading experience with features designed for readers and publishers alike.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 border rounded-lg bg-background hover:shadow-md transition-shadow"
            >
              <div className="mb-4 text-primary">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
