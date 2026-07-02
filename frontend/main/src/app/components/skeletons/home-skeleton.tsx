import { Skeleton } from "@/app/components/ui/skeleton";

export function HomeSkeleton() {
  return (
    <div className="flex flex-col items-center w-full animate-pulse">
      {/* Hero Section Skeleton */}
      <section className="w-full pt-6 sm:pt-10">
        <div className="container px-3 sm:px-6">
          <div className="w-full max-w-6xl mx-auto">
            {/* Hero Card */}
            <div className="relative rounded-lg overflow-hidden bg-muted/50">
              <Skeleton className="h-48 xs:h-56 sm:h-64 md:h-80 lg:h-96 w-full" />
              <div className="absolute inset-0 p-4 sm:p-6 md:p-8 lg:p-12 flex items-center">
                <div className="space-y-3 sm:space-y-4 max-w-2xl">
                  <Skeleton className="h-6 w-32 bg-primary/20" />
                  <Skeleton className="h-8 xs:h-10 sm:h-12 lg:h-14 w-3/4 bg-primary/30" />
                  <Skeleton className="h-4 sm:h-5 w-full max-w-xl bg-muted-foreground/20" />
                  <Skeleton className="h-4 sm:h-5 w-2/3 max-w-lg bg-muted-foreground/20" />
                  <div className="flex flex-col xs:flex-row gap-3 pt-2">
                    <Skeleton className="h-10 w-32 bg-accent/30" />
                    <Skeleton className="h-10 w-36 bg-muted-foreground/20" />
                  </div>
                </div>
              </div>
            </div>

            {/* Instructor Slider Skeleton */}
            <div className="mt-12 sm:mt-16 lg:mt-20">
              <div className="text-center mb-8">
                <Skeleton className="h-8 w-64 mx-auto bg-primary/20" />
                <Skeleton className="h-4 w-80 mx-auto mt-3 bg-muted-foreground/20" />
              </div>
              <div className="flex gap-4 overflow-hidden">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex-shrink-0 w-48 sm:w-56 md:w-64">
                    <Skeleton className="h-64 sm:h-72 rounded-lg bg-muted/50" />
                  </div>
                ))}
              </div>
            </div>

            {/* Discount Banner Skeleton */}
            <div className="mt-8 sm:mt-12 max-w-4xl mx-auto">
              <Skeleton className="h-20 sm:h-24 rounded-lg bg-accent/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Instrument Categories Skeleton */}
      <section className="w-full py-12 sm:py-16 bg-muted/30">
        <div className="container px-3 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <Skeleton className="h-8 sm:h-10 w-48 mx-auto bg-primary/20" />
            <Skeleton className="h-4 w-64 mx-auto mt-3 bg-muted-foreground/20" />
          </div>
          <div className="flex flex-col items-center gap-4 sm:gap-6">
            {/* First Row */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
              {[...Array(4)].map((_, i) => (
                <Skeleton 
                  key={i} 
                  className="w-32 h-36 xs:w-36 xs:h-42 sm:w-40 sm:h-46 bg-muted/50"
                  style={{ 
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' 
                  }} 
                />
              ))}
            </div>
            {/* Second Row */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton 
                  key={i} 
                  className="w-32 h-36 xs:w-36 xs:h-42 sm:w-40 sm:h-46 bg-muted/50"
                  style={{ 
                    clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' 
                  }} 
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sales Sliders Skeleton */}
      <section className="w-full py-8 sm:py-12">
        <div className="container px-3 sm:px-6">
          {/* Instruments Slider */}
          <div className="mb-12 sm:mb-16">
            <div className="text-center mb-6 sm:mb-8">
              <Skeleton className="h-8 w-56 mx-auto bg-primary/20" />
              <Skeleton className="h-4 w-72 mx-auto mt-3 bg-muted-foreground/20" />
            </div>
            <div className="flex gap-3 sm:gap-4 overflow-hidden">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-40 xs:w-44 sm:w-48">
                  <Skeleton className="h-56 sm:h-60 rounded-lg bg-muted/50" />
                </div>
              ))}
            </div>
          </div>

          {/* Books Slider */}
          <div>
            <div className="text-center mb-6 sm:mb-8">
              <Skeleton className="h-8 w-48 mx-auto bg-primary/20" />
              <Skeleton className="h-4 w-64 mx-auto mt-3 bg-muted-foreground/20" />
            </div>
            <div className="flex gap-3 sm:gap-4 overflow-hidden">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-40 xs:w-44 sm:w-48">
                  <Skeleton className="h-56 sm:h-60 rounded-lg bg-muted/50" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Card Skeleton */}
      <section className="w-full py-8 sm:py-12">
        <div className="container px-3 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <Skeleton className="h-32 sm:h-40 md:h-48 rounded-xl bg-primary/10" />
          </div>
        </div>
      </section>

      {/* Testimonials Skeleton */}
      <section className="w-full py-12 sm:py-16 bg-muted/30">
        <div className="container px-3 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <Skeleton className="h-8 sm:h-10 w-64 mx-auto bg-primary/20" />
            <Skeleton className="h-4 w-80 mx-auto mt-3 bg-muted-foreground/20" />
          </div>
          <div className="flex gap-4 sm:gap-6 overflow-hidden">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex-shrink-0 w-72 sm:w-80 md:w-96">
                <Skeleton className="h-48 sm:h-56 rounded-lg bg-muted/50" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}