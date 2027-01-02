package com.youthdestination.place.service;

import java.util.List;

import com.youthdestination.place.dto.CreatePlaceRequest;
import com.youthdestination.place.dto.CreatePlaceReviewRequest;
import com.youthdestination.place.dto.PlaceReviewResponse;
import com.youthdestination.place.dto.PlaceSummaryResponse;
import com.youthdestination.place.dto.RouteAreaResponse;
import com.youthdestination.place.model.DalatRouteArea;
import com.youthdestination.place.model.PlaceCategory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface PlaceService {

    Page<PlaceSummaryResponse> searchPlaces(
        DalatRouteArea routeArea,
        PlaceCategory category,
        String query,
        Pageable pageable
    );

    Page<PlaceSummaryResponse> findNearbyPlaces(
        double lat,
        double lng,
        double radiusMeters,
        DalatRouteArea routeArea,
        PlaceCategory category,
        Pageable pageable
    );

    PlaceSummaryResponse getBySlug(String slug);

    PlaceSummaryResponse createPlace(CreatePlaceRequest request);

    List<PlaceReviewResponse> listReviews(String slug);

    PlaceReviewResponse addReview(String slug, CreatePlaceReviewRequest request);

    List<RouteAreaResponse> listRoutes();
}
