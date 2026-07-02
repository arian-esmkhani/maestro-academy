// testimonials.tsx
'use client'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/app/components/ui/carousel"
import { TestimonialCard } from "@/app/components/cards/testimonial-card"
import Autoplay from "embla-carousel-autoplay"
import { useRef, useEffect, useState } from "react"
import { useComments } from "@/app/hooks/use-comment"

interface Testimonial {
  id: string;
  name: string;
  quote: string;
  imageUrl: string;
  imageHint: string;
  rating?: number;
  role?: string;
}

export function Testimonials() {
  const plugin = useRef(Autoplay({ delay: 5500, stopOnInteraction: true }));
  const { findAllComment, loading, error } = useComments();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    const fetchTestimonials = async () => {
      const comments = await findAllComment();
      
      if (comments && Array.isArray(comments) && comments.length > 0) {
        const formattedTestimonials: Testimonial[] = comments
          .filter((comment: any) => comment.approved)
          .map((comment: any) => ({
            id: comment.id,
            name: comment.username,
            quote: comment.comment,
            imageUrl: `/api/placeholder/80/80?text=${comment.username.charAt(0)}`,
            imageHint: comment.username,
            rating: 5,
            role: `Student - ${comment.courseTitle}`
          }));
        setTestimonials(formattedTestimonials);
      }
    };

    fetchTestimonials();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) {
    return (
      <section className="w-full py-12 xs:py-16 sm:py-20 md:py-24 lg:py-28 bg-gradient-to-b from-background via-muted/30 to-background">
        <div className="container mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-muted-foreground">Loading testimonials...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-12 xs:py-16 sm:py-20 md:py-24 lg:py-28 bg-gradient-to-b from-background via-muted/30 to-background">
      <div className="container mx-auto px-3 xs:px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 xs:mb-10 sm:mb-12 lg:mb-16 max-w-4xl mx-auto">
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-primary mb-3 xs:mb-4 sm:mb-5">
            Words from Our Students
          </h2>
          <p className="text-muted-foreground text-sm xs:text-base sm:text-lg md:text-xl leading-relaxed xs:leading-relaxed px-2 xs:px-4">
            Discover why thousands of students trust Harmonia Hub for their musical journey
          </p>
        </div>

        {testimonials.length > 0 && (
          <Carousel
            opts={{ 
              align: "start", 
              loop: true,
              slidesToScroll: 1,
              breakpoints: {
                '(min-width: 480px)': { slidesToScroll: 1 },
                '(min-width: 768px)': { slidesToScroll: 2 },
                '(min-width: 1024px)': { slidesToScroll: 2 },
                '(min-width: 1280px)': { slidesToScroll: 3 }
              }
            }}
            plugins={[plugin.current]}
            className="w-full max-w-7xl mx-auto"
          >
            <CarouselContent className="-ml-2 xs:-ml-3 sm:-ml-4">
              {testimonials.map((item) => (
                <CarouselItem 
                  key={item.id} 
                  className="pl-2 xs:pl-3 sm:pl-4 basis-full xs:basis-4/5 sm:basis-2/3 md:basis-1/2 lg:basis-1/2 xl:basis-1/3"
                >
                  <div className="h-full p-1 xs:p-1.5 sm:p-2 lg:p-3">
                    <TestimonialCard 
                      name={item.name} 
                      quote={item.quote} 
                      imageUrl={item.imageUrl} 
                      imageHint={item.imageHint}
                      rating={item.rating}
                      role={item.role}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            
            <div className="flex justify-center lg:justify-end items-center gap-3 mt-6 xs:mt-8 sm:mt-10 lg:mt-12 px-2 xs:px-4">
              <CarouselPrevious className="static lg:absolute left-2 xl:left-4 transform-none lg:transform -translate-y-1/2 scale-90 xs:scale-95 sm:scale-100 bg-background/80 backdrop-blur-sm border-2 hover:bg-accent hover:text-accent-foreground transition-all duration-300" />
              <CarouselNext className="static lg:absolute right-2 xl:right-4 transform-none lg:transform -translate-y-1/2 scale-90 xs:scale-95 sm:scale-100 bg-background/80 backdrop-blur-sm border-2 hover:bg-accent hover:text-accent-foreground transition-all duration-300" />
            </div>
          </Carousel>
        )}

        <div className="mt-12 xs:mt-16 sm:mt-20 lg:mt-24 grid grid-cols-2 xs:grid-cols-3 lg:grid-cols-4 gap-4 xs:gap-6 sm:gap-8 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary mb-1 xs:mb-2">500+</div>
            <div className="text-xs xs:text-sm text-muted-foreground">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary mb-1 xs:mb-2">4.9★</div>
            <div className="text-xs xs:text-sm text-muted-foreground">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary mb-1 xs:mb-2">50+</div>
            <div className="text-xs xs:text-sm text-muted-foreground">Expert Instructors</div>
          </div>
          <div className="text-center col-span-2 xs:col-span-1">
            <div className="text-2xl xs:text-3xl sm:text-4xl font-bold text-primary mb-1 xs:mb-2">10+</div>
            <div className="text-xs xs:text-sm text-muted-foreground">Years Experience</div>
          </div>
        </div>
      </div>
    </section>
  );
}