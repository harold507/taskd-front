
import type { OfferCategory } from "../types";

const categories: OfferCategory[] = [
  { id: 1, name: "Web Design" },
  { id: 2, name: "Java" },
  { id: 3, name: "Marketing" },
  { id: 4, name: "DevOps" },
  { id: 5, name: "Développement mobile" },
  { id: 6, name: "Intelligence artificielle" },
  { id: 7, name: "Datascience" },
];

export default function CategoryFilter() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className="rounded-md border border-[#D9D9D9] bg-white px-4 py-2 text-xs font-medium text-black transition-colors hover:border-[#0092E4] hover:text-[#0092E4]"
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}
