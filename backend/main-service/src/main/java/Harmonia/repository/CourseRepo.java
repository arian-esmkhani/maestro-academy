package Harmonia.repository;

import Harmonia.dto.CourseForInstructorsDto;
import Harmonia.dto.InstructorDto;
import Harmonia.dto.UserCourseDto;
import Harmonia.dto.UserFinishedDto;

import java.math.BigDecimal;
import java.util.List;

public interface CourseRepo {
    //When an instructor clicked, their courses are displayed.
    List<CourseForInstructorsDto> findAllCourseForInstructorsById(long id, BigDecimal numerator, BigDecimal denominator, Integer first, Integer max);
    //Finding instructor who teach an instrument then user can see instructor courses
    List<InstructorDto> findAllInstructorForInstrument(int instrument_id, int first, int max);
    //Find all user's courses
    List<UserCourseDto> findAllCourse(long userId, int first, int max);
    List<UserFinishedDto> findAllFinishedCourse(long userId, int first, int max);
}