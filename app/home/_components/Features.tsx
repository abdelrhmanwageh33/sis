import SectionIntro from "@/app/_components/SectionIntro";

const features = [
  {
    title: "Evidence-led planning",
    description: "Connect diagnostics, indication protocols, and treatment planning in a workflow clinicians can trust.",
  },
  {
    title: "Digital treatment flow",
    description: "Coordinate specialists, labs, and restorative teams through consistent digital case movement.",
  },
  {
    title: "Clinical education",
    description: "Support adoption with clear learning paths, case libraries, and structured professional development.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#f8f7f4] py-20 lg:py-28">
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <SectionIntro
          eyebrow="Platform"
          title="A complete system for modern implant care"
          description="Built around the same clean visual rhythm as the reference video, with clear modules that scale across desktop, tablet, and mobile."
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {features.map((feature, index) => (
            <article key={feature.title} className="border-t border-neutral-950 pt-8">
              <p className="text-sm font-semibold text-[#a77c19]">0{index + 1}</p>
              <h3 className="mt-6 text-2xl font-semibold tracking-normal text-neutral-950">{feature.title}</h3>
              <p className="mt-5 text-base leading-8 text-neutral-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
