import BlogList from "./_components/BlogList";
import PageHero from "@/app/_components/PageHero";

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Clinical thinking for modern dental teams"
        description="Notes on implant workflows, digital coordination, and the material decisions that shape reliable patient care."
        cta={{ href: "/contact", label: "Speak with our team" }}
      />
      <section className="bg-[#f8f7f4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a77c19]">Journal</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-normal text-neutral-950 sm:text-5xl">
              Evidence, education, and product perspective.
            </h2>
          </div>
        <BlogList />
      </div>
      </section>
    </>
  );
}
