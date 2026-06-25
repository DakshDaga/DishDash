import { RefreshCcw } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="rounded-2xl border border-red-400/20 bg-red-400/10 px-6 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-red-200">Menu sync issue</p>
          <h2 className="mt-2 text-xl font-semibold text-cream">{message}</h2>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-5 py-2 text-sm font-bold text-ink transition hover:bg-white"
        >
          <RefreshCcw className="h-4 w-4" aria-hidden="true" />
          Retry
        </button>
      </div>
    </div>
  );
}

