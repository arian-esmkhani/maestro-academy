package Harmonia.dto;

import java.math.BigDecimal;

public record ProductsDto(
        long id,
        String name, //instruments_name or book_name
        String data, //instrument_mark or instruments_name
        String dataTow, //instrument_country or author_name
        String description,
        String image_url,
        BigDecimal price,
        BigDecimal new_price
) {
}
