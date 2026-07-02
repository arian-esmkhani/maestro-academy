package Harmonia.dto;

import java.io.Serializable;

public record InstructorInSliderDto(
        long id,
        String teacher_name,
        String description,
        String instrumentsText,
        String image_url
) implements Serializable {
}
