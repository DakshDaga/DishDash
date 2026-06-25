import { SearchX } from "lucide-react";

export default function EmptyState({ onReset }) {
  return (
    <div className="rounded-2xl border border-dashed border-white/14 bg-white/[0.035] px-6 py-14 text-center">
      <SearchX className="mx-auto h-10 w-10 text-saffron" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-semibold text-cream">No dishes match this view</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-stone-400">
        Try clearing the search or switching back to the full menu list.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-6 rounded-full bg-saffron px-5 py-2 text-sm font-bold text-ink transition hover:bg-amber-300"
      >
        Reset filters
      </button>
    </div>
  );
}

