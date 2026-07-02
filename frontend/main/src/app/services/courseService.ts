import { ApiResponse } from "../types/api";
import { CourseForInstructorsDto, InstructorDto, UserCourseDto, UserFinishedDto } from "../types/course";

export const courseService = {
  async getInstructorCourses(id: number, page: number) {
    const response = await fetch(`/api/course/forInstructors/${id}/${page}`);
    if (!response.ok) throw new Error('Failed to fetch courses');
    return response.json() as Promise<ApiResponse<CourseForInstructorsDto[]>>;
  },

  async getInstructorsForInstrument(instrumentId: number, page: number) {
    const response = await fetch(`/api/course/instructors/${instrumentId}/${page}`);
    if (!response.ok) throw new Error('Failed to fetch instructors');
    return response.json() as Promise<ApiResponse<InstructorDto[]>>;
  },

  async saveCourseForUser(courseId: number) {
    const response = await fetch(`/api/course/save/${courseId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });
    if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
      throw new Error('UNAUTHORIZED');
    }
    if (!response.ok) throw new Error('Failed to save course');
    return response.json() as Promise<ApiResponse<void>>;
  },

  async getUserCourses(page: number) {
    const response = await fetch(`/api/course/user_course/${page}`, {
      credentials: 'include',
    });
    if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
      throw new Error('UNAUTHORIZED');
    }    
    if (!response.ok) throw new Error('Failed to fetch user courses');
    return response.json() as Promise<ApiResponse<UserCourseDto[]>>;
  },

  async getUserFinishedCourses(page: number) {
    const response = await fetch(`/api/course/user_course/finished/${page}`, {
      credentials: 'include',
    });
    if (response.status === 401 || (response.redirected && response.url.includes('http://localhost:3000/login'))) {
      throw new Error('UNAUTHORIZED');
    }    
    if (!response.ok) throw new Error('Failed to fetch finished courses');
    return response.json() as Promise<ApiResponse<UserFinishedDto[]>>;
  },
};