import ButtonLink from "@/app/_components/ButtonLink";
import SectionIntro from "@/app/_components/SectionIntro";
import ReferenceMedia from "@/app/_components/ReferenceMedia";

export default function Education() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1680px] gap-12 px-6 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-16 xl:px-24">
        <ReferenceMedia framed className="min-h-[320px] sm:min-h-[460px] lg:min-h-[560px]" />
        <div>
          <SectionIntro
            eyebrow="Education"
            title="Clinical support that keeps adoption focused"
            description="Structured programs help surgical, restorative, and lab teams move from product knowledge into repeatable case workflows."
          />
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/service" variant="secondary">
              Explore services
            </ButtonLink>
          
          </div>
        </div>
      </div>
    </section>
  );
}
