export interface CourseDto {
  id: number;
  title: string;
  description: string;
  focus: string;
  price: number;
  new_price: number;
  capacity: number;
  level: string;
  instrument_name: string;
  class_time: string;
  is_trend: boolean;
}

export interface InstructorDto {
  id: number;
  teacher_name: string;
  description: string;
  image_url: string;
}

export interface CourseForInstructorsDto {
  instructor: InstructorDto;
  courses: CourseDto[];
}

export interface UserCourseDto {
  title: string;
  instrument_name: string;
  instructor_name: string;
  class_time: string;
  settlement: boolean;
}

export interface UserFinishedDto {
  title: string;
  instrument_name: string;
  instructor_name: string;
}