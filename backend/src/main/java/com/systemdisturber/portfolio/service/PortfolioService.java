package com.systemdisturber.portfolio.service;

import java.sql.SQLException;
import java.util.List;
import java.util.UUID;

import com.systemdisturber.portfolio.dto.TestimonialResponse;
import com.systemdisturber.portfolio.dto.TestimonialSubmission;
import com.systemdisturber.portfolio.entity.PageViewEntity;
import com.systemdisturber.portfolio.entity.TestimonialEntity;
import com.systemdisturber.portfolio.entity.TestimonialStatus;
import com.systemdisturber.portfolio.repository.PageViewRepository;
import com.systemdisturber.portfolio.repository.TestimonialRepository;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PortfolioService {

    private final PageViewRepository pageViewRepository;
    private final PageViewWriter pageViewWriter;
    private final TestimonialRepository testimonialRepository;

    @Transactional(readOnly = true)
    public long countVisits() {
        return pageViewRepository.count();
    }

    public long recordVisit(UUID visitorId) {
        String visitorKey = visitorId.toString();
        if (!pageViewRepository.existsById(visitorKey)) {
            try {
                pageViewWriter.record(visitorKey);
            } catch (DataIntegrityViolationException exception) {
                if (!isUniqueConstraintViolation(exception)) {
                    throw exception;
                }
            }
        }
        return countVisits();
    }

    @Transactional(readOnly = true)
    public List<TestimonialResponse> approvedTestimonials() {
        return testimonialRepository
                .findByStatusOrderBySubmittedAtDescIdDesc(TestimonialStatus.APPROVED)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public void submitTestimonial(TestimonialSubmission submission) {
        testimonialRepository.save(TestimonialEntity.pending(submission.name(), submission.message()));
    }

    @Transactional(readOnly = true)
    public List<TestimonialResponse> pendingTestimonials() {
        return testimonialRepository
                .findByStatusOrderBySubmittedAtAscIdAsc(TestimonialStatus.PENDING)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public boolean approveTestimonial(long id) {
        return testimonialRepository.findById(id)
                .map(TestimonialEntity::approve)
                .orElse(false);
    }

    @Transactional
    public boolean deleteTestimonial(long id) {
        return testimonialRepository.findById(id)
                .map(testimonial -> {
                    testimonialRepository.delete(testimonial);
                    return true;
                })
                .orElse(false);
    }

    private TestimonialResponse toResponse(TestimonialEntity testimonial) {
        return new TestimonialResponse(
                testimonial.getId(),
                testimonial.getName(),
                testimonial.getMessage(),
                testimonial.getSubmittedAt());
    }

    private boolean isUniqueConstraintViolation(Throwable exception) {
        for (Throwable cause = exception; cause != null; cause = cause.getCause()) {
            if (cause instanceof SQLException sqlException
                    && "23505".equals(sqlException.getSQLState())) {
                return true;
            }
        }
        return false;
    }
}
