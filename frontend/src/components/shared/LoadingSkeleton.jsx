function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045]">
      <div className="h-44 animate-pulse bg-white/10" />
      <div className="space-y-4 p-5">
        <div className="h-4 w-20 animate-pulse rounded-full bg-white/10" />
        <div className="h-6 w-3/4 animate-pulse rounded bg-white/10" />
        <div className="h-10 w-full animate-pulse rounded-xl bg-white/10" />
      </div>
    </div>
  );
}

export default function LoadingSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" data-testid="loading-skeleton">
      {Array.from({ length: 6 }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
}

