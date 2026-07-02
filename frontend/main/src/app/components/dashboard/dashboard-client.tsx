'use client';

import { useState, useEffect } from 'react';
import { useProfile } from '@/app/hooks/use-profile';
import { useCourses } from '@/app/hooks/use-courses';
import { useOrders } from '@/app/hooks/use-orders';
import { useToast } from '@/app/hooks/use-toast';
import { CompleteRegistrationModal } from '../modals/complete-registration-modal';
import { UserInfoCard } from './user-info-card';
import { ActiveCoursesList } from './active-courses-list';
import { CompletedCoursesModal } from '../modals/completed-courses-modal';
import { OrderHistoryModal } from '../modals/order-history-modal';
import { DashboardPagination } from './dashboard-pagination';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { Loader2, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProfileDto } from '@/app/types/profile';
import type { UserCourseDto } from '@/app/types/course';
import type { UserFinishedDto } from '@/app/types/course';
import type { OrderDto } from '@/app/types/order';

const COURSES_PER_PAGE = 3;
const ORDERS_PER_PAGE = 6;

export function DashboardClient() {
  const { toast } = useToast();
  const { existedProfile, findProfileById, loading: profileLoading } = useProfile();
  const { getUserCourses, getUserFinishedCourses, loading: coursesLoading } = useCourses();
  const { findAllOrders, loading: ordersLoading } = useOrders();

  const [profileExists, setProfileExists] = useState<boolean | null>(null);
  const [profile, setProfile] = useState<ProfileDto | null>(null);
  const [userCourses, setUserCourses] = useState<UserCourseDto[]>([]);
  const [finishedCourses, setFinishedCourses] = useState<UserFinishedDto[]>([]);
  const [orders, setOrders] = useState<OrderDto[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isCompleteRegistrationModalOpen, setCompleteRegistrationModalOpen] = useState(false);
  const [isCompletedCoursesModalOpen, setCompletedCoursesModalOpen] = useState(false);
  const [isOrderHistoryModalOpen, setOrderHistoryModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check if profile exists
  useEffect(() => {
    const checkProfile = async () => {
      try {
        const exists = await existedProfile();
        setProfileExists(exists);
        
        if (exists) {
          // Load profile data
          const profileData = await findProfileById();
          if (profileData) {
            setProfile(profileData);
          }
          
          // Load courses and orders
          await loadDashboardData();
        }
      } catch (error) {
        console.error('Error checking profile:', error);
        toast({
          title: 'Error',
          description: 'Failed to load profile information',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    checkProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadDashboardData = async () => {
    try {
      // Load user courses (page 1)
      const coursesData = await getUserCourses(1);
      if (coursesData) {
        setUserCourses(coursesData);
      }

      // Load finished courses (page 1)
      const finishedData = await getUserFinishedCourses(1);
      if (finishedData) {
        setFinishedCourses(finishedData);
      }

      // Load orders (page 1)
      const ordersData = await findAllOrders(1);
      if (ordersData) {
        setOrders(ordersData);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const handleProfileCreated = async () => {
    try {
      setIsLoading(true);
      const exists = await existedProfile();
      setProfileExists(exists);
      
      if (exists) {
        const profileData = await findProfileById();
        if (profileData) {
          setProfile(profileData);
        }
        await loadDashboardData();
      }
    } catch (error) {
      console.error('Error reloading profile:', error);
      toast({
        title: 'Error',
        description: 'Failed to reload profile information',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveCourse = (courseTitle: string) => {
    setUserCourses(prev => prev.filter(c => c.title !== courseTitle));
    toast({
      title: 'Course Removed',
      description: 'The course has been removed from your dashboard.',
    });
  };

  if (isLoading || profileLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Profile doesn't exist - show create profile button
  if (profileExists === false) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 max-w-md mx-auto text-center">
          <Card className="w-full">
            <CardContent className="pt-6 pb-6 px-6">
              <div className="flex flex-col items-center space-y-4">
                <div className="p-4 rounded-full bg-primary/10">
                  <UserPlus className="h-12 w-12 text-primary" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-headline font-bold text-primary">
                    Complete Your Profile
                  </h2>
                  <p className="text-muted-foreground">
                    Please complete your profile to access your dashboard and courses.
                  </p>
                </div>
                <motion.div
                  animate={{ scale: [1, 1.02, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Button 
                    onClick={() => setCompleteRegistrationModalOpen(true)} 
                    size="lg"
                    className="font-semibold"
                  >
                    <UserPlus className="mr-2 h-5 w-5" />
                    Create Profile
                  </Button>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </div>

        <CompleteRegistrationModal 
          isOpen={isCompleteRegistrationModalOpen}
          onClose={() => setCompleteRegistrationModalOpen(false)}
          onSuccess={handleProfileCreated}
        />
      </div>
    );
  }

  // Profile exists - show dashboard
  const totalPages = Math.ceil(userCourses.length / COURSES_PER_PAGE);
  const paginatedCourses = userCourses.slice(
    (currentPage - 1) * COURSES_PER_PAGE,
    currentPage * COURSES_PER_PAGE
  );

  return (
    <>
      <div className="container mx-auto px-4 py-8 sm:py-12 space-y-12">
        <div className="text-center space-y-6">
          <h1 className="text-3xl sm:text-4xl font-headline font-bold text-primary">
            Welcome{profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}!
          </h1>
          <UserInfoCard 
            profile={profile}
            userCourses={userCourses}
            onShowCompletedCourses={() => setCompletedCoursesModalOpen(true)}
            onShowOrderHistory={() => setOrderHistoryModalOpen(true)}
          />
        </div>

        <div className="space-y-6">
          <ActiveCoursesList 
            courses={paginatedCourses} 
            onRemoveCourse={handleRemoveCourse} 
          />
          {totalPages > 1 && (
            <DashboardPagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </div>
      </div>

      <CompletedCoursesModal 
        isOpen={isCompletedCoursesModalOpen}
        onOpenChange={setCompletedCoursesModalOpen}
        completedCourses={finishedCourses}
      />
      <OrderHistoryModal
        isOpen={isOrderHistoryModalOpen}
        onOpenChange={setOrderHistoryModalOpen}
        orders={orders}
      />
      <CompleteRegistrationModal 
        isOpen={isCompleteRegistrationModalOpen}
        onClose={() => setCompleteRegistrationModalOpen(false)}
        onSuccess={handleProfileCreated}
      />
    </>
  );
}
