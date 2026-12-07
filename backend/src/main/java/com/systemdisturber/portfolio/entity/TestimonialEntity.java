package com.systemdisturber.portfolio.entity;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "testimonials")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class TestimonialEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String name;

    @Column(nullable = false, length = 1000)
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 16)
    private TestimonialStatus status = TestimonialStatus.PENDING;

    @Column(name = "submitted_at", nullable = false, insertable = false, updatable = false)
    private Instant submittedAt;

    private TestimonialEntity(String name, String message) {
        this.name = name;
        this.message = message;
    }

    public static TestimonialEntity pending(String name, String message) {
        return new TestimonialEntity(name.trim(), message.trim());
    }

    public boolean approve() {
        if (status != TestimonialStatus.PENDING) {
            return false;
        }
        status = TestimonialStatus.APPROVED;
        return true;
    }
}
