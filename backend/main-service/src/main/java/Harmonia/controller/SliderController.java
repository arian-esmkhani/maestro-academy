package Harmonia.controller;

import Harmonia.dto.*;
import Harmonia.service.SliderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/slider")
@RequiredArgsConstructor
public class SliderController {

    private final SliderService sliderService;

    @GetMapping("/Books")
    public ResponseEntity<ApiResponse<List<BooksInSliderDto>>> findAllBookForSlider() {

        try {
            List<BooksInSliderDto> books = sliderService.findAllBookForSlider();
             if (books.isEmpty()) {
                 return ResponseEntity.ok(
                         new ApiResponse<>(
                                 false,
                                 "No book found for the BooksSlider",
                                 null
                         ));
             }

             return ResponseEntity.ok(
                     new ApiResponse<>(
                             true,
                             "Data retrieved successfully",
                             books
                     )
             );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving books: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/instructor")
    public ResponseEntity<ApiResponse<List<InstructorInSliderDto>>> findAllInstructorForSlider() {

        try {
            List<InstructorInSliderDto> instructors = sliderService.findAllInstructorForSlider();
            if (instructors.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                false,
                                "No instructor found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            instructors
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            false,
                            "Error retrieving instructors: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/instruments")
    public ResponseEntity<ApiResponse<List<InstrumentsInSliderDto>>> findAllInstrumentsForSlider() {

        try {
            List<InstrumentsInSliderDto> instruments = sliderService.findAllInstrumentsForSlider();
            if (instruments.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
                                false,
                                "No instrument found",
                                null
                        ));
            }

            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Data retrieved successfully",
                            instruments
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error retrieving instruments: " + e.getMessage(),
                            null
                    ));
        }
    }

    @GetMapping("/trendCourses")
    public ResponseEntity<ApiResponse<List<CourseDto>>> findAllCourseForTrendSlider() {

        try {
            List<CourseDto> course = sliderService.findAllCourseForTrendSlider();
            if (course.isEmpty()) {
                return ResponseEntity.ok(
                        new ApiResponse<>(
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
}
