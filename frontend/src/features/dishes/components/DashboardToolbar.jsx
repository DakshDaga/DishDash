import { Search } from "lucide-react";
import { FILTERS } from "../utils/dishFilters";

const filterLabels = {
  [FILTERS.all]: "All",
  [FILTERS.published]: "Published",
  [FILTERS.unpublished]: "Unpublished"
};

export default function DashboardToolbar({ searchTerm, onSearchChange, activeFilter, onFilterChange }) {
  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4 sm:flex-row sm:items-center sm:justify-between">
      <label className="relative block flex-1">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
        <span className="sr-only">Search dishes</span>
        <input
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search dishes..."
          className="w-full rounded-full border border-white/10 bg-ink/60 py-3 pl-11 pr-4 text-sm text-cream outline-none transition placeholder:text-stone-500 focus:border-saffron/60 focus:ring-4 focus:ring-saffron/10"
        />
      </label>
      <div className="flex rounded-full border border-white/10 bg-ink/70 p-1">
        {Object.values(FILTERS).map((filter) => {
          const active = activeFilter === filter;

          return (
            <button
              key={filter}
              type="button"
              onClick={() => onFilterChange(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                active ? "bg-saffron text-ink" : "text-stone-300 hover:bg-white/8 hover:text-cream"
              }`}
            >
              {filterLabels[filter]}
            </button>
          );
        })}
      </div>
    </section>
  );
}

