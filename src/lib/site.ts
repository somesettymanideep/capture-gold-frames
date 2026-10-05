import galBaby from "@/assets/gal-baby.jpg.asset.json";
import galBirthday from "@/assets/gal-birthday.jpg.asset.json";
import heroWedding from "@/assets/hero-wedding.jpg.asset.json";
import heroPalace from "@/assets/hero-palace.jpg.asset.json";
import heroCouple from "@/assets/hero-couple.jpg.asset.json";
import heroBridePortrait from "@/assets/hero-bride-portrait.jpg.asset.json";
import heroOne from "@/assets/hero-1.jpg";
import heroTwo from "@/assets/hero-2.jpg";
import heroThree from "@/assets/hero-3.jpg";
import svcWedding from "@/assets/svc-wedding.jpg";
import svcPrewedding from "@/assets/svc-prewedding.jpg";
import svcEvent from "@/assets/svc-event.jpg";
import svcPortrait from "@/assets/svc-portrait.jpg";
import svcCandid from "@/assets/svc-candid.jpg";
import svcCinematic from "@/assets/svc-cinematic.jpg";
import galOne from "@/assets/gal-1.jpg";
import galTwo from "@/assets/gal-2.jpg";
import galThree from "@/assets/gal-3.jpg";
import galFour from "@/assets/gal-4.jpg";
import galFive from "@/assets/gal-5.jpg";

/** Central site configuration — edit contact details here. */
export const site = {
  name: "UB Capture Photography",
  tagline: "Frames That Speak",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  /** Digits only, international format, no + or spaces. */
  whatsappNumber: "919876543210",
  email: "hello@ubcapture.com",
  location: "Studio 12, Park Street, Kolkata, West Bengal, India",
  mapQuery: "Park Street, Kolkata, West Bengal, India",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
  },
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "Contact", to: "/contact" },
] as const;

export const heroSlides = [
  {
    image: heroOne,
    heading: "Every Moment Deserves to Be Remembered.",
    description:
      "We capture authentic emotions, timeless moments, and unforgettable stories through the art of photography.",
    primary: { label: "View Portfolio", to: "/portfolio" as const },
    secondary: { label: "Book a Consultation", to: "/contact" as const },
    alt: "Bride and groom silhouetted in warm golden light beneath an ornate arch",
  },
  {
    image: heroTwo,
    heading: "Turning Moments Into Memories.",
    description:
      "From intimate celebrations to grand occasions, we create photographs that tell your story beautifully.",
    primary: { label: "Explore Our Work", to: "/portfolio" as const },
    secondary: { label: "Get in Touch", to: "/contact" as const },
    alt: "Elegant couple embracing at dusk with a city skyline behind them",
  },
  {
    image: heroThree,
    heading: "Frames That Speak.",
    description:
      "Artistic photography crafted with emotion, creativity, and attention to every detail.",
    primary: { label: "Discover Our Services", to: "/services" as const },
    secondary: { label: "Book Now", to: "/contact" as const },
    alt: "Candid celebration photograph with dancing guests and golden bokeh lights",
  },
  {
    image: heroWedding.url,
    heading: "Love, In Full Bloom.",
    description:
      "Joyful wedding celebrations filled with laughter, blessings, and colour — captured exactly as they happened.",
    primary: { label: "View Portfolio", to: "/portfolio" as const },
    secondary: { label: "Book a Consultation", to: "/contact" as const },
    alt: "Bride and groom laughing as rose petals rain down during their wedding celebration",
  },
  {
    image: heroPalace.url,
    heading: "Timeless Stories, Beautifully Told.",
    description:
      "Romantic pre-wedding portraits set against glowing palaces and moonlit architecture.",
    primary: { label: "Explore Our Work", to: "/portfolio" as const },
    secondary: { label: "Get in Touch", to: "/contact" as const },
    alt: "Couple in traditional attire gazing at each other before an illuminated palace at night",
  },
  {
    image: heroCouple.url,
    heading: "Your Story, Our Lens.",
    description:
      "Relaxed, candid couple sessions that let your personalities shine in every frame.",
    primary: { label: "Discover Our Services", to: "/services" as const },
    secondary: { label: "Book Now", to: "/contact" as const },
    alt: "Couple in white outfits smiling on a red bridge in front of a brick cottage",
  },
  {
    image: heroBridePortrait.url,
    heading: "Tradition, Captured Beautifully.",
    description:
      "Classic portraits rich with colour, culture and jewellery — every ritual framed with elegance and grace.",
    primary: { label: "View Portfolio", to: "/portfolio" as const },
    secondary: { label: "Book a Consultation", to: "/contact" as const },
    alt: "Bride in a purple silk saree with gold jewellery before a red and gold lotus floral backdrop",
  },
];

export type ServiceKey =
  | "wedding"
  | "pre-wedding"
  | "event"
  | "portrait"
  | "candid"
  | "cinematic";

export const services: Array<{
  key: ServiceKey;
  title: string;
  short: string;
  long: string;
  features: string[];
  image: string;
  alt: string;
}> = [
  {
    key: "wedding",
    title: "Wedding Photography",
    short:
      "Capture every emotion, celebration, and unforgettable moment of your special day.",
    long: "Capture every emotion from the first look to the final celebration. We document your wedding day as it unfolds — the quiet glances, the rituals, the laughter — with a calm, unobtrusive presence.",
    features: [
      "Full-day documentary coverage",
      "Two photographers on request",
      "Colour-graded curated gallery",
      "Premium album design",
    ],
    image: svcWedding,
    alt: "Bride and groom exchanging rings in warm candlelight",
  },
  {
    key: "pre-wedding",
    title: "Pre-Wedding Photography",
    short: "Creative and cinematic pre-wedding sessions designed around your story.",
    long: "Creative locations, natural emotions, and cinematic storytelling. We plan each pre-wedding session around the two of you — the mood, the light, the place that means something.",
    features: [
      "Location scouting & concept",
      "Golden hour scheduling",
      "Wardrobe direction",
      "Cinematic colour grade",
    ],
    image: svcPrewedding,
    alt: "Couple embracing in a misty field at golden hour",
  },
  {
    key: "event",
    title: "Event Photography",
    short:
      "Professional coverage for celebrations, corporate events, parties, and special occasions.",
    long: "Professional coverage of events and celebrations. From intimate gatherings to large corporate evenings, we deliver clean, well-lit, story-driven coverage on time.",
    features: [
      "Multi-hour event coverage",
      "Low-light specialist lighting",
      "Fast preview delivery",
      "Brand-ready image sets",
    ],
    image: svcEvent,
    alt: "Evening event stage with dramatic lighting and an audience",
  },
  {
    key: "portrait",
    title: "Portrait Photography",
    short: "Elegant individual, couple, family, and professional portraits.",
    long: "Professional and artistic portraits designed around your personality. Studio or on location, we direct gently so the result still looks like you.",
    features: [
      "Studio & location options",
      "Guided posing",
      "Editorial retouching",
      "Print-ready files",
    ],
    image: svcPortrait,
    alt: "Editorial studio portrait of a woman in black with dramatic lighting",
  },
  {
    key: "candid",
    title: "Candid Photography",
    short: "Natural and authentic moments captured without forced poses.",
    long: "Authentic moments captured naturally. No staging, no interruptions — just the real texture of the day, seen through a patient lens.",
    features: [
      "Documentary approach",
      "Discreet coverage",
      "Emotion-first selection",
      "True-to-life colour",
    ],
    image: svcCandid,
    alt: "Guests laughing together under warm string lights",
  },
  {
    key: "cinematic",
    title: "Cinematic Photography",
    short: "Creative visual storytelling with a cinematic photography approach.",
    long: "A creative approach combining composition, lighting, and storytelling. Frames built like film stills, with intent behind every shadow.",
    features: [
      "Cinematic lighting setups",
      "Anamorphic-inspired framing",
      "Film-grade colour science",
      "Story-sequenced gallery",
    ],
    image: svcCinematic,
    alt: "Bride in a flowing gown lit by a single beam of light in a dark hallway",
  },
];

export type GalleryCategory =
  | "Weddings"
  | "Pre-Weddings"
  | "Events"
  | "Portraits"
  | "Candid"
  | "Cinematic";

export type GalleryItem = {
  src: string;
  alt: string;
  category: GalleryCategory;
  tall?: boolean;
  wide?: boolean;
};

export const gallery: GalleryItem[] = [
  {
    src: heroOne,
    alt: "Bride and groom silhouetted in golden light beneath an arch",
    category: "Weddings",
    wide: true,
  },
  {
    src: galBirthday.url,
    alt: "Girl in a blue lehenga celebrating her birthday beside a glowing number seven",
    category: "Events",
    tall: true,
  },
  { src: galBaby.url, alt: "Little doctor playing in a toy hospital set", category: "Portraits" },
  { src: galOne, alt: "Bridal hands with jewellery and roses", category: "Weddings", tall: true },
  { src: svcWedding, alt: "Ring exchange in candlelight", category: "Weddings" },
  {
    src: heroTwo,
    alt: "Couple at dusk with a city skyline",
    category: "Pre-Weddings",
    wide: true,
  },
  {
    src: svcPrewedding,
    alt: "Couple in a misty field at golden hour",
    category: "Pre-Weddings",
  },
  { src: galThree, alt: "Couple walking under fairy lights", category: "Pre-Weddings", wide: true },
  { src: svcEvent, alt: "Event stage with dramatic lighting", category: "Events" },
  { src: galFive, alt: "Decorated stage with golden florals", category: "Events", wide: true },
  { src: svcPortrait, alt: "Editorial studio portrait", category: "Portraits" },
  { src: galTwo, alt: "Groom adjusting his cufflinks in low light", category: "Portraits", tall: true },
  { src: svcCandid, alt: "Guests laughing under string lights", category: "Candid" },
  { src: galFour, alt: "Child laughing at a celebration", category: "Candid", tall: true },
  {
    src: heroThree,
    alt: "Candid dancing at an evening celebration",
    category: "Candid",
    wide: true,
  },
  {
    src: svcCinematic,
    alt: "Bride lit by a single beam of light in a dark hallway",
    category: "Cinematic",
    tall: true,
  },
];

export const stats = [
  { value: 500, suffix: "+", label: "Events Captured" },
  { value: 1000, suffix: "+", label: "Happy Clients" },
  { value: 5, suffix: "+", label: "Years of Experience" },
  { value: 10, suffix: "K+", label: "Moments Captured" },
];

export const testimonials = [
  {
    name: "Ananya & Rohit",
    quote:
      "UB Capture Photography made our special day even more memorable. Every photograph beautifully captured the emotions and moments we wanted to remember forever.",
    initials: "AR",
  },
  {
    name: "Meera Sharma",
    quote:
      "They were calm, invisible and everywhere at once. The candid frames of my parents are the ones I keep coming back to.",
    initials: "MS",
  },
  {
    name: "Karan Malhotra",
    quote:
      "Our corporate evening looked like a film. Beautifully lit, beautifully composed, delivered ahead of schedule.",
    initials: "KM",
  },
  {
    name: "Sneha & Aditya",
    quote:
      "The pre-wedding session felt effortless. They understood our story before we finished explaining it.",
    initials: "SA",
  },
];

export const timeline = [
  {
    year: "2021",
    title: "The Beginning",
    text: "UB Capture Photography begins its journey with a passion for storytelling.",
  },
  {
    year: "2022",
    title: "Growing the Vision",
    text: "Expanded photography services and built a growing client base.",
  },
  {
    year: "2023",
    title: "New Experiences",
    text: "Covered weddings, events, portraits, and special celebrations.",
  },
  {
    year: "2024",
    title: "Expanding Creativity",
    text: "Introduced cinematic and creative photography experiences.",
  },
  {
    year: "2025",
    title: "A Growing Community",
    text: "Built stronger relationships with clients and creative partners.",
  },
  {
    year: "2026",
    title: "The Next Chapter",
    text: "Continuing to create meaningful photographs and unforgettable stories.",
  },
];
