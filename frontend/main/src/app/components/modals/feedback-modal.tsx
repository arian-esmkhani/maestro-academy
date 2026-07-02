'use client';
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Textarea } from '@/app/components/ui/textarea';
import { Label } from '@/app/components/ui/label';
import { useToast } from '@/app/hooks/use-toast';
import { CheckCircle, Send } from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  courseTitle: string;
}

export function FeedbackModal({ isOpen, onOpenChange, courseTitle }: FeedbackModalProps) {
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Feedback submitted for', courseTitle, ':', feedback);
      setIsSubmitting(false);
      onOpenChange(false);
      setFeedback('');
      toast({
        title: "Feedback Submitted!",
        description: `Thank you for your feedback on ${courseTitle}.`,
        action: <CheckCircle className="text-green-500" />,
      });
    }, 1000);
  };

  const handleClose = () => {
    onOpenChange(false);
    setFeedback('');
  };

  const isSubmitDisabled = isSubmitting || feedback.length < 10;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle className="text-lg font-headline">Leave Feedback</DialogTitle>
            <DialogDescription>
              Share your thoughts on: <span className="font-semibold text-foreground">{courseTitle}</span>
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="feedback">Your Feedback</Label>
              <Textarea
                id="feedback"
                placeholder="Tell us what you liked, what could be improved, and any other thoughts..."
                rows={5}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                required
                minLength={10}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground">
                Minimum 10 characters required ({feedback.length}/10)
              </p>
            </div>
          </div>
          
          <DialogFooter className="gap-2">
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitDisabled}
              className="min-w-20"
            >
              {isSubmitting ? (
                'Submitting...'
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Submit
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}