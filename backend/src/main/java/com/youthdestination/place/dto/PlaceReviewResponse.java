package com.youthdestination.place.dto;

import java.time.Instant;
import java.util.UUID;

public record PlaceReviewResponse(
    UUID id,
    String authorName,
    int rating,
    String content,
    Integer visitedMonth,
    Instant createdAt
) {
}
