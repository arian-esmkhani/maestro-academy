'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { CalendarDays, Music, History, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { motion } from 'framer-motion';
import type { ProfileDto } from '@/app/types/profile';
import type { UserCourseDto } from '@/app/types/course';
import { format } from 'date-fns';

interface UserInfoCardProps {
  profile: ProfileDto | null;
  userCourses: UserCourseDto[];
  onShowCompletedCourses: () => void;
  onShowOrderHistory: () => void;
}

export function UserInfoCard({ profile, userCourses, onShowCompletedCourses, onShowOrderHistory }: UserInfoCardProps) {
  const instruments = Array.from(new Set(userCourses.map(c => c.instrument_name)));
  const memberSince = profile?.createAt ? format(new Date(profile.createAt), 'MMMM yyyy') : 'Recently';
  const profileInstruments = profile?.instruments ? profile.instruments.split(',').map(i => i.trim()) : [];

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="p-6 flex-1">
          <CardHeader className="p-0 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <CardTitle className="font-headline text-3xl sm:text-4xl text-primary">
                {profile?.full_name || 'User'}
              </CardTitle>
            </motion.div>
            <p className="text-muted-foreground text-lg">Student at Harmonia Hub</p>
          </CardHeader>
          <CardContent className="p-0 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <Music className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-base">Learning</h4>
                <div className="flex flex-wrap gap-1 mt-2">
                  {profileInstruments.length > 0 ? (
                    profileInstruments.map(instrument => (
                      <Badge key={instrument} variant="secondary" className="text-xs">
                        {instrument}
                      </Badge>
                    ))
                  ) : instruments.length > 0 ? (
                    instruments.map(instrument => (
                      <Badge key={instrument} variant="secondary" className="text-xs">
                        {instrument}
                      </Badge>
                    ))
                  ) : (
                    <span className="text-sm text-muted-foreground">No instruments selected</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CalendarDays className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
              <div>
                <h4 className="font-semibold text-base">Member since</h4>
                <p className="text-muted-foreground">{memberSince}</p>
                {profile?.phone_number && (
                  <p className="text-sm text-muted-foreground/80 mt-1">
                    {profile.phone_number}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </div>
        <div className="bg-muted/30 p-4 sm:p-6 sm:border-l flex flex-col justify-center gap-3 sm:w-48">
          <Button variant="outline" className="justify-start" onClick={onShowCompletedCourses} size="sm">
            <History className="mr-2 h-4 w-4" />
            Course History
          </Button>
          <Button variant="outline" className="justify-start" onClick={onShowOrderHistory} size="sm">
            <Package className="mr-2 h-4 w-4" />
            Order History
          </Button>
        </div>
      </div>
    </Card>
  );
}
