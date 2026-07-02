package Harmonia.dto;

import java.io.Serializable;
import java.math.BigDecimal;

public record CourseDto(
        long id,
        String title,
        String description,
        String focus,
        BigDecimal price,
        BigDecimal new_price,
        int capacity,
        String level,
        String instrument_name,
        String class_time,
        boolean is_trend
) implements Serializable {
}
