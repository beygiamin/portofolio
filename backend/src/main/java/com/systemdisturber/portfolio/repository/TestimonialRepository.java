package com.systemdisturber.portfolio.repository;

import java.util.List;

import com.systemdisturber.portfolio.entity.TestimonialEntity;
import com.systemdisturber.portfolio.entity.TestimonialStatus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TestimonialRepository extends JpaRepository<TestimonialEntity, Long> {

    List<TestimonialEntity> findByStatusOrderBySubmittedAtDescIdDesc(TestimonialStatus status);

    List<TestimonialEntity> findByStatusOrderBySubmittedAtAscIdAsc(TestimonialStatus status);
}
