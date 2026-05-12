import PageHero from "@/app/_components/PageHero";

export default function ProductHero() {
  return (
    <PageHero
      eyebrow="Products"
      title="Implant systems designed for high performance"
      description="Premium fixtures, prosthetic components, and planning support shaped around reliability, clean workflows, and long-term clinical confidence."
      cta={{ href: "/contact", label: "Request product details" }}
    />
  );
}
