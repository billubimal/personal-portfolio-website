export function LoadingSkeleton() {
  return (
    <div className="section">
      <div className="grid gap-6 md:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="h-64 animate-pulse rounded-lg bg-white/7" />
        ))}
      </div>
    </div>
  );
}
