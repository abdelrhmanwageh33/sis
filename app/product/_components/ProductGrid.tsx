import ProductCard from "./ProductCard";

const products = [
  {
    title: "Gold surface implant",
    description: "A premium surface system built for primary stability, biological response, and clear restorative indexing.",
    price: "Core system",
  },
  {
    title: "Tapered implant line",
    description: "A surgical range for everyday and complex indications, with consistent drilling logic and restorative flexibility.",
    price: "Surgical range",
  },
  {
    title: "Restorative components",
    description: "Abutments, scan bodies, and analogs that support digital planning from chairside evaluation through lab delivery.",
    price: "Digital workflow",
  },
];

export default function ProductGrid() {
  return (
    <section className="bg-[#f8f7f4] py-20 lg:py-28">
      <div className="mx-auto max-w-[1680px] px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#a77c19]">Catalog</p>
          <h2 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-normal text-neutral-950 sm:text-5xl">
            A focused portfolio with premium finish.
          </h2>
        </div>
      </div>
      <div className="mx-auto grid max-w-[1680px] gap-px border-y border-neutral-200 bg-neutral-200 px-0 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.title} {...product} />
        ))}
      </div>
    </section>
  );
}
