'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Clock, DollarSign, Target, CheckCircle } from 'lucide-react';
import { useToast } from '@/app/hooks/use-toast';
import type { InstructorDto } from '@/app/types/course';
import { useCourses } from '@/app/hooks/use-courses';
import { CourseDto } from '@/app/types/course';

interface InstructorCoursesModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  instructor: InstructorDto;
  courses?: CourseDto[];
}

export function InstructorCoursesModal({ 
  isOpen, 
  onOpenChange, 
  instructor,
  courses = []
}: InstructorCoursesModalProps) {
  const { toast } = useToast();

  const handleRegister = async (course: CourseDto) => {
    try {
      const result = await useCourses().saveCourseForUser(course.id);
      
      if (result && result.success) {
        toast({
          title: 'Registration Successful!',
          description: `${course.title} has been added to your courses.`,
          action: <CheckCircle className="text-green-500" />,
        });
      } else {
        toast({
          title: 'Registration Failed!',
          description: result?.message || 'Failed to register for the course.',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Registration Error!',
        description: 'An error occurred while registering for the course.',
        variant: 'destructive',
      });
    } finally {
      onOpenChange(false);
    }
  };

  const displayPrice = (course: CourseDto) => {
    if (course.new_price < course.price) {
      return (
        <div className="flex items-center gap-2 font-bold text-primary text-lg">
          <span className="text-muted-foreground line-through text-base">
            ${course.price}
          </span>
          <div className="flex items-center text-primary">
            <DollarSign className="h-5 w-5" />
            <span>{course.new_price}</span>
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex items-center text-primary font-bold text-lg">
        <DollarSign className="h-5 w-5" />
        <span>{course.price}</span>
      </div>
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4">
          <div className="flex items-center space-x-4">
            {instructor.image_url && (
              <div className="relative h-20 w-20 flex-shrink-0">
                <Image
                  src={instructor.image_url}
                  alt={instructor.teacher_name}
                  fill
                  className="rounded-full object-cover"
                />
              </div>
            )}
            <div className="flex-grow">
              <DialogTitle className="font-headline text-2xl sm:text-3xl text-primary">
                {instructor.teacher_name}
              </DialogTitle>
              <DialogDescription className="text-base sm:text-lg text-accent font-semibold">
                {instructor.description}
              </DialogDescription>

            </div>
          </div>
        </DialogHeader>
        <ScrollArea className="flex-grow px-6">
          <div className="py-4 space-y-6">
            {courses.length > 0 ? (
              courses.map((course, index) => (
                <Card key={index} className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="font-headline text-xl flex items-center justify-between">
                      {course.title}
                      {course.is_trend && (
                        <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-md">
                          Trend
                        </span>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <p>{course.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-accent" />
                        <span>{course.class_time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-accent" />
                        <span>{course.focus}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-accent font-semibold">Level:</span>
                        <span>{course.level}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-accent font-semibold">Instrument:</span>
                        <span>{course.instrument_name}</span>
                      </div>
                      <div className="flex items-center gap-2 col-span-full">
                        <span className="text-accent font-semibold">Available Spots:</span>
                        <span>{course.capacity}</span>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center">
                    {displayPrice(course)}
                    <Button onClick={() => handleRegister(course)}>
                      Register Now
                    </Button>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-10">
                No courses are currently available for this instructor. Please check back later.
              </p>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
