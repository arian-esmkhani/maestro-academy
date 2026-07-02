import { ApiResponse } from "../types/api";
import { CourseDto } from "../types/course";
import { BooksInSliderDto, InstructorInSliderDto, InstrumentsInSliderDto } from "../types/slider";

export const sliderService = {
  async getBooksForSlider() {
    const response = await fetch(`/api/slider/Books`);
    if (!response.ok) throw new Error('Failed to fetch books');
    return response.json() as Promise<ApiResponse<BooksInSliderDto[]>>;
  },

  async getInstructorsForSlider() {
    const response = await fetch(`/api/slider/instructor`);
    if (!response.ok) throw new Error('Failed to fetch instructors');
    return response.json() as Promise<ApiResponse<InstructorInSliderDto[]>>;
  },

  async getInstrumentsForSlider() {
    const response = await fetch(`/api/slider/instruments`);
    if (!response.ok) throw new Error('Failed to fetch instruments');
    return response.json() as Promise<ApiResponse<InstrumentsInSliderDto[]>>;
  },

  async getTrendCoursesForSlider() {
    const response = await fetch(`/api/slider/trendCourses`);
    if (!response.ok) throw new Error('Failed to fetch trend courses');
    return response.json() as Promise<ApiResponse<CourseDto[]>>;
  },
};