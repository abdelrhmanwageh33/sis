import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-white pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="grid gap-8 border border-neutral-950 bg-neutral-950 px-6 py-12 text-white sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:py-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#d5aa3a]">Start a conversation</p>
            <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.1] tracking-normal sm:text-5xl">
              Bring premium implant workflows into your organization.
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-neutral-300">
              Connect with our team to evaluate digital planning, restorative services, and education programs for your network.
            </p>
          </div>
          <Link href="/contact" className="inline-flex min-h-14 w-fit items-center justify-center border rounded-md border-white bg-white !text-black px-8 text-sm font-medium ">
            Contact sis
          </Link>
        </div>
      </div>
    </section>
  );
}
