import type { LucideIcon } from "lucide-react";
import {
  Flower2,
  Leaf,
  PanelsTopLeft,
  Sprout,
  Sun,
  Trees,
} from "lucide-react";

export type ServiceContent = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  excerpt: string;
  description: string;
  image: string;
  icon: LucideIcon;
  idealFor: string;
  features: string[];
  process: { title: string; copy: string }[];
};

export const services: ServiceContent[] = [
  {
    slug: "balcony-gardens",
    number: "01",
    title: "Balcony gardens",
    shortTitle: "Balcony",
    eyebrow: "Small space, thoughtfully grown",
    excerpt:
      "Turn even a compact balcony into a green pocket of calm, designed for your light and routine.",
    description:
      "We layer plants, planters, seating and lighting to make your balcony feel like a natural extension of home. Every choice is made around the direction of light, available space and the time you want to spend caring for it.",
    image: "/images/services/balcony-gardens.webp",
    icon: Flower2,
    idealFor: "Apartment balconies, compact sit-outs and window-side green corners",
    features: [
      "Space and sunlight assessment",
      "Plant and planter selection",
      "Layout, styling and installation",
      "Simple care guide",
    ],
    process: [
      { title: "Share your space", copy: "Send measurements, photos and what you want the balcony to feel like." },
      { title: "Review the plan", copy: "We shape a practical direction around your taste, light and budget." },
      { title: "Watch it come together", copy: "Our team installs, styles and leaves you with an easy care plan." },
    ],
  },
  {
    slug: "terrace-makeovers",
    number: "02",
    title: "Terrace makeovers",
    shortTitle: "Terrace",
    eyebrow: "A room under the open sky",
    excerpt:
      "Create considered zones for lounging, dining, growing and gathering on your terrace.",
    description:
      "A terrace can become the most lived-in room at home. We plan circulation, shade, planting, lighting and seating so the space works on an ordinary morning as beautifully as it does when friends come over.",
    image: "/images/services/terrace-makeovers.webp",
    icon: Sun,
    idealFor: "Rooftops, open terraces and larger outdoor areas",
    features: [
      "On-site consultation and zoning",
      "Planting and outdoor styling plan",
      "Furniture, lighting and material direction",
      "End-to-end execution coordination",
    ],
    process: [
      { title: "Site consultation", copy: "We understand access, sun, drainage, wind and the way you want to use the terrace." },
      { title: "Design and estimate", copy: "You receive a clear spatial direction, material plan and project estimate." },
      { title: "Installation", copy: "Planting, styling and finishing details are coordinated into one considered space." },
    ],
  },
  {
    slug: "indoor-plant-styling",
    number: "03",
    title: "Indoor plant styling",
    shortTitle: "Indoor styling",
    eyebrow: "Greenery that belongs indoors",
    excerpt:
      "Find the right plants, pots and placements for the light and rhythm of every room.",
    description:
      "We bring greenery inside without making care feel like another chore. From a single statement plant to a complete indoor edit, we choose varieties and placements that suit your home.",
    image: "/images/services/indoor-plant-styling.webp",
    icon: Sprout,
    idealFor: "Living rooms, home offices, entryways and low-maintenance homes",
    features: [
      "Indoor light assessment",
      "Low-maintenance plant selection",
      "Pot and placement styling",
      "Care routine handover",
    ],
    process: [
      { title: "Walk us through your home", copy: "Share the rooms, light conditions and areas you want to soften." },
      { title: "Choose your edit", copy: "We recommend plants and planters that feel coherent with your interiors." },
      { title: "Style and settle", copy: "Everything is placed, cleaned and explained before we leave." },
    ],
  },
  {
    slug: "vertical-gardens",
    number: "04",
    title: "Vertical gardens",
    shortTitle: "Vertical gardens",
    eyebrow: "Grow upwards",
    excerpt:
      "Use an empty wall to create a lush focal point without giving up valuable floor space.",
    description:
      "Vertical planting is especially useful where floor area is limited. We plan the support system, plant palette, irrigation needs and ongoing access so the installation remains practical after launch day.",
    image: "/images/services/vertical-gardens.webp",
    icon: PanelsTopLeft,
    idealFor: "Balcony walls, terrace boundaries, courtyards and small commercial spaces",
    features: [
      "Wall and load assessment",
      "Modular planting system",
      "Plant palette and irrigation guidance",
      "Installation and maintenance plan",
    ],
    process: [
      { title: "Assess the wall", copy: "We check dimensions, light, water access and structural suitability." },
      { title: "Build the composition", copy: "A plant palette and modular layout are prepared for approval." },
      { title: "Install and tune", copy: "The system is installed and adjusted for healthy, even growth." },
    ],
  },
  {
    slug: "kitchen-herb-gardens",
    number: "05",
    title: "Kitchen & herb gardens",
    shortTitle: "Kitchen gardens",
    eyebrow: "A little harvest at home",
    excerpt:
      "Grow useful herbs and seasonal edibles in a setup that fits your available sunlight.",
    description:
      "We make home-growing approachable with the right containers, soil mix and seasonal planting plan. The result is a productive little garden that is easy to understand and maintain.",
    image: "/images/services/kitchen-herb-gardens.webp",
    icon: Leaf,
    idealFor: "Sunny balconies, terraces, utility spaces and family gardening",
    features: [
      "Sunlight and growing-area review",
      "Herb and seasonal vegetable plan",
      "Containers, soil and installation",
      "Harvest and replanting guide",
    ],
    process: [
      { title: "Check the conditions", copy: "We map the sunlight, available area and what you would love to grow." },
      { title: "Prepare the garden", copy: "Containers, growing media and a seasonal mix are planned together." },
      { title: "Plant and learn", copy: "We install the garden and show you how to water, feed and harvest it." },
    ],
  },
  {
    slug: "garden-care-maintenance",
    number: "06",
    title: "Garden care & maintenance",
    shortTitle: "Garden care",
    eyebrow: "Keep good things growing",
    excerpt:
      "Regular visits, seasonal refreshes and plant-health support for an existing green space.",
    description:
      "Gardens change with the weather and with everyday life. Our care visits cover pruning, feeding, cleaning, pest checks and small replacements to keep the space healthy and enjoyable.",
    image: "/images/services/garden-care-maintenance.webp",
    icon: Trees,
    idealFor: "Existing balconies, terraces, indoor plant collections and completed projects",
    features: [
      "Plant-health inspection",
      "Pruning, feeding and cleaning",
      "Pest and seasonal care guidance",
      "One-time or recurring visits",
    ],
    process: [
      { title: "Garden health check", copy: "We review every plant and note immediate and seasonal care needs." },
      { title: "Choose a care rhythm", copy: "Pick a one-time refresh or a recurring schedule that fits the space." },
      { title: "Maintain and improve", copy: "Each visit keeps the garden healthy while small issues are still manageable." },
    ],
  },
];

export type ProjectContent = {
  slug: string;
  title: string;
  eyebrow: string;
  type: string;
  summary: string;
  description: string;
  image: string;
  secondaryImage: string;
  details: { label: string; value: string }[];
};

export const projects: ProjectContent[] = [
  {
    slug: "the-everyday-escape",
    title: "The everyday escape",
    eyebrow: "Design concept · Terrace garden",
    type: "Terrace concept",
    summary: "Layered greens, easy seating and room for one more cup of chai.",
    description:
      "A concept for a city terrace that needs to work quietly through the week and open up when people gather. The planting creates privacy without closing off the skyline, while natural textures keep the space warm after sunset.",
    image: "/images/projects/everyday-escape.webp",
    secondaryImage: "/images/terrace-project.webp",
    details: [
      { label: "Status", value: "Illustrative design concept" },
      { label: "Best suited to", value: "Medium and large terraces" },
      { label: "Focus", value: "Lounge, privacy and layered planting" },
    ],
  },
  {
    slug: "a-little-city-green",
    title: "A little city green",
    eyebrow: "Design concept · Balcony garden",
    type: "Balcony concept",
    summary: "A compact balcony made softer with the right plants and a place to pause.",
    description:
      "This compact balcony concept uses vertical layers, a narrow bench and low-maintenance plants to create a sense of depth. Every element earns its place, leaving enough room to move and enjoy the view.",
    image: "/images/projects/little-city-green.webp",
    secondaryImage: "/images/terrace-hero.webp",
    details: [
      { label: "Status", value: "Illustrative design concept" },
      { label: "Best suited to", value: "Apartment balconies" },
      { label: "Focus", value: "Space efficiency and easy care" },
    ],
  },
];

export const faqs = [
  {
    question: "Can you work with a small balcony?",
    answer:
      "Yes. Compact spaces often benefit most from a considered layout, vertical planting and plants selected for the available light.",
  },
  {
    question: "Do you provide the plants, pots and other materials?",
    answer:
      "Yes. Once the design and estimate are approved, we can coordinate plants, planters, soil, styling pieces and installation as part of the project.",
  },
  {
    question: "How does a project begin?",
    answer:
      "Start with the consultation form and a few photos. We will review the space, speak with you and recommend whether an online discussion or site visit is the right next step.",
  },
  {
    question: "Do you offer regular maintenance?",
    answer:
      "Yes. Care can be booked as a one-time garden refresh or as a recurring visit depending on location and the needs of the space.",
  },
  {
    question: "How much will my balcony or terrace cost?",
    answer:
      "Cost depends on size, access, plant selection, furniture and the amount of civil or electrical work involved. We provide a clear estimate after understanding the space and scope.",
  },
  {
    question: "Can I share photos or videos of my space?",
    answer:
      "Yes. The booking form accepts space photos. A short walkthrough video can be shared with the team after the first conversation if it helps us understand the site better.",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
