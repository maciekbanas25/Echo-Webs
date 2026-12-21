export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  category: "food" | "beauty" | "fitness" | "creative" | "automotive" | "trades";
  features: string[];
}

export const projects: Project[] = [
  {
    id: "cafe",
    title: "Café — The Daily Grind",
    description: "Warm, inviting design that turns browsers into regulars. Full menu showcase, hours, and location — everything a coffee shop needs online.",
    image: "/cafe-cover.jpg",
    link: "/cafe",
    category: "food",
    features: ["Menu Display", "Hours & Location", "Online Ordering Ready", "Responsive Design"],
  },
  {
    id: "barber",
    title: "Barber — Halliday's, Heaton",
    description: "A three-chair family shop on Chillingham Road. Shop-sign type, a proper price board, barbers with the days they work, and a booking flow that fills a ticket as you pick.",
    image: "/barber-cover.jpg",
    link: "/barber",
    category: "beauty",
    features: ["Price Board", "Pick Your Barber", "Live Booking Ticket", "Open-Now Status"],
  },
  {
    id: "gym",
    title: "Gym — Kelham Barbell, Sheffield",
    description: "An independent strength gym, coded in bumper-plate colours. A barbell that loads as you scroll, a live weekly timetable with spaces left, real coaches, and a free-session booking that does the selling.",
    image: "/gym-cover.jpg",
    link: "/gym",
    category: "fitness",
    features: ["Live Timetable", "Coach Profiles", "Membership Ledger", "Free Session Booking"],
  },
  {
    id: "photographer",
    title: "Photographer — Sarah Chen",
    description: "Clean, editorial aesthetic that lets the work speak. A full gallery, service packages, and testimonials — a site that books clients on autopilot.",
    image: "/photographer-cover.jpg",
    link: "/photographer",
    category: "creative",
    features: ["Portfolio Gallery", "Package Pricing", "Booking System", "Client Testimonials"],
  },
  {
    id: "car-detailer",
    title: "Car Detailing — Car Detailer",
    description: "An editorial, gallery-grade studio site built around one idea: the flawless finish. A spinning 3D hero, paint-correction storytelling, before/after reveals, and a booking flow that turns lookers into appointments.",
    image: "/car-detailer-cover.jpg",
    link: "/car-detailer",
    category: "automotive",
    features: ["Service Packages", "Before/After Gallery", "Online Booking", "Contact CTA"],
  },
  {
    id: "tradesman",
    title: "Landscaping — Maple & Moss",
    description: "Quiet-luxury estate design with a cinematic drone-footage hero, a live quote builder that prices the job as you tap, and a real project gallery. Built to turn local searches into booked site visits.",
    image: "/tradesman-cover.jpg",
    link: "/tradesman",
    category: "trades",
    features: ["Drone-Video Hero", "Live Quote Builder", "Project Gallery", "Seasonal Care Plans"],
  },
  {
    id: "restaurant",
    title: "Restaurant — Ember & Flame",
    description: "Rich, appetite-driven design with a real food gallery, tabbed menu, reservations, and delivery links. Exactly what a restaurant needs to fill tables.",
    image: "/restaurant-cover.jpg",
    link: "/restaurant",
    category: "food",
    features: ["Menu Display", "Reservations", "Delivery Links", "Gallery"],
  },
  {
    id: "beauty-salon",
    title: "Beauty Salon — Blush & Bloom",
    description: "Soft, elegant design tailored for nail techs, lash artists, and beauty pros. Service pricing, a photo gallery, and a booking CTA that keeps the diary full.",
    image: "/beauty-salon-cover.jpg",
    link: "/beauty-salon",
    category: "beauty",
    features: ["Service Pricing", "Before/After Gallery", "Instagram Feed", "Online Booking"],
  },
];

export const categories = [
  { id: "all", label: "All Projects" },
  { id: "food", label: "Food & Beverage" },
  { id: "beauty", label: "Beauty & Grooming" },
  { id: "fitness", label: "Fitness" },
  { id: "creative", label: "Creative" },
  { id: "automotive", label: "Automotive" },
  { id: "trades", label: "Trades & Services" },
];
