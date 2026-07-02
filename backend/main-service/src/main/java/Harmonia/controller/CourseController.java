package Harmonia.controller;

import Harmonia.dto.*;
import Harmonia.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/course")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @GetMapping("/forInstructors/{id}/{page}")
    public ResponseEntity<ApiResponse<List<CourseForInstructorsDto>>> findAllCourseForInstructorsById(
            @PathVariable Long id, @PathVariable Integer page

    ) {
        try {
            List<CourseForInstructorsDto> course = courseService.findAllCourseForInstructorsById(id, page);
            if (course.isEmpty()) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(new ApiResponse<>(
                                false,
                                "No course found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            course
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving course: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/instructors/{id}/{page}")
    public ResponseEntity<ApiResponse<List<InstructorDto>>> findAllInstructorForInstrument(
            @PathVariable Integer id, @PathVariable Integer page

    ) {
        try {
            List<InstructorDto> instructor = courseService.findAllInstructorForInstrument(id, page);
            if (instructor.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                true,
                                "No instructor found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            instructor
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving instructor: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/save/{courseId}")
    public ResponseEntity<ApiResponse<Void>> saveCourseForUser(
            @RequestHeader("X-User-ID")  Long userId,
            @PathVariable Long courseId) {

        try {
            courseService.saveCourseForUser(userId, courseId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Course add successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error in adding course: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/user_course/{page}")
    public ResponseEntity<ApiResponse<List<UserCourseDto>>> findAllCourseForUser(
            @RequestHeader("X-User-ID")  Long userId, @PathVariable Integer page
    ) {
        try {
            List<UserCourseDto> course = courseService.findAllCourse(userId, page);
            if (course.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                true,
                                "No course found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            course
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving course: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/user_course/finished/{page}")
    public ResponseEntity<ApiResponse<List<UserFinishedDto>>> findAllFinishedCourse(
            @RequestHeader("X-User-ID")  Long userId, @PathVariable Integer page
    ) {
        try {
            List<UserFinishedDto
                    > course = courseService.findAllFinishedCourse(userId, page);
            if (course.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                true,
                                "No course found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            course
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving course: " + e.getMessage(),
                            null
                    ));
        }
    }
}
