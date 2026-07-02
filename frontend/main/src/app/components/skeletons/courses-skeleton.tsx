import { Skeleton } from "@/app/components/ui/skeleton";

export function CoursesSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 space-y-12 md:space-y-20">
      {/* Header Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <Skeleton className="h-10 w-64 mx-auto" />
        <Skeleton className="h-5 w-80 mx-auto" />
      </div>

      {/* Instructors Section */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <Skeleton className="h-8 w-48 mx-auto" />
          <Skeleton className="h-4 w-56 mx-auto" />
        </div>
        <Skeleton className="h-48 w-full rounded-lg" />
      </div>

      {/* Instruments Section */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <Skeleton className="h-8 w-56 mx-auto" />
          <Skeleton className="h-4 w-64 mx-auto" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="aspect-square rounded-lg" />
          ))}
        </div>
      </div>

      {/* Trending Courses Section */}
      <div className="space-y-8">
        <div className="text-center space-y-2">
          <Skeleton className="h-8 w-52 mx-auto" />
          <Skeleton className="h-4 w-60 mx-auto" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="aspect-[4/3] rounded-lg" />
          ))}
        </div>
      </div>
    </div>
  );
}