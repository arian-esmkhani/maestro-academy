package Harmonia.dto;

import java.io.Serializable;
import java.math.BigDecimal;

public record BooksInSliderDto(
        String book_name,
        String instruments_name,
        String author_name,
        String description,
        String image_url,
        BigDecimal price,
        BigDecimal new_price
) implements Serializable {
}
