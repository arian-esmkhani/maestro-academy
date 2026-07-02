import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/app/components/ui/dialog';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import Image from 'next/image';
import { Card, CardContent } from '../ui/card';
import { InstructorCoursesModal } from './instructor-courses-modal';
import type { InstructorInSliderDto} from '@/app/types/slider';
import { useSlider } from '@/app/hooks/use-slider-data';
import { useCourses } from '@/app/hooks/use-courses';
import { User } from 'lucide-react';
import { CourseDto } from '@/app/types/course';
import { InstructorDto } from '@/app/types/course';

interface InstrumentInstructorsModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  instrumentName: string;
  instrumentId: number;
  instructorIds: number[];
}

function convertToInstructorInSliderDto(instructor: InstructorDto): InstructorInSliderDto {
  return {
    id: instructor.id,
    teacher_name: instructor.teacher_name,
    description: instructor.description || '',
    image_url: instructor.image_url,
    instrumentsText: instructor.instrument_name || 'Instrument'
  };
}

export function InstrumentInstructorsModal({ 
  isOpen, 
  onOpenChange, 
  instrumentName, 
  instrumentId,
  instructorIds 
}: InstrumentInstructorsModalProps) {
  const [selectedInstructor, setSelectedInstructor] = useState<InstructorInSliderDto | null>(null);
  const [instructorCourses, setInstructorCourses] = useState<CourseDto[]>([]);
  const [availableInstructors, setAvailableInstructors] = useState<InstructorInSliderDto[]>([]);
  
  const { loading, error, getInstructors } = useSlider();
  const { getInstructorsForInstrument } = useCourses();

  useEffect(() => {
    const loadInstructors = async () => {
      if (isOpen) {
        const data = await getInstructorsForInstrument(instrumentId, 0);
        if (data) {
          const convertedInstructors = data.map(convertToInstructorInSliderDto);
          setAvailableInstructors(convertedInstructors);
        } else {
          const staticData = await getInstructors();
          if (staticData) {
            const filteredInstructors = staticData.filter(instructor => 
              instructorIds.includes(instructor.id)
            );
            setAvailableInstructors(filteredInstructors);
          }
        }
      }
    };

    loadInstructors();
  }, [isOpen, instrumentId, instructorIds]);

  const handleInstructorClick = async (instructor: InstructorInSliderDto) => {
    setSelectedInstructor(instructor);
    
    const mockCourses: CourseDto[] = [
      {
        id: 1,
        title: `${instrumentName} Fundamentals`,
        description: `Learn the basics of ${instrumentName} playing`,
        focus: "Beginner Techniques",
        price: 100,
        new_price: 90,
        capacity: 5,
        level: "Beginner",
        instrument_name: instrumentName,
        class_time: "Mon & Wed 18:00-19:00",
        is_trend: true
      },
      {
        id: 2,
        title: `Advanced ${instrumentName} Mastery`,
        description: `Master advanced ${instrumentName} techniques`,
        focus: "Advanced Skills",
        price: 150,
        new_price: 135,
        capacity: 3,
        level: "Advanced",
        instrument_name: instrumentName,
        class_time: "Tue & Thu 19:00-20:00",
        is_trend: false
      }
    ];
    
    setInstructorCourses(mockCourses);
  };

  const handleClose = () => {
    setSelectedInstructor(null);
    setAvailableInstructors([]);
    onOpenChange(false);
  };

  const handleInstructorModalClose = () => {
    setSelectedInstructor(null);
    setInstructorCourses([]);
  };

  if (loading) {
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg h-[80vh] flex flex-col p-0 mx-4">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="font-headline text-2xl text-primary text-center">
              Instructors for {instrumentName}
            </DialogTitle>
          </DialogHeader>
          <div className="flex justify-center items-center h-40">
            <div className="text-lg">Loading instructors...</div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  if (error) {
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg h-[80vh] flex flex-col p-0 mx-4">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="font-headline text-2xl text-primary text-center">
              Instructors for {instrumentName}
            </DialogTitle>
          </DialogHeader>
          <div className="flex justify-center items-center h-40">
            <div className="text-lg text-red-500">Error: {error}</div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <>
      <Dialog open={isOpen && !selectedInstructor} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg h-[80vh] flex flex-col p-0 mx-4">
          <DialogHeader className="p-6 pb-4">
            <DialogTitle className="font-headline text-2xl text-primary text-center">
              Instructors for {instrumentName}
            </DialogTitle>
            <DialogDescription className="text-center">
              Select an instructor to see their available courses
            </DialogDescription>
          </DialogHeader>
          
          <ScrollArea className="flex-grow px-6 pb-6">
            <div className="space-y-4">
              {availableInstructors.length > 0 ? (
                availableInstructors.map((instructor) => (
                  <Card 
                    key={instructor.id} 
                    className="flex items-center p-4 gap-4 hover:bg-muted/50 transition-all duration-200 cursor-pointer border-2 hover:border-primary/20 shadow-sm hover:shadow-md"
                    onClick={() => handleInstructorClick(instructor)}
                  >
                    <div className="relative h-20 w-20 flex-shrink-0">
                      {instructor.image_url ? (
                        <Image
                          src={instructor.image_url}
                          alt={instructor.teacher_name}
                          fill
                          className="rounded-full object-cover"
                          sizes="80px"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-muted flex items-center justify-center">
                          <User className="h-8 w-8 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    
                    <CardContent className="p-0 flex-1 min-w-0">
                      <h3 className="font-bold text-lg text-primary truncate">
                        {instructor.teacher_name}
                      </h3>
                      <p className="text-sm text-accent font-semibold truncate">
                        {instructor.instrumentsText}
                      </p>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                        {instructor.description}
                      </p>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No instructors available for {instrumentName}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Please check back later
                  </p>
                </div>
              )}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
      
      {selectedInstructor && (
        <InstructorCoursesModal
          isOpen={!!selectedInstructor}
          onOpenChange={(isOpen) => !isOpen && handleInstructorModalClose()}
          instructor={selectedInstructor}
          courses={instructorCourses}
        />
      )}
    </>
  );
}