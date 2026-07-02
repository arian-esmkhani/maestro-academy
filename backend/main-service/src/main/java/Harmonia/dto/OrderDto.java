package Harmonia.dto;

import java.io.Serializable;

public record OrderDto(
        long id,
        String product_name,
        String description,
        int amount,
        boolean settlement,
        String message
) implements Serializable {
}