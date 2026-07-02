export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    title: "React Conference 2026",
    image: "/images/event1.png",
    slug: "react-conference-2026",
    location: "Kathmandu, Nepal",
    date: "15 Aug 2026",
    time: "10:00 AM",
  },
  {
    title: "Next.js Developer Meetup",
    image: "/images/event2.png",
    slug: "nextjs-developer-meetup",
    location: "Pokhara, Nepal",
    date: "22 Aug 2026",
    time: "2:00 PM",
  },
  {
    title: "AI & Machine Learning Summit",
    image: "/images/event3.png",
    slug: "ai-ml-summit",
    location: "Lalitpur, Nepal",
    date: "5 Sep 2026",
    time: "9:30 AM",
  },
  {
    title: "JavaScript Bootcamp",
    image: "/images/event4.png",
    slug: "javascript-bootcamp",
    location: "Chitwan, Nepal",
    date: "12 Sep 2026",
    time: "11:00 AM",
  },
  {
    title: "Full Stack Hackathon",
    image: "/images/event5.png",
    slug: "fullstack-hackathon",
    location: "Biratnagar, Nepal",
    date: "25 Sep 2026",
    time: "8:00 AM",
  },
  {
    title: "Cloud Computing Workshop",
    image: "/images/event6.png",
    slug: "cloud-computing-workshop",
    location: "Butwal, Nepal",
    date: "10 Oct 2026",
    time: "1:00 PM",
  },
];