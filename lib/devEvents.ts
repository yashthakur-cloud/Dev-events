export type DevEvent = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

// Dates and locations are from the event organizers' official sites.
export const upcomingDevEvents: DevEvent[] = [
  {
    // https://fosdem.org/2027/
    title: "FOSDEM 2027",
    image: "/images/event1.png",
    slug: "fosdem-2027",
    location: "Brussels, Belgium",
    date: "January 30–31, 2027",
    time: "Schedule TBA",
  },
  {
    // https://gdconf.com/article/dear-gdc-community/
    title: "GDC Festival of Gaming 2027",
    image: "/images/event5.png",
    slug: "gdc-festival-of-gaming-2027",
    location: "San Francisco, California",
    date: "March 1–4, 2027",
    time: "Schedule TBA",
  },
  {
    // https://www.nvidia.com/gtc/faq/
    title: "NVIDIA GTC 2027",
    image: "/images/event2.png",
    slug: "nvidia-gtc-2027",
    location: "San Jose, California + online",
    date: "March 14–18, 2027",
    time: "Schedule TBA",
  },
  {
    // https://events.linuxfoundation.org/kubecon-cloudnativecon-europe/
    title: "KubeCon + CloudNativeCon Europe 2027",
    image: "/images/event3.png",
    slug: "kubecon-cloudnativecon-europe-2027",
    location: "Barcelona, Spain",
    date: "March 15–18, 2027",
    time: "Schedule TBA",
  },
  {
    // https://us.pycon.org/2027/
    title: "PyCon US 2027",
    image: "/images/event4.png",
    slug: "pycon-us-2027",
    location: "Long Beach, California",
    date: "May 12–18, 2027",
    time: "Schedule TBA",
  },
  {
    // https://events.linuxfoundation.org/open-source-summit-north-america/
    title: "Open Source Summit North America 2027",
    image: "/images/event6.png",
    slug: "open-source-summit-north-america-2027",
    location: "Vancouver, Canada",
    date: "May 17–19, 2027",
    time: "Schedule TBA",
  },
];

export default upcomingDevEvents;
