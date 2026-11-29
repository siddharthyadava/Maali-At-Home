export const siteConfig = {
  name: "Maali At Home",
  title: "Maali At Home — A little closer to nature",
  description:
    "Thoughtful balcony, terrace and home-gardening services designed around your space.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@maaliathome.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91XXXXXXXXXX",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "91XXXXXXXXXX",
};

export const primaryNavigation = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/our-work", label: "Our work" },
  { href: "/testimonials", label: "Stories" },
  { href: "/about", label: "About us" },
];
