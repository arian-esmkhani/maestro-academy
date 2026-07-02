package Harmonia.dto;

import java.io.Serializable;

public record UserCourseDto(
        String title,
        String instrument_name,
        String instructor_name,
        String class_time,
        boolean settlement
) implements Serializable {
}
