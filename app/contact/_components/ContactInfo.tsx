export default function ContactInfo() {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a77c19]">Contact</p>
      <h1 className="mt-6 text-5xl font-semibold leading-[1.1] tracking-normal text-neutral-950 sm:text-6xl">
        Talk with our clinical team.
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-8 text-neutral-600">
        Share a little about your clinic, network, or distribution needs. We will respond with a clear next step for a focused product conversation.
      </p>
      <div className="mt-12 space-y-6 border-t border-neutral-200 pt-8 text-sm text-neutral-600">
        <p>
          <span className="block font-semibold text-neutral-950">Email</span>
          hello@aurelia.example
        </p>
        <p>
          <span className="block font-semibold text-neutral-950">Office</span>
          44 Market Street, New York, NY
        </p>
        <p>
          <span className="block font-semibold text-neutral-950">Hours</span>
          Monday to Friday, 9:00 AM - 5:00 PM
        </p>
      </div>
    </div>
  );
}
