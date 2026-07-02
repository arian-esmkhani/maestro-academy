package Harmonia.service;

import Harmonia.dto.CourseForInstructorsDto;
import Harmonia.dto.InstructorDto;
import Harmonia.dto.UserCourseDto;
import Harmonia.dto.UserFinishedDto;

import java.util.List;

public interface CourseService {
    //When an instructor clicked, their courses are displayed.
    List<CourseForInstructorsDto> findAllCourseForInstructorsById(long id, int page);
    //Finding instructor who teach an instrument then user can see instructor courses
    List<InstructorDto> findAllInstructorForInstrument(int instrument_id, int page);
    void saveCourseForUser(long userId, long courseId);
    //Find all user's courses
    List<UserCourseDto> findAllCourse(long userId, int page);
    List<UserFinishedDto> findAllFinishedCourse(long userId, int page);
}
