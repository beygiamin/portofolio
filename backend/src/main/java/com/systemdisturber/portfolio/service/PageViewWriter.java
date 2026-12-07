package com.systemdisturber.portfolio.service;

import com.systemdisturber.portfolio.entity.PageViewEntity;
import com.systemdisturber.portfolio.repository.PageViewRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class PageViewWriter {

    private final PageViewRepository pageViewRepository;

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void record(String visitorId) {
        pageViewRepository.saveAndFlush(PageViewEntity.forVisitor(visitorId));
    }
}
