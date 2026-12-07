package com.systemdisturber.portfolio.controller;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import lombok.RequiredArgsConstructor;
import com.systemdisturber.portfolio.dto.TestimonialResponse;
import com.systemdisturber.portfolio.dto.TestimonialSubmission;
import com.systemdisturber.portfolio.service.PortfolioService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class PortfolioController {

    private final PortfolioService portfolioService;

    @GetMapping("/views")
    public Map<String, Long> viewCount() {
        return Map.of("count", portfolioService.countVisits());
    }

    @PostMapping("/views")
    public Map<String, Long> recordVisit(@Valid @RequestBody VisitRequest request) {
        return Map.of("count", portfolioService.recordVisit(request.visitorId()));
    }

    @GetMapping("/testimonials")
    public List<TestimonialResponse> testimonials() {
        return portfolioService.approvedTestimonials();
    }

    @PostMapping("/testimonials")
    @ResponseStatus(HttpStatus.ACCEPTED)
    public void submitTestimonial(@Valid @RequestBody TestimonialSubmission submission) {
        portfolioService.submitTestimonial(submission);
    }

    public record VisitRequest(@NotNull UUID visitorId) {
    }
}
