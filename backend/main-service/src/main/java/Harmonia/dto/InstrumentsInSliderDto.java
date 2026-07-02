package Harmonia.dto;

import java.io.Serializable;
import java.math.BigDecimal;

public record InstrumentsInSliderDto(
        String instruments_name,
        String instrument_mark,
        String description,
        String instrument_country,
        String image_url,
        BigDecimal price,
        BigDecimal new_price
) implements Serializable {
}
