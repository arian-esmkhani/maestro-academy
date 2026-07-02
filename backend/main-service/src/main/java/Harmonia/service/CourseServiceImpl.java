package Harmonia.service;

import Harmonia.dto.CourseForInstructorsDto;
import Harmonia.dto.InstructorDto;
import Harmonia.dto.UserCourseDto;
import Harmonia.dto.UserFinishedDto;
import Harmonia.model.Course;
import Harmonia.model.UserCourse;
import Harmonia.repository.CourseRepo;
import Harmonia.repository.CourseFindRepo;
import Harmonia.repository.UserCourseRepo;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CourseServiceImpl implements CourseService {
    private final CourseRepo courseRepo;
    private final CourseFindRepo courseFindRepo;
    private final UserCourseRepo userCourseRepo;

    @Transactional(readOnly = true)
    @Override
    public List<CourseForInstructorsDto> findAllCourseForInstructorsById(long id, int page) {
        int first = (page - 1) * 7;
        int max = page * 7;
        return courseRepo.findAllCourseForInstructorsById(id, new BigDecimal("1"), new BigDecimal("10"), first, max);
    }

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "forInstrument", key = "'forInstrument_' + #instrument_id + '_' +  #page")
    public List<InstructorDto> findAllInstructorForInstrument(int instrument_id, int page) {
        int first = (page - 1) * 8;
        int max = page * 8;
        return courseRepo.findAllInstructorForInstrument(instrument_id, first, max);
    }

    @Transactional
    @Override
    @CacheEvict(value = "user", allEntries = true)
    public void saveCourseForUser(long userId, long courseId) {
        Optional<Course> optionalCourse = courseFindRepo.findById(courseId);
        if (optionalCourse.isEmpty()) {
            throw new EntityNotFoundException("Course not found for ID: " + courseId);
        }

        Course course = optionalCourse.get();
        UserCourse userCourse = new UserCourse();
        userCourse.setUser_id(userId);
        userCourse.setCourse(course);
        userCourseRepo.save(userCourse);
    }

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "user", key = "'course_' + #userId + '_' + #page")
    public List<UserCourseDto> findAllCourse(long userId, int page) {
        int first = (page - 1) * 5;
        int max = page * 5;
        return courseRepo.findAllCourse(userId, first, max);
    }

    @Transactional(readOnly = true)
    @Override
    @Cacheable(value = "user", key = "'finished_' + #userId + '_' + #page")
    public List<UserFinishedDto> findAllFinishedCourse(long userId, int page) {
        int first = (page - 1) * 5;
        int max = page * 5;
        return courseRepo.findAllFinishedCourse(userId, first, max);
    }
}
