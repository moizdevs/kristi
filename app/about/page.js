import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";

const values = [
  {
    title: "Style & Trends",
    text: "We bring the latest fashion trends and timeless classics for men and women.",
  },
  {
    title: "Quality & Comfort",
    text: "Our products are carefully crafted to ensure comfort, fit, and long-lasting quality.",
  },
  {
    title: "Customer Happiness",
    text: "We prioritize your shopping experience with easy browsing, secure checkout, and prompt support.",
  },
];

const AboutUs = () => {
  return (
    <>
      <PageHeader
        eyebrow="About Kristi"
        title="Welcome to Kristi"
        description="Fashion for Every Style. From elegant ladies’ suits to casual jeans, trendy purses, and chic accessories — Kristi brings style, quality, and comfort under one roof."
        trail={[{ label: "About" }]}
      />

      {/* Our story */}
      <Section tone="white" aria-labelledby="story-heading">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16">
          <Image
            src="/about.png"
            alt="Kristi fashion story: a styled outfit from the latest collection"
            width={1281}
            height={756}
            sizes="(min-width: 768px) 560px, 100vw"
            className="h-auto w-full rounded-sm bg-line object-cover"
          />
          <div className="flex flex-col gap-4">
            <h2 id="story-heading" className="heading-3">
              Our Story
            </h2>
            <p className="body-3 text-muted">
              Kristi began with a passion for fashion and a vision to make stylish, high-quality
              apparel accessible to everyone. From trendy womenswear to casual menswear, we
              celebrate individuality and comfort in every outfit.
            </p>
            <p className="body-3 text-muted">
              Our curated collections of suits, jeans, purses, and accessories are designed to
              inspire confidence and elegance. Every product is selected with care to meet our
              standards of style, quality, and durability.
            </p>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section aria-labelledby="values-heading">
        <div className="mb-10 flex flex-col items-center gap-3 text-center md:mb-12">
          <p className="eyebrow">Our values</p>
          <h2 id="values-heading" className="heading-3">
            What We Believe In
          </h2>
        </div>
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map(({ title, text }) => (
            <li
              key={title}
              className="flex flex-col gap-3 rounded-sm border border-line bg-white p-6 transition-colors duration-300 ease-luxe hover:border-gold"
            >
              <h3 className="heading-6">{title}</h3>
              <p className="body-6 text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Closing call to action */}
      <Section tone="white" aria-labelledby="team-heading">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
          <h2 id="team-heading" className="heading-3">
            Meet Kristi
          </h2>
          <p className="body-3 text-muted">
            A passionate team of designers, stylists, and fashion enthusiasts working to bring you
            the best in clothing and accessories for men and women. Our mission is to make style
            effortless and shopping joyful.
          </p>
          <Button href="/shop">Shop now</Button>
        </div>
      </Section>
    </>
  );
};

export default AboutUs;
