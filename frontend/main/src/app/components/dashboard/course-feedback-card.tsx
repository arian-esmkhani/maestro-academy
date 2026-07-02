'use client';

import { useState } from 'react';
import type { UserCourseDto } from '@/app/types/course';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { FeedbackModal } from '@/app/components/modals/feedback-modal';
import { Clock, Edit, User, Music, CreditCard, BadgeCheck, Trash2 } from 'lucide-react';
import { Badge } from '../ui/badge';

interface CourseFeedbackCardProps {
  course: UserCourseDto;
  onRemove: (courseTitle: string) => void;
}

export function CourseFeedbackCard({ course, onRemove }: CourseFeedbackCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePayment = () => {
    alert(`Redirecting to payment for ${course.title}...`);
  };

  return (
    <>
      <Card className="overflow-hidden">
        <div className="flex flex-col">
          <div className="flex-1 flex flex-col">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="font-headline text-lg text-primary">{course.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{course.instructor_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Music className="h-4 w-4" />
                  <span>{course.instrument_name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{course.class_time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={course.settlement ? "secondary" : "destructive"} className="text-xs">
                    {course.settlement ? 'Paid' : 'Unpaid'}
                  </Badge>
                </div>
              </div>
            </CardContent>
            <CardFooter className="p-4 bg-muted/30 flex flex-wrap justify-between items-center gap-2">
              {course.settlement ? (
                <>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-700 dark:text-green-300">
                    <BadgeCheck className="mr-1 h-3 w-3" />
                    Active
                  </Badge>
                  <Button variant="outline" size="sm" onClick={() => setIsModalOpen(true)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Leave Feedback
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={handlePayment} size="sm" className="flex-1 sm:flex-initial">
                    <CreditCard className="mr-2 h-4 w-4" />
                    Complete Payment
                  </Button>
                  <Button variant="outline" size="icon" onClick={() => onRemove(course.title)}>
                    <Trash2 className="h-4 w-4" />
                    <span className="sr-only">Remove course</span>
                  </Button>
                </>
              )}
            </CardFooter>
          </div>
        </div>
      </Card>
      
      <FeedbackModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        courseTitle={course.title}
      />
    </>
  );
}
