import galArchCouple from "@/assets/gal-arch-couple.jpg.asset.json";
import galBaby from "@/assets/gal-baby.jpg.asset.json";
import galBirthday from "@/assets/gal-birthday.jpg.asset.json";
import galCorporateGroup from "@/assets/gal-corporate-group.jpg.asset.json";
import galCorporateTeam from "@/assets/gal-corporate-team.jpg.asset.json";
import galPalaceNight from "@/assets/gal-palace-night.jpg.asset.json";
import heroWedding from "@/assets/hero-wedding.jpg.asset.json";
import heroPalace from "@/assets/hero-palace.jpg.asset.json";
import heroCouple from "@/assets/hero-couple.jpg.asset.json";
import heroBridePortrait from "@/assets/hero-bride-portrait.jpg.asset.json";
import heroMuhuram from "@/assets/wedding-muhuram-couple.jpg.asset.json";
import heroBabyBeach from "@/assets/hero-baby-beach.jpg.asset.json";
import svcBirthday from "@/assets/svc-birthday.jpg.asset.json";
import svcBirthdayToddler from "@/assets/svc-birthday-toddler.jpg.asset.json";
import svcBirthdayDecor from "@/assets/svc-birthday-decor.jpg.asset.json";
import svcWeddingGarlands from "@/assets/wedding-couple-garlands.webp.asset.json";
import svcWeddingPortraits from "@/assets/wedding-bride-groom-portraits.webp.asset.json";
import heroMaternityArch from "@/assets/maternity-floral-arch.webp.asset.json";
import svcMaternity from "@/assets/svc-maternity.jpg.asset.json";
import svcWeddingRitual from "@/assets/svc-wedding-ritual.jpg.asset.json";
import svcBaby from "@/assets/svc-baby.jpg.asset.json";
import svcPreweddingPalace from "@/assets/svc-prewedding-palace.jpg.asset.json";
import svcPortraitBride from "@/assets/svc-portrait-bride.jpg.asset.json";
import svcCorporatePodium from "@/assets/svc-corporate-podium.jpg.asset.json";
import svcEventFamily from "@/assets/svc-event-family.jpg.asset.json";
import svcCandid from "@/assets/svc-candid.jpg";
import svcCinematic from "@/assets/svc-cinematic.jpg";
import galThree from "@/assets/gal-3.jpg";
import galFive from "@/assets/gal-5.jpg";
import { hostedAssetUrl } from "@/lib/utils";

/** Central site configuration — edit contact details here. */
export const site = {
  name: "UB Capture Photography",
  tagline: "Frames That Speak",
  phone: "+91 97048 76060",
  phoneHref: "tel:+919704876060",
  /** Digits only, international format, no + or spaces. */
  whatsappNumber: "919704876060",
  email: "ubcapture2009@gmail.com",
  location:
    "8-3-678/A/1/1/398, Srinagar Colony Main Road, Pragathi Nagar, Yousufguda, Hyderabad, Telangana 500045",
  mapQuery:
    "8-3-678/A/1/1/398, Srinagar Colony Main Road, Pragathi Nagar, Yousufguda, Hyderabad, Telangana 500045",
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
    image: hostedAssetUrl(heroPalace.url),
    heading: "Timeless Stories, Beautifully Told.",
    description:
      "Romantic pre-wedding portraits set against glowing palaces and moonlit architecture.",
    primary: { label: "Explore Our Work", to: "/portfolio" as const },
    secondary: { label: "Get in Touch", to: "/contact" as const },
    alt: "Couple in traditional attire gazing at each other before an illuminated palace at night",
  },
  {
    image: hostedAssetUrl(heroBridePortrait.url),
    heading: "Tradition, Captured Beautifully.",
    description:
      "Classic portraits rich with colour, culture and jewellery — every ritual framed with elegance and grace.",
    primary: { label: "View Portfolio", to: "/portfolio" as const },
    secondary: { label: "Book a Consultation", to: "/contact" as const },
    alt: "Bride in a purple silk saree with gold jewellery before a red and gold lotus floral backdrop",
  },
  {
    image: hostedAssetUrl(heroMuhuram.url),
    heading: "Every Ritual, Timelessly Yours.",
    description:
      "Sacred wedding moments captured with warmth and artistry — the smiles, the traditions, the emotions in between.",
    primary: { label: "Explore Our Work", to: "/portfolio" as const },
    secondary: { label: "Get in Touch", to: "/contact" as const },
    alt: "Groom in a white turban and bride in a cream and pink silk saree seated together during a traditional wedding ritual",
  },
  {
    image: hostedAssetUrl(heroBabyBeach.url),
    heading: "Little Moments, Big Memories.",
    description:
      "Playful baby and kids sessions full of colour and joy — every tiny expression captured forever.",
    primary: { label: "Explore Our Work", to: "/portfolio" as const },
    secondary: { label: "Get in Touch", to: "/contact" as const },
    alt: "Baby lying on a small white bed with a pink hat at a beach-themed photoshoot set",
  },
  {
    image: hostedAssetUrl(heroMaternityArch.url),
    heading: "New Beginnings, Gracefully Framed.",
    description:
      "Elegant maternity celebrations wrapped in colour and tradition — the glow before the newest arrival.",
    primary: { label: "Explore Our Work", to: "/portfolio" as const },
    secondary: { label: "Book a Consultation", to: "/contact" as const },
    alt: "Smiling mother-to-be in a pink silk saree with gold jewellery seated before a yellow marigold floral arch",
  },
];

export type ServiceKey =
  | "wedding"
  | "pre-wedding"
  | "portrait"
  | "baby-kids"
  | "maternity"
  | "birthday"
  | "event"
  | "food"
  | "corporate"
  | "real-estate"
  | "traditional"
  | "drone";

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
    image: hostedAssetUrl(svcWeddingRitual.url),
    alt: "Smiling bride with eyes closed receiving ceremonial blessings during a traditional wedding ritual",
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
    image: hostedAssetUrl(svcPreweddingPalace.url),
    alt: "Couple posing together in an ornate palace hall with decorated arches and chandeliers",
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
    image: hostedAssetUrl(svcPortraitBride.url),
    alt: "Bride in a purple silk saree and gold jewellery captured in a dramatic side-profile portrait",
  },
  {
    key: "baby-kids",
    title: "Baby & Kids Photography",
    short: "Joyful little chapters, captured naturally and patiently.",
    long: "Playful, patient sessions that capture your little ones exactly as they are. We let children be themselves and preserve the giggles, curiosity and tenderness of these fleeting years.",
    features: [
      "Child-led sessions",
      "Prop & theme options",
      "Patient, playful pacing",
      "Keepsake prints & albums",
    ],
    image: hostedAssetUrl(svcBaby.url),
    alt: "Toddler in a miniature police uniform seated at a themed studio desk",
  },
  {
    key: "maternity",
    title: "Maternity Photography",
    short: "Quiet, graceful portraits celebrating a new beginning.",
    long: "Graceful, intimate maternity portraits that celebrate new life. Soft light, gentle direction and a calm pace designed entirely around your comfort.",
    features: [
      "Comfort-first styling",
      "Partner & family poses",
      "Studio or outdoor settings",
      "Fine-art retouching",
    ],
    image: hostedAssetUrl(svcMaternity.url),
    alt: "Expectant mother in an orange and gold silk saree posing with her partner outdoors",
  },
  {
    key: "birthday",
    title: "Birthday Photography",
    short: "Every cake, candle and burst of laughter, documented.",
    long: "Every cake, candle and burst of laughter, documented. We cover birthday celebrations end to end so the whole family can simply enjoy the day.",
    features: [
      "Full event coverage",
      "Cake & decor details",
      "Group and family frames",
      "Same-week previews",
    ],
    image: hostedAssetUrl(svcBirthday.url),
    alt: "Girl in a blue sequined lehenga beside a glowing number seven at her birthday celebration",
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
    image: hostedAssetUrl(svcEventFamily.url),
    alt: "Mother in a teal silk saree holding her infant during a family celebration beneath marigold garlands",
  },
  {
    key: "food",
    title: "Food Photography",
    short: "Rich, considered imagery that makes every dish inviting.",
    long: "Mouth-watering imagery for restaurants, cafés and caterers. Thoughtful styling and lighting that make every dish look as good as it tastes.",
    features: [
      "Menu & editorial shoots",
      "On-location lighting",
      "Styling direction",
      "Web & print-ready files",
    ],
    image: galFive,
    alt: "Warmly lit table setting with golden florals",
  },
  {
    key: "corporate",
    title: "Corporate Photography",
    short: "Professional stories with a human point of view.",
    long: "Polished corporate photography — leadership portraits, team shoots and event coverage that present your brand with clarity and warmth.",
    features: [
      "Executive headshots",
      "Team & culture shoots",
      "Conference coverage",
      "Brand-consistent edits",
    ],
    image: hostedAssetUrl(svcCorporatePodium.url),
    alt: "Corporate speaker in a navy suit addressing an audience from a branded podium",
  },
  {
    key: "real-estate",
    title: "Real Estate Photography",
    short: "Architecture presented with light and precision.",
    long: "Interiors and exteriors captured with clean lines and honest light — photography that helps properties sell faster.",
    features: [
      "Wide-angle interiors",
      "Twilight exteriors",
      "Fast turnaround",
      "Listing-ready exports",
    ],
    image: galThree,
    alt: "Warmly lit pathway decorated with fairy lights",
  },
  {
    key: "traditional",
    title: "Traditional Photography",
    short: "Classic coverage for every essential moment and ritual.",
    long: "Full coverage of traditional ceremonies and rituals, photographed with respect for every custom and an eye for colour and detail.",
    features: [
      "Ritual-by-ritual coverage",
      "Cultural detail focus",
      "Traditional attire portraits",
      "Multi-day options",
    ],
    image: svcCandid,
    alt: "Guests laughing together under warm string lights",
  },
  {
    key: "drone",
    title: "Drone Photography",
    short: "A cinematic perspective from above.",
    long: "Licensed aerial photography that adds a breathtaking sense of scale — venues, estates and celebrations seen from a whole new angle.",
    features: [
      "Licensed aerial pilots",
      "4K aerial stills & video",
      "Venue establishing shots",
      "Weather-aware scheduling",
    ],
    image: svcCinematic,
    alt: "Bride in a flowing gown lit by a single beam of light in a dark hallway",
  },
];

/** Extra real uploads reserved for a specific service detail page. */
export const serviceDetailPhotos: Partial<
  Record<ServiceKey, Array<{ src: string; alt: string }>>
> = {
  wedding: [
    {
      src: hostedAssetUrl(svcWeddingGarlands.url),
      alt: "Bride in a pink and gold saree and groom in a cream sherwani smiling at each other before pink floral garlands",
    },
    {
      src: hostedAssetUrl(svcWeddingPortraits.url),
      alt: "Side-by-side portraits of the groom in a feathered turban and the bride in a pink silk saree with temple jewellery",
    },
  ],
  maternity: [
    {
      src: hostedAssetUrl(heroMaternityArch.url),
      alt: "Smiling mother-to-be in a pink silk saree with gold jewellery seated before a yellow marigold floral arch",
    },
  ],
  birthday: [
    {
      src: hostedAssetUrl(svcBirthdayToddler.url),
      alt: "Toddler in a magenta ruffled gown resting on a cream carved bench at a birthday celebration",
    },
    {
      src: hostedAssetUrl(svcBirthdayDecor.url),
      alt: "Bird-themed birthday stage with pastel balloon arches, a lit number one and glowing name letters",
    },
  ],
};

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
    src: hostedAssetUrl(galPalaceNight.url),
    alt: "Couple in wedding finery before an illuminated palace at night",
    category: "Pre-Weddings",
    wide: true,
  },
  {
    src: hostedAssetUrl(galArchCouple.url),
    alt: "Couple posing on a carved sandstone balcony beneath a grand arch",
    category: "Pre-Weddings",
    tall: true,
  },
  {
    src: hostedAssetUrl(galCorporateGroup.url),
    alt: "Executives posing at a corporate press event with branded backdrop",
    category: "Events",
    wide: true,
  },
  {
    src: hostedAssetUrl(galCorporateTeam.url),
    alt: "Team members smiling together at a corporate conference",
    category: "Events",
  },
  {
    src: hostedAssetUrl(galBirthday.url),
    alt: "Girl in a blue lehenga celebrating her birthday beside a glowing number seven",
    category: "Events",
    tall: true,
  },
  { src: hostedAssetUrl(galBaby.url), alt: "Little doctor playing in a toy hospital set", category: "Portraits" },
  {
    src: hostedAssetUrl(heroWedding.url),
    alt: "Bride and groom laughing as rose petals rain down during their wedding celebration",
    category: "Weddings",
    wide: true,
  },
  {
    src: hostedAssetUrl(heroCouple.url),
    alt: "Couple in white outfits smiling on a red bridge in front of a brick cottage",
    category: "Pre-Weddings",
  },
];

export const stats = [
  { value: 500, suffix: "+", label: "Events Captured" },
  { value: 1000, suffix: "+", label: "Happy Clients" },
  { value: 15, suffix: "+", label: "Years of Experience" },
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
