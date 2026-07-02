'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/app/components/ui/dialog';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Badge } from '@/app/components/ui/badge';
import { useProfile } from '@/app/hooks/use-profile';
import { useToast } from '@/app/hooks/use-toast';
import { Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Alert, AlertDescription } from '@/app/components/ui/alert';

interface CompleteRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

const instruments = [
  'Piano', 'Guitar', 'Violin', 'Cello', 'Flute', 'Trumpet', 
  'Drums', 'Saxophone', 'Vocals', 'Bass', 'Clarinet', 'Harp'
];

export function CompleteRegistrationModal({ isOpen, onClose, onSuccess }: CompleteRegistrationModalProps) {
  const { saveProfile, loading } = useProfile();
  const { toast } = useToast();
  const [fullName, setFullName] = useState('');
  const [gender, setGender] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedInstruments, setSelectedInstruments] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleInstrumentToggle = (instrument: string) => {
    setSelectedInstruments(prev =>
      prev.includes(instrument)
        ? prev.filter(i => i !== instrument)
        : [...prev, instrument]
    );
  };

  const handleSubmit = async () => {
    setError(null);
    
    if (!fullName.trim()) {
      setError('Full name is required');
      return;
    }
    
    if (!phoneNumber.trim()) {
      setError('Phone number is required');
      return;
    }

    try {
      await saveProfile({
        fool_name: fullName.trim(),
        gender: gender || undefined,
        phone_number: phoneNumber.trim(),
        instruments: selectedInstruments.length > 0 ? selectedInstruments.join(', ') : undefined,
      });

      // Reset form
      setFullName('');
      setGender('');
      setPhoneNumber('');
      setSelectedInstruments([]);
      setError(null);
      
      toast({
        title: 'Profile Created',
        description: 'Your profile has been created successfully.',
      });

      // Close modal
      onClose();
      
      // Notify parent that profile was created
      if (onSuccess) {
        setTimeout(() => {
          onSuccess();
        }, 300);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create profile';
      setError(errorMessage);
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive',
      });
    }
  };

  const isFormValid = fullName.trim() && phoneNumber.trim();

  const handleClose = () => {
    if (!loading) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open && !loading) {
        onClose();
      }
    }}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <DialogHeader className="space-y-2">
            <DialogTitle className="text-xl">Complete Your Registration</DialogTitle>
            <DialogDescription>
              Please fill in the details below to complete your profile.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="full-name">Full Name *</Label>
              <Input 
                id="full-name" 
                value={fullName} 
                onChange={e => setFullName(e.target.value)} 
                placeholder="e.g., John Doe"
                disabled={loading}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Gender</Label>
              <RadioGroup value={gender} onValueChange={setGender} className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id="male" disabled={loading} />
                  <Label htmlFor="male" className="cursor-pointer">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id="female" disabled={loading} />
                  <Label htmlFor="female" className="cursor-pointer">Female</Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone-number">Phone Number *</Label>
              <Input 
                id="phone-number" 
                value={phoneNumber} 
                onChange={e => setPhoneNumber(e.target.value)} 
                placeholder="e.g., 09123456789"
                disabled={loading}
              />
            </div>
            
            <div className="space-y-2">
              <Label>Instruments</Label>
              <p className="text-sm text-muted-foreground">
                Select the instruments you play or are interested in learning.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {instruments.map(instrument => (
                  <motion.div
                    key={instrument}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Badge
                      variant={selectedInstruments.includes(instrument) ? 'default' : 'outline'}
                      onClick={() => !loading && handleInstrumentToggle(instrument)}
                      className="cursor-pointer transition-colors"
                    >
                      {instrument}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
          
          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Cancel
            </Button>
            <Button 
              type="button" 
              onClick={handleSubmit}
              disabled={!isFormValid || loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                'Complete Registration'
              )}
            </Button>
          </DialogFooter>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
