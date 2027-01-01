package com.youthdestination.place.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import com.youthdestination.place.model.DalatRouteArea;
import com.youthdestination.place.model.PlaceCategory;

public record PlaceSummaryResponse(
    UUID id,
    String slug,
    String name,
    PlaceCategory category,
    String categoryLabel,
    DalatRouteArea routeArea,
    String routeAreaLabel,
    String address,
    String description,
    double latitude,
    double longitude,
    Long priceMin,
    Long priceMax,
    String openingHours,
    List<String> tags,
    String imageUrl,
    BigDecimal avgRating,
    Double distanceMeters
) {
}
