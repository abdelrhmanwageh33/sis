import SectionIntro from "@/app/_components/SectionIntro";
import ProductCard from "@/app/product/_components/ProductCard";

const solutions = [
  {
    title: "Implant systems",
    description: "Premium implant workflows designed for predictable placement, restorative flexibility, and long-term performance.",
    meta: "Clinical solutions",
  },
  {
    title: "Digital planning",
    description: "Guided planning tools that help teams evaluate anatomy, sequence treatment, and communicate clearly.",
    meta: "Digital solutions",
  },
  {
    title: "Restorative services",
    description: "Lab-connected design support for efficient prosthetic workflows and consistent restorative outcomes.",
    meta: "Lab solutions",
  },
];

export default function SolutionPreview() {
  return (
    <section className="border-y border-neutral-200 bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <SectionIntro
            eyebrow="Solutions"
            title="Engineered for confident clinical outcomes"
            description="Every section follows the reference: open white space, quiet typography, thin rules, and product-first hierarchy."
          />
          <p className="max-w-2xl text-lg leading-8 text-neutral-600 lg:justify-self-end">
            From fixture design to restorative coordination, Aurelia keeps treatment teams aligned around fewer decisions, clearer protocols, and premium material performance.
          </p>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 lg:grid-cols-3">
          {solutions.map((solution) => (
            <ProductCard key={solution.title} {...solution} />
          ))}
        </div>
      </div>
    </section>
  );
}
