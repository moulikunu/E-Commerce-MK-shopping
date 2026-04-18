const LoadingSkeleton = ({ count = 8 }: { count?: number }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="aspect-square bg-muted animate-shimmer" style={{ backgroundSize: "200% 100%", backgroundImage: "linear-gradient(90deg, transparent 0%, hsl(var(--secondary)) 50%, transparent 100%)" }} />
        <div className="p-4 space-y-3">
          <div className="h-3 bg-muted rounded w-1/3 animate-shimmer" style={{ backgroundSize: "200% 100%", backgroundImage: "linear-gradient(90deg, transparent 0%, hsl(var(--secondary)) 50%, transparent 100%)" }} />
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-2/3" />
          <div className="h-5 bg-muted rounded w-1/4" />
        </div>
      </div>
    ))}
  </div>
);

export default LoadingSkeleton;
