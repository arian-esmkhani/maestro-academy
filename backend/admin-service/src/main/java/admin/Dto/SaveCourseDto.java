package admin.Dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record SaveCourseDto(
        @NotNull
        @NotBlank
        String title,
        @NotNull
        @NotBlank
        String description,
        @NotNull
        @NotBlank
        String focus,
        @NotNull
        BigDecimal price,
        int capacity,
        boolean is_trend,
        String level,
        long instructor_id,
        @NotNull
        @NotBlank
        String instrument_name,
        @NotNull
        @NotBlank
        String class_time
) {
}
