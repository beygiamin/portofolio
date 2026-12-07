package com.systemdisturber.portfolio.entity;

import java.time.Instant;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.PostLoad;
import jakarta.persistence.PostPersist;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import org.springframework.data.domain.Persistable;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "page_views")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class PageViewEntity implements Persistable<String> {

    @Id
    @Column(name = "visitor_id", length = 36, nullable = false, updatable = false)
    private String visitorId;

    @Column(name = "viewed_at", nullable = false, insertable = false, updatable = false)
    private Instant viewedAt;

    @Transient
    @Getter(AccessLevel.NONE)
    private boolean newEntity = true;

    private PageViewEntity(String visitorId) {
        this.visitorId = visitorId;
    }

    public static PageViewEntity forVisitor(String visitorId) {
        return new PageViewEntity(visitorId);
    }

    @Override
    public String getId() {
        return visitorId;
    }

    @Override
    public boolean isNew() {
        return newEntity;
    }

    @PostLoad
    @PostPersist
    void markNotNew() {
        newEntity = false;
    }
}
