package admin.service;

import admin.Dto.SaveCourseDto;
import admin.model.Course;
import admin.repository.CourseRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CourseServiceImpl implements CourseService{
    private final CourseRepository courseRepository;

    @Transactional
    @Override
    public void saveCourse(SaveCourseDto saveCourseDto) {
        Course course = new Course();
        course.setTitle(saveCourseDto.title());
        course.setDescription(saveCourseDto.description());
        course.setFocus(saveCourseDto.focus());
        course.setClass_time(saveCourseDto.class_time());
        course.setInstrument_name(saveCourseDto.instrument_name());
        course.setPrice(saveCourseDto.price());

        courseRepository.save(course);
    }

    @Transactional
    @Override
    public void updateCourse(SaveCourseDto saveCourseDto, long courseId) {
        Optional<Course> optionalCourse = courseRepository.findById(courseId);
        if (optionalCourse.isEmpty()) {
            throw new EntityNotFoundException("Course not found for ID: " + courseId);
        }
        Course course = optionalCourse.get();
        course.setTitle(saveCourseDto.title());
        course.setDescription(saveCourseDto.description());
        course.setFocus(saveCourseDto.focus());

        courseRepository.save(course);
    }

    @Transactional
    @Override
    public void deleteCourse(long courseId) {
        Optional<Course> optionalCourse = courseRepository.findById(courseId);
        if (optionalCourse.isEmpty()) {
            throw new EntityNotFoundException("Course not found for ID: " + courseId);
        }
        Course course = optionalCourse.get();
        course.setDeletedAt(LocalDateTime.now());

        courseRepository.save(course);
    }

    @Transactional
    @Override
    public void returnCourse(long courseId) {
        Optional<Course> optionalCourse = courseRepository.findById(courseId);
        if (optionalCourse.isEmpty()) {
            throw new EntityNotFoundException("Course not found for ID: " + courseId);
        }
        Course course = optionalCourse.get();
        course.setDeletedAt(null);

        courseRepository.save(course);
    }
}
