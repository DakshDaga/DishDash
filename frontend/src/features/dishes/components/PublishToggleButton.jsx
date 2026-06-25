export default function PublishToggleButton({ isPublished, pending, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      className={`group inline-flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm font-bold transition disabled:cursor-wait disabled:opacity-70 ${
        isPublished
          ? "border-emerald-300/20 bg-emerald-400/10 text-emerald-100 hover:bg-emerald-400/15"
          : "border-saffron/25 bg-saffron/10 text-amber-100 hover:bg-saffron/15"
      }`}
    >
      <span>{pending ? "Saving..." : isPublished ? "Unpublish dish" : "Publish dish"}</span>
      <span
        className={`relative h-6 w-11 rounded-full transition ${
          isPublished ? "bg-emerald-300/50" : "bg-stone-600"
        }`}
        aria-hidden="true"
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-cream transition ${
            isPublished ? "left-6" : "left-1"
          }`}
        />
      </span>
    </button>
  );
}

