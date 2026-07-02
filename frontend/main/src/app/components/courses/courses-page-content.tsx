'use client';
import { InstructorSlider } from "@/app/components/carousels/instructor-carousel"
import { InstrumentCategories } from "@/app/components/home/instrument-categories";
import { TrendingCourses } from "@/app/components/carousels/trending-courses";

export function CoursesPageContent() {
  return (
    <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12 md:space-y-20">
      {/* Header Section */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-headline font-bold text-primary">
          Find Your Course
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Explore our wide range of courses taught by world-class instructors. 
          Whether you're a beginner or an advanced musician, we have something for you.
        </p>
      </div>

      {/* Instructors Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-headline font-semibold text-primary">
            Learn from the Best
          </h2>
          <p className="text-muted-foreground">
            Discover courses by our expert instructors
          </p>
        </div>
        <InstructorSlider />
      </section>

      {/* Instruments Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-headline font-semibold text-primary">
            Or Choose by Instrument
          </h2>
          <p className="text-muted-foreground">
            Browse courses based on your instrument of choice
          </p>
        </div>
        <InstrumentCategories />
      </section>

      {/* Trending Courses Section */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-headline font-semibold text-primary">
            Trending Courses
          </h2>
          <p className="text-muted-foreground">
            Most popular courses among our students
          </p>
        </div>
        <TrendingCourses />
      </section>
    </div>
  );
}