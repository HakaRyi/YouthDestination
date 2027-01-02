package com.youthdestination.place.controller;

import java.util.List;

import com.youthdestination.common.response.ApiResponse;
import com.youthdestination.place.dto.CreatePlaceRequest;
import com.youthdestination.place.dto.CreatePlaceReviewRequest;
import com.youthdestination.place.dto.PlaceReviewResponse;
import com.youthdestination.place.dto.PlaceSummaryResponse;
import com.youthdestination.place.dto.RouteAreaResponse;
import com.youthdestination.place.model.DalatRouteArea;
import com.youthdestination.place.model.PlaceCategory;
import com.youthdestination.place.service.PlaceService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/places")
public class PlaceController {

    private static final int MAX_PAGE_SIZE = 50;

    private final PlaceService placeService;

    public PlaceController(PlaceService placeService) {
        this.placeService = placeService;
    }

    @GetMapping
    public ApiResponse<Page<PlaceSummaryResponse>> listPlaces(
        @RequestParam(required = false) DalatRouteArea routeArea,
        @RequestParam(required = false) PlaceCategory category,
        @RequestParam(required = false) String q,
        @RequestParam(required = false) Double lat,
        @RequestParam(required = false) Double lng,
        @RequestParam(defaultValue = "3000") double radiusMeters,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "12") int size
    ) {
        int safePage = Math.max(0, page);
        int safeSize = Math.min(Math.max(1, size), MAX_PAGE_SIZE);
        PageRequest pageable = PageRequest.of(safePage, safeSize);

        Page<PlaceSummaryResponse> result = (lat != null && lng != null)
            ? placeService.findNearbyPlaces(lat, lng, radiusMeters, routeArea, category, pageable)
            : placeService.searchPlaces(routeArea, category, q, pageable);

        return ApiResponse.ok(result);
    }

    @GetMapping("/{slug}")
    public ApiResponse<PlaceSummaryResponse> getPlaceBySlug(@PathVariable String slug) {
        return ApiResponse.ok(placeService.getBySlug(slug));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PlaceSummaryResponse> createPlace(@Valid @RequestBody CreatePlaceRequest request) {
        return ApiResponse.ok("Đã thêm địa điểm mới", placeService.createPlace(request));
    }

    @GetMapping("/{slug}/reviews")
    public ApiResponse<List<PlaceReviewResponse>> listReviews(@PathVariable String slug) {
        return ApiResponse.ok(placeService.listReviews(slug));
    }

    @PostMapping("/{slug}/reviews")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PlaceReviewResponse> addReview(
        @PathVariable String slug,
        @Valid @RequestBody CreatePlaceReviewRequest request
    ) {
        return ApiResponse.ok("Đã gửi đánh giá", placeService.addReview(slug, request));
    }

    @GetMapping("/routes")
    public ApiResponse<List<RouteAreaResponse>> listRoutes() {
        return ApiResponse.ok(placeService.listRoutes());
    }
}
