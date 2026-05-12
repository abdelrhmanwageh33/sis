type BlogCardProps = {
  title: string;
  excerpt: string;
  date: string;
};

export default function BlogCard({ title, excerpt, date }: BlogCardProps) {
  return (
    <article className="min-h-[340px] bg-white p-8 transition duration-300 hover:bg-[#fbfaf7] sm:p-10">
      <p className="text-sm font-medium text-[#a77c19]">{date}</p>
      <h2 className="mt-10 text-3xl font-semibold leading-tight tracking-normal text-neutral-950">{title}</h2>
      <p className="mt-5 leading-8 text-neutral-600">{excerpt}</p>
    </article>
  );
}
