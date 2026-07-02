package admin.service;

import admin.Dto.SaveCourseDto;

public interface CourseService {
    void saveCourse(SaveCourseDto saveCourseDto);
    void updateCourse(SaveCourseDto saveCourseDto, long courseId);
    void deleteCourse(long courseId);
    void returnCourse(long courseId);
}
