package Harmonia.dto;

import java.io.Serializable;

public record UserFinishedDto(
        String title,
        String instrument_name,
        String instructor_name
) implements Serializable {
}