export interface VenueSpace {
  slug: string;
  name: string;
  shortTagline: string;
  headline: string;
  description: string;
  extendedDescription: string;
  idealFor: string[];
  capacity: string[];
  image: string;
  ctaLabel: string;
}

export const venueSpaces: VenueSpace[] = [
  {
    slug: "main-hall",
    name: "The Main Hall",
    shortTagline: "A space for grand occasions.",
    headline: "An Elegant Setting for Memorable Gatherings.",
    description:
      "An elegant indoor setting for celebrations, formal gatherings and professional events. The Main Hall provides a versatile environment that can be arranged to suit different event styles.",
    extendedDescription:
      "The Main Hall offers an indoor event environment suitable for celebrations, formal occasions and professional gatherings. Its versatile layout allows for different event arrangements depending on the nature of your occasion.",
    idealFor: [
      "Wedding receptions",
      "Corporate functions",
      "Conferences",
      "Birthday celebrations",
      "Graduation parties",
    ],
    capacity: ["Confirm with management."],
    image: "/images/venue/IMG_20260411_123350.jpg",
    ctaLabel: "Explore The Main Hall",
  },
  {
    slug: "marquee",
    name: "The Marquee Tent",
    shortTagline: "Celebrate in style, whatever the occasion.",
    headline: "Celebrate Under Something Beautiful.",
    description:
      "A beautiful covered event space designed for memorable gatherings. With its elegant atmosphere and adaptable layout, the marquee offers a wonderful setting for celebrations and special occasions.",
    extendedDescription:
      "Our marquee provides a covered event environment for celebrations and gatherings. Its elegant atmosphere makes it suitable for a variety of occasions.",
    idealFor: [
      "Wedding receptions",
      "Kitchen parties",
      "Engagement celebrations",
      "Private functions",
      "Social gatherings",
    ],
    capacity: [
      "Up to approximately 250 guests, subject to layout and confirmation.",
    ],
    image: "/images/venue/IMG_20260606_121840.jpg",
    ctaLabel: "Explore The Marquee",
  },
  {
    slug: "rose-garden",
    name: "The Rose Garden",
    shortTagline: "Beautiful moments in a natural setting.",
    headline: "Where Nature Meets Celebration.",
    description:
      "Surrounded by a garden atmosphere, the Rose Garden offers a charming outdoor environment for celebrations, photography and gatherings.",
    extendedDescription:
      "The Rose Garden offers an outdoor setting for celebrations and gatherings, providing a natural backdrop for beautiful occasions and photography.",
    idealFor: [
      "Garden weddings",
      "Bridal showers",
      "Kitchen parties",
      "Birthday celebrations",
      "Outdoor gatherings",
    ],
    capacity: [
      "Approximately 200 guests with round-table seating.",
      "Approximately 250 guests in theatre-style seating.",
      "Final capacity depends on layout and management confirmation.",
    ],
    image: "/images/venue/IMG_20260501_134608.jpg",
    ctaLabel: "Explore The Rose Garden",
  },
];

export const eventTypes = [
  {
    title: "Weddings & Receptions",
    description:
      "Celebrate your special day in a beautiful setting designed to make lasting memories.",
  },
  {
    title: "Kitchen Parties & Bridal Showers",
    description:
      "Create a beautiful atmosphere for celebrating love, family and new beginnings.",
  },
  {
    title: "Birthday Celebrations",
    description:
      "Make another year worth celebrating with friends, family and loved ones.",
  },
  {
    title: "Corporate Events",
    description:
      "Host professional gatherings, meetings, conferences and workshops in a welcoming environment.",
  },
  {
    title: "Graduations & Anniversaries",
    description:
      "Celebrate achievements, milestones and the moments that matter.",
  },
  {
    title: "Private Functions",
    description:
      "Bring your people together for meaningful occasions and memorable experiences.",
  },
];

export const servicesList = [
  {
    title: "Catering",
    description: "Food and refreshments for your guests.",
  },
  {
    title: "Decoration",
    description: "Event styling and decorative arrangements.",
  },
  {
    title: "Photography",
    description: "Photography arrangements for capturing important moments.",
  },
  {
    title: "Videography",
    description: "Video coverage of your celebration.",
  },
  {
    title: "Sound & Lighting",
    description: "Audio and lighting facilities for different event setups.",
  },
  {
    title: "Event Coordination",
    description: "Assistance with coordinating event arrangements.",
  },
  {
    title: "Security",
    description: "Security arrangements for events.",
  },
];

export const experienceAmenities = [
  "Event spaces and flexible layouts",
  "Catering arrangements",
  "Event decoration",
  "Photography and videography arrangements",
  "Lighting and sound facilities",
  "Event coordination",
  "Security arrangements",
];

export const faqItems = [
  {
    question: "Where is Elina & Evelyn Centre located?",
    answer:
      "We are located in Area 49, New Gulliver, Lilongwe, along Kaunda Road, behind Best Oil.",
  },
  {
    question: "What types of events can I host?",
    answer:
      "Our spaces are suitable for weddings, kitchen parties, bridal showers, birthdays, corporate functions, graduations and private gatherings.",
  },
  {
    question: "What event spaces are available?",
    answer:
      "We have three main spaces: The Main Hall, The Marquee Tent and The Rose Garden.",
  },
  {
    question: "How many guests can the venue accommodate?",
    answer:
      "Capacity varies depending on the event space and seating arrangement. Contact our team for confirmed capacity information.",
  },
  {
    question: "How much does it cost to hire a space?",
    answer:
      "Pricing depends on the selected space, event requirements and arrangements. Contact us for a quotation.",
  },
  {
    question: "Can I arrange catering and decoration?",
    answer:
      "Catering and decoration arrangements may be available. Contact management to confirm the available options.",
  },
  {
    question: "How do I book?",
    answer:
      "Contact our team with your preferred date, event type and expected guest count. Our team can guide you through availability and booking arrangements.",
  },
  {
    question: "Can I visit the venue before booking?",
    answer: "Please contact management to arrange a venue visit.",
  },
];

export const galleryCategories = [
  "All",
  "The Main Hall",
  "The Marquee Tent",
  "The Rose Garden",
  "Weddings & Receptions",
  "Kitchen Parties",
  "Corporate Events",
  "Celebrations & Private Functions",
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export interface GalleryPhoto {
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/venue/IMG_20260411_123350.jpg",
    alt: "The Main Hall indoor event setup",
    category: "The Main Hall",
  },
  {
    src: "/images/venue/IMG_20260411_123359.jpg",
    alt: "The Main Hall seating arrangement",
    category: "The Main Hall",
  },
  {
    src: "/images/venue/IMG_20260411_123435.jpg",
    alt: "The Main Hall prepared for a formal celebration",
    category: "Weddings & Receptions",
  },
  {
    src: "/images/venue/IMG_20260606_121840.jpg",
    alt: "The Marquee Tent event space",
    category: "The Marquee Tent",
  },
  {
    src: "/images/venue/IMG_20260606_121913.jpg",
    alt: "The Marquee Tent interior lighting and decor",
    category: "The Marquee Tent",
  },
  {
    src: "/images/venue/IMG_20260501_134608.jpg",
    alt: "The Rose Garden outdoor celebration setting",
    category: "The Rose Garden",
  },
  {
    src: "/images/venue/IMG_20260501_134741.jpg",
    alt: "The Rose Garden natural backdrop",
    category: "The Rose Garden",
  },
  {
    src: "/images/venue/IMG_20260703_135715.jpg",
    alt: "Wedding reception setup at Elina & Evelyn Centre",
    category: "Weddings & Receptions",
  },
  {
    src: "/images/venue/IMG_20260704_124835.jpg",
    alt: "Kitchen party celebration arrangement",
    category: "Kitchen Parties",
  },
  {
    src: "/images/venue/IMG_20260704_124927.jpg",
    alt: "Festive table styling for a kitchen party",
    category: "Kitchen Parties",
  },
  {
    src: "/images/venue/IMG_20260801_114110.jpg",
    alt: "Corporate event and conference seating",
    category: "Corporate Events",
  },
  {
    src: "/images/venue/IMG_20260801_114150.jpg",
    alt: "Private celebration and banquet setup",
    category: "Celebrations & Private Functions",
  },
  {
    src: "/images/venue/IMG_20260808_125608.jpg",
    alt: "Evening celebration lighting and ambiance",
    category: "Celebrations & Private Functions",
  },
  {
    src: "/images/venue/IMG_20260808_125626.jpg",
    alt: "Venue grounds and outdoor gathering space",
    category: "The Rose Garden",
  },
];
