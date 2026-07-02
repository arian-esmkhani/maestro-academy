package admin.Dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;

public record SaveInstrumentShopDto(
        @NotBlank(message = "Instruments name cant be blank")
        @NotNull(message = "Instruments name cant be null")
        String instruments_name,
        @NotBlank(message = "Instrument mark cant be blank")
        @NotNull(message = "Instrument mark be null")
        String instrument_mark,
        @NotBlank(message = "Description cant be blank")
        String description,
        @NotBlank(message = "Instrument country cant be blank")
        @NotNull(message = "Instrument country cant be null")
        String instrument_country,
        String image_url,
        long amount,
        BigDecimal price,
        boolean show_in_slider
) {
}
