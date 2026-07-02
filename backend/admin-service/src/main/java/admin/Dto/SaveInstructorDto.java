package admin.Dto;

import admin.model.Instrument;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record SaveInstructorDto(
        @NotBlank
        @NotNull(message = "Teacher name cant be null")
        String teacher_name,
        @NotBlank(message = "Description cant be blank")
        String description,
        String image_url,
        @NotNull(message = "Instrument cant be null")
        List<Instrument> instruments,
        boolean show_in_slider
) {
}
