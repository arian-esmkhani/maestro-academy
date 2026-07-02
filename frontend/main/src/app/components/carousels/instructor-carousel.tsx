'use client'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/components/ui/carousel"
import { Card, CardContent } from "@/app/components/ui/card"
import { useSlider } from "@/app/hooks/use-slider-data"
import { useCourses } from '@/app/hooks/use-courses'
import Image from "next/image"
import Autoplay from "embla-carousel-autoplay"
import { useState, useEffect, useCallback, useRef } from "react"
import type { InstructorInSliderDto } from "@/app/types/slider"
import { InstructorCoursesModal } from "@/app/components/modals/instructor-courses-modal"
import { User, Loader2 } from "lucide-react"
import { CourseDto } from '@/app/types/course'

export function InstructorSlider() {
  const [selectedInstructor, setSelectedInstructor] = useState<InstructorInSliderDto | null>(null);
  const [instructors, setInstructors] = useState<InstructorInSliderDto[]>([]);
  const [instructorCourses, setInstructorCourses] = useState<CourseDto[]>([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [hasFetched, setHasFetched] = useState(false);
  
  const { loading, error, getInstructors } = useSlider();
  const { getInstructorCourses } = useCourses();

  const getInstructorsRef = useRef(getInstructors);

  useEffect(() => {
    getInstructorsRef.current = getInstructors;
  }, [getInstructors]);

  useEffect(() => {
    if (hasFetched) return;

    const loadInstructors = async () => {
      try {
        const data = await getInstructorsRef.current();
        if (data) {
          setInstructors(data);
          setHasFetched(true);
        }
      } catch (err) {
        console.error('Failed to load instructors:', err);
      }
    };

    loadInstructors();
  }, [hasFetched]);

  const handleInstructorClick = useCallback(async (instructor: InstructorInSliderDto) => {
    setSelectedInstructor(instructor);
    setLoadingCourses(true);
    
    try {
      const coursesData = await getInstructorCourses(instructor.id, 1);
      if (coursesData && coursesData.length > 0) {
        const firstInstructorData = coursesData[0];
        setInstructorCourses(firstInstructorData?.courses || []);
      } else {
        setInstructorCourses([]);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
      setInstructorCourses([]);
    } finally {
      setLoadingCourses(false);
    }
  }, [getInstructorCourses]);

  const closeModal = useCallback(() => {
    setSelectedInstructor(null);
    setInstructorCourses([]);
  }, []);

  if (loading && !hasFetched) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-40">
          <div className="flex items-center gap-2">
            <Loader2 className="h-5 w-5 animate-spin" />
            <div className="text-lg">Loading instructors...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-40">
          <div className="text-lg text-red-500">Error: {error}</div>
        </div>
      </div>
    );
  }

  if (!instructors || instructors.length === 0) {
    return (
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center h-40">
          <div className="text-lg text-muted-foreground">No instructors found</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Carousel
        opts={{
          align: "start",
          loop: true,
          slidesToScroll: 1,
        }}
        plugins={[
          Autoplay({
            delay: 5000,
            stopOnInteraction: true,
            stopOnMouseEnter: true,
          }),
        ]}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <CarouselContent className="-ml-2 sm:-ml-4">
          {instructors.map((instructor) => (
            <CarouselItem 
              key={instructor.id} 
              className="pl-2 sm:pl-4 basis-full xs:basis-1/2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <div className="p-1 h-full">
                <Card 
                  className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 active:scale-95 h-full flex flex-col cursor-pointer bg-card border-2 border-transparent hover:border-primary/20 group"
                  onClick={() => handleInstructorClick(instructor)}
                >
                  <CardContent className="flex flex-col items-center p-4 sm:p-6 text-center flex-grow space-y-3 sm:space-y-4">
                    <div className="relative h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 mb-2 sm:mb-4 flex-shrink-0">
                      {instructor.image_url ? (
                        <Image
                          src={instructor.image_url}
                          alt={instructor.teacher_name}
                          fill
                          className="rounded-full object-cover border-4 border-accent/20 group-hover:border-accent transition-all duration-300"
                          sizes="(max-width: 640px) 80px, (max-width: 1024px) 96px, 112px"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-muted border-4 border-accent/20 group-hover:border-accent transition-all duration-300 flex items-center justify-center">
                          <User className="h-6 w-6 sm:h-8 sm:w-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2 flex-grow flex flex-col justify-center w-full">
                      <h3 className="text-lg sm:text-xl font-headline text-primary font-bold leading-tight line-clamp-1">
                        {instructor.teacher_name}
                      </h3>
                      <p className="text-sm sm:text-base font-semibold text-accent leading-tight">
                        {instructor.instrumentsText}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3 mt-1">
                        {instructor.description}
                      </p>
                    </div>
                    
                    <div className="pt-2 w-full">
                      <span className="inline-block text-xs font-medium text-primary border border-primary/30 rounded-full px-3 py-1 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        View Courses
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <div className="flex justify-center sm:justify-end gap-4 mt-6 sm:mt-8">
          <CarouselPrevious className="static sm:absolute left-4 transform-none sm:transform -translate-y-1/2" />
          <CarouselNext className="static sm:absolute right-4 transform-none sm:transform -translate-y-1/2" />
        </div>
      </Carousel>

      {selectedInstructor && (
        <InstructorCoursesModal
          isOpen={!!selectedInstructor}
          onOpenChange={(isOpen) => !isOpen && closeModal()}
          instructor={{
            id: selectedInstructor.id,
            teacher_name: selectedInstructor.teacher_name,
            description: selectedInstructor.description,
            image_url: selectedInstructor.image_url
          }}
          courses={instructorCourses}
        />
      )}
    </>
  )
}