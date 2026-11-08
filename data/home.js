import {
  ContainerTruck01Icon,
  TruckReturnIcon,
  CustomerService01Icon,
} from "@hugeicons/core-free-icons";

export const hero = {
  eyebrow: "Summer sale live now, 35% off",
  title: "Timeless elegance for every occasion",
  description:
    "From sophisticated business suits to glamorous evening dresses. Experience the pinnacle of high end fashion.",
  primaryCta: { label: "Shop the collection", href: "/shop" },
  secondaryCta: { label: "Explore new arrivals", href: "/arrivals" },
  images: [
    { src: "/Header-2.png", alt: "Model in an ivory and gold embellished festive outfit", position: "left" },
    { src: "/Header-2.png", alt: "Model in an ivory and rust embroidered festive outfit", position: "right" },
  ],
};

export const brandStatement = {
  eyebrow: "About Kristi",
  text: "We only carry designs we believe in, ethically and aesthetically. Original, authentic pieces that are made to last.",
  link: { label: "Learn more", href: "/about" },
};

export const campaigns = [
  {
    id: "mens-premium",
    eyebrow: "Premium collection",
    title: "The Gentleman's Choice",
    description: "Tailored to perfection. Shop the luxury.",
    cta: { label: "Explore collection", href: "/shop" },
    images: [
      { src: "/Header-3.png", alt: "Bespoke men's kameez in navy", position: "left" },
      { src: "/Header-3.png", alt: "Bespoke men's black sherwani with gold buttons", position: "right" },
    ],
  },
  {
    id: "ladies-fancy",
    eyebrow: "New arrivals",
    title: "Couture Elegance",
    description: "Make an entrance with our fancy collection.",
    cta: { label: "Shop new arrivals", href: "/arrivals" },
    reverse: true,
    images: [
      { src: "/highlight-2.jpg", alt: "Luxury fancy dress in peach with gold embroidery", position: "center" },
      { src: "/highlight-1.jpg", alt: "Luxury fancy dress in olive green with sequin hem", position: "top" },
    ],
  },
];

export const seasonBanner = {
  eyebrow: "Luxury pret",
  title: "Comfort, style, and ease.",
  description: "Pieces made to be worn often and remembered.",
  cta: { label: "Discover collection", href: "/shop" },
  image: { src: "/hero.jpg", alt: "Model in a burgundy printed suit with a mustard dupatta" },
};

export const testimonials = [
  {
    id: 1,
    text: "I was hesitant to buy a formal dress online, but the detailed sizing guide gave me confidence. The dress arrived flawlessly packed, and the stitching and detailing were exquisite. It truly felt like a designer piece. I received compliments all night long!",
    author: "Fariha N.",
  },
  {
    id: 2,
    text: "The bespoke suit service exceeded my expectations. From the fabric quality to the final fit, everything was handled with extreme professionalism. A truly premium experience for any gentleman.",
    author: "Shaista A.",
  },
  {
    id: 3,
    text: "Fantastic quality and even better customer service. The delivery was on time, and the packaging was very high-end. Highly recommended for luxury formal wear.",
    author: "Sara K.",
  },
];

export const shoppingBenefits = [
  {
    icon: ContainerTruck01Icon,
    title: "Free Shipping",
    text: "Enjoy free worldwide shipping on all orders above Rs 3500.",
  },
  {
    icon: TruckReturnIcon,
    title: "Free Returns",
    text: "Free returns within 15 days. Please make sure the items are in undamaged condition.",
  },
  {
    icon: CustomerService01Icon,
    title: "Support Online",
    text: "We support customers 24/7. Send us your questions and we will solve them immediately.",
  },
];
