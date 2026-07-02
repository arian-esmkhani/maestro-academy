import { useState } from 'react';
import { courseService } from '../services/courseService';
import { useRouter } from 'next/navigation';


export const useCourses = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const handleAuthError = () => {
    router.push('http://localhost:3000/login');
    return false;
  };

  const getInstructorCourses = async (instructorId: number, page: number = 0) => {
    setLoading(true);
    setError(null);
    try {
      const result = await courseService.getInstructorCourses(instructorId, page);
      if (!result.success) throw new Error(result.message);
      return result.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getInstructorsForInstrument = async (instrumentId: number, page: number = 0) => {
    setLoading(true);
    setError(null);
        try {
      const result = await courseService.getInstructorsForInstrument(instrumentId, page);
      if (!result.success) throw new Error(result.message);
      return result.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  }

  const saveCourseForUser = async (courseId: number) => {
    setLoading(true);
    setError(null);
    try {
      const result = await courseService.saveCourseForUser(courseId);
      if (!result.success) throw new Error(result.message);
      return result;
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getUserCourses = async (page: number = 1) => {
    setLoading(true);
    setError(null);
    try {
      const result = await courseService.getUserCourses(page);
      if (!result.success) throw new Error(result.message);
      return result.data || [];
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getUserFinishedCourses = async (page: number = 1) => {
    setLoading(true);
    setError(null);
    try {
      const result = await courseService.getUserFinishedCourses(page);
      if (!result.success) throw new Error(result.message);
      return result.data || [];
    } catch (err) {
      if (err instanceof Error && err.message === 'UNAUTHORIZED') {
        return handleAuthError();
      }
      setError(err instanceof Error ? err.message : 'An error occurred');
      return [];
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    getInstructorCourses,
    getInstructorsForInstrument,
    saveCourseForUser,
    getUserCourses,
    getUserFinishedCourses
  };
};