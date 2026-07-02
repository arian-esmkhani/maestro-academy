package admin.controller;

import admin.Dto.ApiResponse;
import admin.Dto.SaveInstructorDto;
import admin.service.InstructorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/instructor")
@RequiredArgsConstructor
public class InstructorController {

    private final InstructorService instructorService;

    @PostMapping("/instrument/save")
    public ResponseEntity<ApiResponse<Void>> addInstrument(@RequestParam String name) {
        try {
            instructorService.addInstrument(name);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument added successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error adding instrument: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/instrument/delete/{instrumentId}")
    public ResponseEntity<ApiResponse<Void>> deleteInstrument(@PathVariable Long instrumentId) {
        try {
            instructorService.deleteInstrument(instrumentId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument deleted successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error deleting instrument: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/instrument/return/{instrumentId}")
    public ResponseEntity<ApiResponse<Void>> returnInstrument(@PathVariable Long instrumentId) {
        try {
            instructorService.returnInstrument(instrumentId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instrument restored successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error restoring instrument: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/save")
    public ResponseEntity<ApiResponse<Void>> addInstructor(@RequestBody @Valid SaveInstructorDto saveInstructorDto) {
        try {
            instructorService.addInstructor(saveInstructorDto);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instructor added successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error adding instructor: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/delete/{instructorId}")
    public ResponseEntity<ApiResponse<Void>> deleteInstructor(@PathVariable Long instructorId) {
        try {
            instructorService.deleteInstructor(instructorId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instructor deleted successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error deleting instructor: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PostMapping("/return/{instructorId}")
    public ResponseEntity<ApiResponse<Void>> returnInstructor(@PathVariable Long instructorId) {
        try {
            instructorService.returnInstructor(instructorId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instructor restored successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error restoring instructor: " + e.getMessage(),
                            null
                    ));
        }
    }

    @PutMapping("/update/{instructorId}")
    public ResponseEntity<ApiResponse<Void>> updateInstructor(
            @RequestBody @Valid SaveInstructorDto saveInstructorDto,
            @PathVariable Long instructorId) {
        try {
            instructorService.updateInstructor(saveInstructorDto, instructorId);
            return ResponseEntity.ok(
                    new ApiResponse<>(
                            true,
                            "Instructor updated successfully",
                            null
                    )
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ApiResponse<>(
                            false,
                            "Error updating instructor: " + e.getMessage(),
                            null
                    ));
        }
    }
}
