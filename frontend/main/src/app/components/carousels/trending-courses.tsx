'use client'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/components/ui/carousel"
import { CourseDto } from '@/app/types/course'
import { CourseCard } from "@/app/components/courses/course-card"
import Autoplay from "embla-carousel-autoplay"
import { useRef, useEffect, useState } from "react"
import { useSlider } from '@/app/hooks/use-slider-data'

export function TrendingCourses() {
  const plugin = useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  const { getTrendCourses, loading, error } = useSlider()
  const [trendingCourses, setTrendingCourses] = useState<CourseDto[]>([])
  const [hasFetched, setHasFetched] = useState(false)

  useEffect(() => {
    if (hasFetched) return

    const fetchTrendingCourses = async () => {
      console.log('Fetching trending courses...')
      const coursesData = await getTrendCourses()
      if (coursesData) {
        setTrendingCourses(coursesData)
        setHasFetched(true)
      }
    }

    fetchTrendingCourses()
  }, [getTrendCourses, hasFetched])

  if (loading && !hasFetched) {
    return (
      <section className="w-full">
        <div className="text-center mb-8 sm:mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-bold text-primary">
            Trending Courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Loading trending courses...
          </p>
        </div>
        <div className="flex justify-center">
          <div className="animate-pulse bg-muted h-48 w-full max-w-md rounded-lg"></div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section className="w-full">
        <div className="text-center mb-8 sm:mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-bold text-primary">
            Trending Courses
          </h2>
          <p className="text-red-500 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Error loading courses. Please try again later.
          </p>
        </div>
      </section>
    )
  }

  // حالت عدم وجود دوره
  if (trendingCourses.length === 0 && hasFetched) {
    return (
      <section className="w-full">
        <div className="text-center mb-8 sm:mb-12 space-y-3">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-bold text-primary">
            Trending Courses
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            No trending courses available at the moment.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="w-full">
      <div className="text-center mb-8 sm:mb-12 space-y-3">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-headline font-bold text-primary">
          Trending Courses
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Discover our most popular courses, loved by students for their engaging content and expert instruction.
        </p>
      </div>
      
      <Carousel
        opts={{ 
          align: "start", 
          loop: true,
          dragFree: false
        }}
        plugins={[plugin.current]}
        className="w-full relative"
      >
        <CarouselContent className="-ml-2 sm:-ml-4">
          {trendingCourses.map((course) => (
            <CarouselItem 
              key={course.id} 
              className="pl-2 sm:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <div className="p-1 h-full">
                <CourseCard 
                  course={course} 
                  instructor={null}
                  showAddToDashboard={true} 
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <CarouselPrevious className="hidden sm:flex -left-4" />
        <CarouselNext className="hidden sm:flex -right-4" />
      </Carousel>
    </section>
  )
}