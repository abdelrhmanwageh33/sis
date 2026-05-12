import ButtonLink from "./ButtonLink";
import ReferenceMedia from "./ReferenceMedia";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  cta?: {
    href: string;
    label: string;
  };
};

export default function PageHero({ eyebrow, title, description, cta }: PageHeroProps) {
  return (
    <section className="overflow-hidden bg-white">
      <div className="mx-auto grid min-h-[620px] max-w-[1680px] items-center gap-10 px-6 py-16 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-16 xl:px-24">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a77c19]">{eyebrow}</p>
          <h1 className="mt-6 text-5xl font-semibold leading-[1.1] tracking-normal text-black sm:text-6xl xl:text-7xl">
            {title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-neutral-700">{description}</p>
          {cta ? (
            <div className="mt-10">
              <ButtonLink href={cta.href} variant="secondary">
                {cta.label}
              </ButtonLink>
            </div>
          ) : null}
        </div>
        <ReferenceMedia className="min-h-[320px] sm:min-h-[440px] lg:min-h-[560px]" />
      </div>
    </section>
  );
}
