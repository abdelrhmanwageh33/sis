type ProductCardProps = {
  title: string;
  description: string;
  price?: string;
  meta?: string;
};

export default function ProductCard({ title, description, price, meta }: ProductCardProps) {
  return (
    <article className="flex min-h-[320px] flex-col bg-white p-8 transition duration-300 hover:bg-[#fbfaf7] sm:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a77c19]">{meta ?? price}</p>
      <h2 className="mt-8 text-3xl font-semibold leading-tight tracking-normal text-neutral-950">{title}</h2>
      <p className="mt-5 flex-1 leading-8 text-neutral-600">{description}</p>
      {price ? <p className="mt-8 text-sm font-semibold text-neutral-950">{price}</p> : null}
    </article>
  );
}
