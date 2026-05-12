import ContactForm from "./_components/ContactForm";
import ContactInfo from "./_components/ContactInfo";

export default function ContactPage() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1680px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:px-16 xl:px-24">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  );
}
