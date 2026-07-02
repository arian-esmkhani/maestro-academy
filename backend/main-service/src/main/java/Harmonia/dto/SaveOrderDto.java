package Harmonia.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.io.Serializable;

public record SaveOrderDto(
        long id,
        @NotBlank
        @NotNull
        String product_name,
        @NotBlank
        @NotNull
        String product_type,
        @NotBlank
        @NotNull
        String description,
        boolean settlement,
        @Max(value = 10, message = "Maximum per order is 10")
        Integer amount
) implements Serializable {
}