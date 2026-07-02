'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Button } from '@/app/components/ui/button';
import { ChevronLeft, ChevronRight, BookCheck, Music, User } from 'lucide-react';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import type { UserFinishedDto } from '@/app/types/course';

interface CompletedCoursesModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  completedCourses: UserFinishedDto[];
}

const ITEMS_PER_PAGE = 4;

export function CompletedCoursesModal({ isOpen, onOpenChange, completedCourses }: CompletedCoursesModalProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(completedCourses.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentCourses = completedCourses.slice(startIndex, endIndex);

  const goToNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  const goToPreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-lg md:h-[600px] flex flex-col p-0">
        <DialogHeader className="p-6 pb-4 border-b">
          <DialogTitle className="text-xl font-headline text-center">Completed Courses</DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 min-h-0">
          <ScrollArea className="h-full px-6">
            <div className="space-y-4 py-4">
              {currentCourses.length > 0 ? (
                currentCourses.map((course, index) => (
                  <div key={`${course.title}-${index}`} className="bg-muted/50 p-4 rounded-lg border flex items-start gap-4">
                    <div className="bg-primary/10 p-2 rounded-full">
                      <BookCheck className="w-5 h-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{course.title}</p>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>{course.instructor_name}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <Music className="w-4 h-4 mr-1" />
                        <span>{course.instrument_name}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No completed courses yet.</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-center p-4 border-t">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={goToPreviousPage} 
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="mx-4 text-sm font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={goToNextPage} 
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
