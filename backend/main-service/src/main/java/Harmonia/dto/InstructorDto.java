package Harmonia.dto;

import java.io.Serializable;

public record InstructorDto(
        long id,
        String teacher_name,
        String description,
        String image_url
) implements Serializable {
}
