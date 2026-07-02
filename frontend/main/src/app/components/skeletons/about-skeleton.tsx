import { Skeleton } from "@/app/components/ui/skeleton";

export function AboutSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 max-w-4xl">
      <div className="text-center space-y-4 mb-8 sm:mb-12">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-5 w-80 mx-auto" />
      </div>
      
      <div className="p-6 border rounded-lg">
        <Skeleton className="h-7 w-48 mb-6" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
        </div>
        <Skeleton className="h-48 sm:h-64 md:h-80 w-full my-6 rounded" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-10/12" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    </div>
  );
}