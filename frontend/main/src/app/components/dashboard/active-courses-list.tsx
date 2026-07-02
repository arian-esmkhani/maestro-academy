'use client';

import type { UserCourseDto } from '@/app/types/course';
import { CourseFeedbackCard } from './course-feedback-card';

interface ActiveCoursesListProps {
  courses: UserCourseDto[];
  onRemoveCourse: (courseTitle: string) => void;
}

export function ActiveCoursesList({ courses, onRemoveCourse }: ActiveCoursesListProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl sm:text-3xl font-headline font-bold text-primary text-center">
        Your Active Courses
      </h2>
      
      {courses.length > 0 ? (
        <div className="space-y-4">
          {courses.map((course, index) => (
            <CourseFeedbackCard 
              key={`${course.title}-${index}`}
              course={course} 
              onRemove={onRemoveCourse} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-6 border-2 border-dashed rounded-lg bg-muted/20">
          <p className="font-semibold text-lg text-muted-foreground mb-2">
            No active courses
          </p>
          <p className="text-sm text-muted-foreground">
            You are not currently enrolled in any courses
          </p>
        </div>
      )}
    </div>
  );
}
