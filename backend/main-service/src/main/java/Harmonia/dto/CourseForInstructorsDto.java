package Harmonia.dto;

import java.io.Serializable;
import java.util.List;

public record CourseForInstructorsDto(
        InstructorDto instructor,
        List<CourseDto> courses
) implements Serializable {
}