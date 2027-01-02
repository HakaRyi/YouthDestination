package com.youthdestination.place.model;

import java.time.Instant;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "place_reviews")
public class PlaceReview {

    @Id
    private UUID id;

    @Column(name = "place_id", nullable = false)
    private UUID placeId;

    @Column(name = "author_name", nullable = false, length = 100)
    private String authorName;

    @Column(nullable = false)
    private short rating;

    @Column(nullable = false, columnDefinition = "text")
    private String content;

    @Column(name = "visited_month")
    private Short visitedMonth;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected PlaceReview() {
    }

    public static PlaceReview create(
        UUID placeId,
        String authorName,
        int rating,
        String content,
        Integer visitedMonth
    ) {
        PlaceReview review = new PlaceReview();
        review.id = UUID.randomUUID();
        review.placeId = placeId;
        review.authorName = authorName;
        review.rating = (short) rating;
        review.content = content;
        review.visitedMonth = visitedMonth != null ? visitedMonth.shortValue() : null;
        review.createdAt = Instant.now();
        return review;
    }

    public UUID getId() { return id; }
    public UUID getPlaceId() { return placeId; }
    public String getAuthorName() { return authorName; }
    public int getRating() { return rating; }
    public String getContent() { return content; }
    public Integer getVisitedMonth() { return visitedMonth != null ? visitedMonth.intValue() : null; }
    public Instant getCreatedAt() { return createdAt; }
}
