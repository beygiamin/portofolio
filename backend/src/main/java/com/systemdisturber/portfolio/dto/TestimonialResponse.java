package com.systemdisturber.portfolio.dto;

import java.time.Instant;

public record TestimonialResponse(long id, String name, String message, Instant submittedAt) {
}
