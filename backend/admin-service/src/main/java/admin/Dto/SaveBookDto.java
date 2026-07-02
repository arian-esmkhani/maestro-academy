package admin.Dto;

import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public record SaveBookDto(
        @NotBlank(message = "Book name cant be blank")
        @NotNull(message = "Book name cant be null")
        String book_name,
        @NotNull(message = "Instrument name cant be null")
        @NotBlank(message = "Instrument name cant be blank")
        String instruments_name,
        @NotBlank(message = "Author name cant be blank")
        String author_name,
        @NotBlank(message = "Description cant be blank")
        String description,
        String image_url,
        long amount,
        @Positive
        @Digits(integer = 11,fraction = 2)
        BigDecimal price,
        Boolean show_in_slider
) {
}
