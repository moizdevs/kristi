import {
  Facebook02Icon,
  InstagramIcon,
  TiktokIcon,
  LocationShare01Icon,
  CallIcon,
  Mail01Icon,
} from "@hugeicons/core-free-icons";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/arrivals", label: "New Arrivals" },
  { href: "/contact", label: "Contact" },
];

export const announcements = [
  { text: "Summer sale live now, 35% off", cta: { label: "Shop sale", href: "/shop" } },
  { text: "Free shipping on orders over Rs. 3000" },
  { text: "New arrivals in girls outfits", cta: { label: "Shop new arrivals", href: "/arrivals" } },
];

export const socialLinks = [
  { label: "Facebook", href: "#", icon: Facebook02Icon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "TikTok", href: "#", icon: TiktokIcon },
];

export const contactDetails = [
  {
    icon: LocationShare01Icon,
    text: "Malikpur Aiwan E Khas, Sheikhupura Road, Faisalabad.",
  },
  { icon: CallIcon, text: "+92 315 7378892" },
  { icon: Mail01Icon, text: "kristi@gmail.com" },
];

export const aboutBlurb =
  "We only carry designs we believe in ethically and aesthetically, original and authentic pieces that are made to last.";

export const footerLinkGroups = [
  {
    title: "Shop Categories",
    links: [
      { label: "Home", href: "/" },
      { label: "Gents", href: "#" },
      { label: "Ladies Suits", href: "#" },
      { label: "Bags & Watches", href: "#" },
      { label: "Shoes", href: "#" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Contact Us", href: "/contact" },
      { label: "About Us", href: "/about" },
      { label: "FAQ's", href: "#" },
    ],
  },
  {
    title: "Our Policies",
    links: [
      { label: "Terms Of Service", href: "/terms-of-service" },
      { label: "Shipping Policy", href: "#" },
      { label: "Privacy Policy", href: "#" },
      { label: "Refund Policy", href: "#" },
      { label: "Return Policy", href: "#" },
      { label: "FAQ's", href: "#" },
    ],
  },
];
