package com.systemdisturber.portfolio.repository;

import com.systemdisturber.portfolio.entity.PageViewEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PageViewRepository extends JpaRepository<PageViewEntity, String> {
}
