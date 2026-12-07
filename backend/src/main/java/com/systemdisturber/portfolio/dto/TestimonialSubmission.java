package com.systemdisturber.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record TestimonialSubmission(
        @NotBlank @Size(max = 80) String name,
        @NotBlank @Size(max = 1000) String message) {
}
