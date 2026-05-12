import BlogCard from "./BlogCard";

const posts = [
  {
    title: "Designing implant workflows around fewer variables",
    excerpt: "A practical look at how simplified component logic can help clinical teams reduce chairside friction.",
    date: "May 2, 2026",
  },
  {
    title: "Why material finish matters in daily implant practice",
    excerpt: "How surface selection, tactile feedback, and restorative clarity work together across surgical cases.",
    date: "April 18, 2026",
  },
  {
    title: "Making digital planning easier to adopt",
    excerpt: "A lightweight framework for aligning surgeons, restorative clinicians, and lab partners around one plan.",
    date: "March 29, 2026",
  },
];

export default function BlogList() {
  return (
    <div className="mt-14 grid gap-px overflow-hidden border border-neutral-200 bg-neutral-200 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.title} {...post} />
      ))}
    </div>
  );
}
