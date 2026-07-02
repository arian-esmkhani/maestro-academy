package admin.controller;

import admin.Dto.ApiResponse;
import admin.Dto.SaveCourseDto;
import admin.service.CourseService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/course")
@RequiredArgsConstructor
public class CourseController {

    private final CourseService courseService;

    @PostMapping("/save")
    public ResponseEntity<ApiResponse<Void>> saveCourse(@RequestBody @Valid SaveCourseDto saveCourseDto) {
        try {
            courseService.saveCourse(saveCourseDto);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Course saved successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error saving course: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PutMapping("/update/{courseId}")
    public ResponseEntity<ApiResponse<Void>> updateCourse(
            @RequestBody @Valid SaveCourseDto saveCourseDto,
            @PathVariable Long courseId) {
        try {
            courseService.updateCourse(saveCourseDto, courseId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Course updated successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error updating course: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/delete/{courseId}")
    public ResponseEntity<ApiResponse<Void>> deleteCourse(@PathVariable Long courseId) {
        try {
            courseService.deleteCourse(courseId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Course deleted successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error deleting course: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/return/{courseId}")
    public ResponseEntity<ApiResponse<Void>> returnCourse(@PathVariable Long courseId) {
        try {
            courseService.returnCourse(courseId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Course restored successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error restoring course: " + e.getMessage(),
                            null
                    ));
        }
    }
}