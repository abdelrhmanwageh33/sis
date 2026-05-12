export default function ContactForm() {
  return (
    <form className="border border-neutral-200 bg-[#f8f7f4] p-6 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="grid gap-3 text-sm font-medium text-neutral-700">
          First name
          <input className="min-h-14 border border-neutral-300 bg-white px-4 text-neutral-950 outline-none transition focus:border-neutral-950" placeholder="Avery" />
        </label>
        <label className="grid gap-3 text-sm font-medium text-neutral-700">
          Last name
          <input className="min-h-14 border border-neutral-300 bg-white px-4 text-neutral-950 outline-none transition focus:border-neutral-950" placeholder="Morgan" />
        </label>
      </div>
      <label className="mt-6 grid gap-3 text-sm font-medium text-neutral-700">
        Work email
        <input type="email" className="min-h-14 border border-neutral-300 bg-white px-4 text-neutral-950 outline-none transition focus:border-neutral-950" placeholder="avery@clinic.com" />
      </label>
      <label className="mt-6 grid gap-3 text-sm font-medium text-neutral-700">
        Message
        <textarea className="min-h-40 border border-neutral-300 bg-white px-4 py-4 text-neutral-950 outline-none transition focus:border-neutral-950" placeholder="Tell us what you are trying to improve." />
      </label>
      <button type="button" className="mt-8 min-h-14 border border-neutral-950 bg-neutral-950 px-8 text-sm font-medium text-white transition hover:bg-white hover:text-neutral-950">
        Send message
      </button>
    </form>
  );
}
