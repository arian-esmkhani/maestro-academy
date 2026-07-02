import { useState, useEffect } from 'react';
import { sliderService } from '../services/sliderService';
import { ApiResponse } from '../types/api';

export const useSlider = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async <T,>(fetchFunction: () => Promise<ApiResponse<T>>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchFunction();
      if (!result.success) throw new Error(result.message);
      return result.data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getBooks = () => fetchData(sliderService.getBooksForSlider);
  const getInstructors = () => fetchData(sliderService.getInstructorsForSlider);
  const getInstruments = () => fetchData(sliderService.getInstrumentsForSlider);
  const getTrendCourses = () => fetchData(sliderService.getTrendCoursesForSlider);

  return {
    loading,
    error,
    getBooks,
    getInstructors,
    getInstruments,
    getTrendCourses,
  };
};