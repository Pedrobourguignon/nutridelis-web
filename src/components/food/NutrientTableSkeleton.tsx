import { Skeleton } from '@/components/ui/skeleton';

export function NutrientTableSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="mb-4 h-8 w-2/3 rounded-xl" />
      <div className="flex gap-1.5">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="h-6 w-28 rounded-lg" />
      <div className="overflow-hidden rounded-xl border border-border/60">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`flex justify-between px-4 py-2.5 ${i % 2 === 0 ? 'bg-card' : 'bg-muted/30'}`}>
            <Skeleton className="h-4 w-1/3 rounded" />
            <Skeleton className="h-4 w-16 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
