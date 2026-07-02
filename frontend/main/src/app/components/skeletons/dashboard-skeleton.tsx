import { Skeleton } from "@/app/components/ui/skeleton";

export function DashboardSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8 sm:py-12 space-y-8">
      {/* Header & User Card */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-48 mx-auto" />
        <UserCardSkeleton />
      </div>

      {/* Complete Profile Button */}
      <Skeleton className="h-10 w-40 mx-auto" />

      {/* Active Courses */}
      <div className="space-y-4">
        <Skeleton className="h-7 w-40 mx-auto" />
        <div className="space-y-4">
          <CourseSkeleton />
          <CourseSkeleton />
        </div>
      </div>

      {/* Quote Card */}
      <Skeleton className="h-32 w-full max-w-4xl mx-auto rounded-lg" />
    </div>
  );
}

function UserCardSkeleton() {
  return (
    <div className="p-4 border rounded-lg">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-7 w-40" />
            <Skeleton className="h-4 w-32" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Skeleton className="h-16 rounded" />
            <Skeleton className="h-16 rounded" />
          </div>
        </div>
        <div className="flex sm:flex-col gap-2 sm:w-32">
          <Skeleton className="h-9 w-full" />
          <Skeleton className="h-9 w-full" />
        </div>
      </div>
    </div>
  );
}

function CourseSkeleton() {
  return (
    <div className="flex flex-col sm:flex-row border rounded-lg overflow-hidden">
      <Skeleton className="aspect-video sm:w-1/3 md:w-1/4" />
      <div className="flex-1 p-4 space-y-3">
        <Skeleton className="h-6 w-3/4" />
        <div className="grid grid-cols-2 gap-2 text-sm">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
        </div>
        <div className="flex justify-between items-center pt-2">
          <Skeleton className="h-6 w-16" />
          <Skeleton className="h-9 w-24" />
        </div>
      </div>
    </div>
  );
}