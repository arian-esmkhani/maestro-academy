'use client';

import { Card, CardContent, CardFooter, CardHeader } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '../ui/badge';
import { ArrowRight, DollarSign, BarChart, PlusCircle, CheckCircle } from 'lucide-react';
import { motion} from 'framer-motion';
import { useState } from 'react';
import { InstructorCoursesModal } from '../modals/instructor-courses-modal';
import { useToast } from '@/app/hooks/use-toast';
import { CourseDto } from '@/app/types/course';
import { InstructorDto } from '@/app/types/course';
import { useCourses } from '@/app/hooks/use-courses';
import { UserCourseDto } from '@/app/types/course';

interface CourseCardProps {
  course: CourseDto;
  instructor: InstructorDto | null;
  showAddToDashboard?: boolean;
}

export function CourseCard({ course, instructor, showAddToDashboard = false}: CourseCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();
  const { getUserCourses, saveCourseForUser } = useCourses();

  const originalPrice = course.price;
  const discountedPrice = course.new_price;

  const handleRegister = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const existingCourses = await getUserCourses();
    
      if (existingCourses && existingCourses.some((c: UserCourseDto) => c.title === course.title)) {
        toast({
          title: 'Already Registered!',
          description: `You have already initiated registration for ${course.title}. Check your dashboard.`,
          variant: 'destructive',
        });
        return;
      }

      const result = await saveCourseForUser(course.id);
    
      if (result) {
        toast({
          title: 'Registration Initiated!',
          description: `${course.title} has been added to your dashboard. Please complete the payment.`,
          action: <CheckCircle className="text-green-500" />,
        });
      }
    } catch {
        toast({
        title: 'Registration Failed!',
        description: 'Failed to register for the course. Please try again.',
        variant: 'destructive',
      });
    }
  };

  const handleClick = () => {
    if (!showAddToDashboard) {
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <motion.div 
        className="h-full"
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        onClick={handleClick}
      >
        <Card className={`flex flex-col h-full overflow-hidden group ${!showAddToDashboard ? 'cursor-pointer hover:shadow-md' : ''} transition-shadow`}>
          <CardHeader className="p-0 relative">
            <div className="absolute top-2 right-2 z-10">
              <Badge variant="secondary" className="bg-accent text-accent-foreground">Trending</Badge>
            </div>
            <div className="absolute top-2 left-2 z-10">
              <Badge variant="destructive" className="text-xs font-bold">-10%</Badge>
            </div>
            <div className="relative aspect-video">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-lg font-semibold text-white drop-shadow-md line-clamp-1">{course.title}</h3>
              <p className="text-sm text-white/90 font-medium">
                by {instructor?.teacher_name || 'Unknown Instructor'}
              </p>
            </div>
          </CardHeader>
          
          <CardContent className="p-4 flex-grow">
            <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{course.description}</p>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <BarChart className="h-4 w-4" />
                <span>{course.level}</span>
              </div>
              <div className="flex items-center gap-2 font-semibold">
                <span className="text-muted-foreground line-through text-sm">${originalPrice}</span>
                <div className="flex items-center text-primary">
                  <DollarSign className="h-4 w-4" />
                  <span>${discountedPrice}</span>
                </div>
              </div>
            </div>
          </CardContent>
          
          <CardFooter className="p-4 pt-0">
            {showAddToDashboard ? (
              <Button className="w-full" onClick={handleRegister} size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add to Dashboard
              </Button>
            ) : (
              <Button className="w-full group/btn" variant="outline" size="sm">
                View Details 
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            )}
          </CardFooter>
        </Card>
      </motion.div>
      
      {!showAddToDashboard && (
        <InstructorCoursesModal
          isOpen={isModalOpen}
          onOpenChange={setIsModalOpen}
          instructor={instructor || { id: 0, teacher_name: 'Unknown', description: '', image_url: '' }}
          courses={[]}
        />
      )}
    </>
  );
}