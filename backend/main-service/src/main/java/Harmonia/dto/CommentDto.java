package Harmonia.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.io.Serializable;

public record CommentDto(
        @NotNull
        String username,
        @NotNull
        String courseTitle,
        @NotNull
        @NotBlank
        String commentText
) implements Serializable {}