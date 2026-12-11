export type EventCategory =
  | "All"
  | "Weddings"
  | "Kitchen Parties"
  | "Corporate Events"
  | "Birthdays & Private";

export const eventCategories: EventCategory[] = [
  "All",
  "Weddings",
  "Kitchen Parties",
  "Corporate Events",
  "Birthdays & Private",
];

export interface EventPost {
  slug: string;
  title: string;
  category: Exclude<EventCategory, "All">;
  date: string;
  space: string;
  excerpt: string;
  image: string;
  story: string[];
  highlights: string[];
}

export const eventPosts: EventPost[] = [
  {
    slug: "garden-wedding-reception",
    title: "An Elegant Garden Wedding & Reception in The Rose Garden",
    category: "Weddings",
    date: "August 2026",
    space: "The Rose Garden",
    excerpt:
      "Surrounded by lush greenery and natural daylight, guests gathered for a heartfelt outdoor ceremony followed by an evening reception under warm lights.",
    image: "/images/venue/IMG_20260703_135715.jpg",
    story: [
      "The Rose Garden provided a serene outdoor setting for this memorable wedding celebration in Area 49, Lilongwe. With natural greenery framing the ceremony aisle, guests enjoyed an intimate and joyful afternoon.",
      "Following the vows and photography session on the grounds, the space transitioned smoothly into a round-table reception setup. Warm ambient lighting and thoughtful floral styling brought the evening celebration to life.",
      "From arrival to the final dance, the layout allowed family and friends to move comfortably between dining, speeches, and entertainment.",
    ],
    highlights: [
      "Outdoor ceremony & round-table reception",
      "Natural garden backdrop for wedding photography",
      "Evening lighting & sound coordination",
    ],
  },
  {
    slug: "traditional-kitchen-party",
    title: "A Vibrant Kitchen Party Celebration Under The Marquee",
    category: "Kitchen Parties",
    date: "July 2026",
    space: "The Marquee Tent",
    excerpt:
      "Family and friends came together to celebrate tradition, music, and new beginnings with custom table styling and spacious dance-floor seating.",
    image: "/images/venue/IMG_20260704_124835.jpg",
    story: [
      "Hosted in The Marquee Tent, this vibrant kitchen party brought together extended family, close friends, and loved ones for an afternoon of tradition, laughter, and dancing.",
      "The covered marquee layout offered plenty of room for a central stage, generous guest seating, and an open dance floor—keeping everyone connected to the celebration.",
      "Custom table decor and coordinated catering ensured guests were warmly welcomed from start to finish.",
    ],
    highlights: [
      "Covered marquee seating for up to 250 guests",
      "Dedicated stage and dance floor layout",
      "Custom colour-themed table styling",
    ],
  },
  {
    slug: "corporate-conference-lilongwe",
    title: "Annual Leadership Workshop & Corporate Luncheon",
    category: "Corporate Events",
    date: "June 2026",
    space: "The Main Hall",
    excerpt:
      "A full-day professional gathering featuring theatre-style seating, audio-visual support, and seamless refreshment breaks.",
    image: "/images/venue/IMG_20260801_114110.jpg",
    story: [
      "Organisations in Lilongwe looking for a calm, accessible venue found The Main Hall ideal for this full-day leadership workshop.",
      "Configured in a clean conference layout with clear sightlines and audio support, the indoor environment kept teams focused during morning sessions and breakout discussions.",
      "Mid-day refreshments and lunch were served seamlessly, allowing delegates to network comfortably before afternoon panels.",
    ],
    highlights: [
      "Flexible indoor conference seating",
      "Clear audio and presentation setup",
      "On-site refreshment & luncheon service",
    ],
  },
  {
    slug: "milestone-birthday-dinner",
    title: "Milestone Birthday Dinner & Evening Celebration",
    category: "Birthdays & Private",
    date: "May 2026",
    space: "The Main Hall",
    excerpt:
      "An intimate yet lively celebration with round-table dining, ambient lighting, and dedicated space for family speeches and entertainment.",
    image: "/images/venue/IMG_20260801_114150.jpg",
    story: [
      "Celebrating a milestone birthday calls for a setting that feels both personal and special. The Main Hall was styled with warm table centrepieces and soft evening lighting.",
      "Guests enjoyed a relaxed dinner followed by heartfelt toasts, music, and dancing late into the evening.",
    ],
    highlights: [
      "Round-table banquet seating",
      "Ambient evening lighting",
      "Dedicated space for speeches & music",
    ],
  },
  {
    slug: "bridal-shower-brunch",
    title: "Outdoor Bridal Shower & Afternoon Tea",
    category: "Kitchen Parties",
    date: "April 2026",
    space: "The Rose Garden",
    excerpt:
      "A relaxed afternoon gathering with floral table arrangements, photography corners, and a welcoming garden atmosphere.",
    image: "/images/venue/IMG_20260501_134608.jpg",
    story: [
      "Set beneath the open skies of The Rose Garden, this bridal shower combined relaxed afternoon tea with joyful games and photos.",
      "The natural garden backdrop required minimal extra styling, creating effortless photo opportunities for the bride-to-be and her closest friends.",
    ],
    highlights: [
      "Intimate outdoor garden seating",
      "Natural daylight photography corners",
      "Relaxed afternoon tea setup",
    ],
  },
  {
    slug: "graduation-thanksgiving",
    title: "Graduation Thanksgiving & Family Feast",
    category: "Birthdays & Private",
    date: "March 2026",
    space: "The Marquee Tent",
    excerpt:
      "Celebrating academic achievement with extended family and friends in a covered, adaptable setting.",
    image: "/images/venue/IMG_20260606_121840.jpg",
    story: [
      "Families gathered in The Marquee Tent to celebrate years of hard work and a proud graduation milestone.",
      "With adaptable seating and ample room for catering stations, guests enjoyed a warm, celebratory meal together.",
    ],
    highlights: [
      "Adaptable family banquet layout",
      "Weather-protected covered marquee",
      "Convenient Area 49 access",
    ],
  },
];
