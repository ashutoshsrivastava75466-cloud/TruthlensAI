import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function LoadingCard() {
  return (
    <Card className="overflow-hidden" data-testid="loading-card">
      <Skeleton className="h-48 w-full" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-2/3" />
        <div className="flex justify-between pt-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-8 w-24" />
        </div>
      </div>
    </Card>
  );
}

export function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:max-w-2xl mx-auto" data-testid="loading-grid">
      {[...Array(3)].map((_, i) => (
        <LoadingCard key={i} />
      ))}
    </div>
  );
}
