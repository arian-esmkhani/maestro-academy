package Harmonia.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.io.Serializable;

public record SaveProfileDto(
        @NotBlank
        @NotNull
        String fool_name,
        String gender,
        @NotBlank
        @NotNull
        String phone_number,
        String instruments
) implements Serializable {
}