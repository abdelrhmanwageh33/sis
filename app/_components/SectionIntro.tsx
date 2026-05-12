type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionIntro({ eyebrow, title, description, align = "left" }: SectionIntroProps) {
  const centered = align === "center";

  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a77c19]">{eyebrow}</p>
      ) : null}
      <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-normal text-neutral-950 sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description ? <p className="mt-6 text-base leading-8 text-neutral-600 sm:text-lg">{description}</p> : null}
    </div>
  );
}
