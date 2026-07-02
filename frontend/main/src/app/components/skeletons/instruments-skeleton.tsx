import { Skeleton } from "@/app/components/ui/skeleton";

export function InstrumentsSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-5 w-80 mx-auto" />
      </div>

      {/* Campaign Card */}
      <Skeleton className="h-48 sm:h-60 w-full rounded-lg" />

      {/* Filters */}
      <div className="p-4 border rounded-lg bg-muted/20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {[...Array(12)].map((_, i) => (
          <Skeleton key={i} className="aspect-square rounded-lg" />
        ))}
      </div>

      {/* Sales Slider */}
      <div className="pt-6 border-t">
        <Skeleton className="h-40 w-full rounded-lg" />
      </div>
    </div>
  );
}