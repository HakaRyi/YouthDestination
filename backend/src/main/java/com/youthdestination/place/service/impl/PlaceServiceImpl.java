package com.youthdestination.place.service.impl;

import java.util.Arrays;
import java.util.List;

import com.youthdestination.common.exception.ResourceNotFoundException;
import com.youthdestination.place.dto.PlaceSummaryResponse;
import com.youthdestination.place.dto.RouteAreaResponse;
import com.youthdestination.place.model.DalatRouteArea;
import com.youthdestination.place.model.Place;
import com.youthdestination.place.model.PlaceCategory;
import com.youthdestination.place.repository.PlaceRepository;
import com.youthdestination.place.service.PlaceService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PlaceServiceImpl implements PlaceService {

    private static final String APPROVED = "APPROVED";

    private final PlaceRepository placeRepository;

    public PlaceServiceImpl(PlaceRepository placeRepository) {
        this.placeRepository = placeRepository;
    }

    @Override
    public Page<PlaceSummaryResponse> searchPlaces(
        DalatRouteArea routeArea,
        PlaceCategory category,
        String query,
        Pageable pageable
    ) {
        String normalizedQuery = (query == null || query.isBlank()) ? null : query.trim();
        return placeRepository.searchApproved(
            routeArea != null ? routeArea.name() : null,
            category != null ? category.name() : null,
            normalizedQuery,
            pageable
        ).map(this::toResponse);
    }

    @Override
    public Page<PlaceSummaryResponse> findNearbyPlaces(
        double lat,
        double lng,
        double radiusMeters,
        DalatRouteArea routeArea,
        PlaceCategory category,
        Pageable pageable
    ) {
        return placeRepository.findNearbyApproved(
            lat,
            lng,
            radiusMeters,
            routeArea != null ? routeArea.name() : null,
            category != null ? category.name() : null,
            pageable
        ).map(this::toResponse);
    }

    @Override
    public PlaceSummaryResponse getBySlug(String slug) {
        Place place = placeRepository.findBySlugAndStatus(slug, APPROVED)
            .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy địa điểm: " + slug));
        return toResponse(place);
    }

    @Override
    public List<RouteAreaResponse> listRoutes() {
        return Arrays.stream(DalatRouteArea.values())
            .map(area -> new RouteAreaResponse(area.name(), area.getLabel()))
            .toList();
    }

    private PlaceSummaryResponse toResponse(Place place) {
        return new PlaceSummaryResponse(
            place.getId(),
            place.getSlug(),
            place.getName(),
            place.getCategory(),
            place.getCategory().getLabel(),
            place.getWardArea(),
            place.getWardArea().getLabel(),
            place.getAddress(),
            place.getDescription(),
            place.getLatitude(),
            place.getLongitude(),
            place.getPriceMin(),
            place.getPriceMax(),
            place.getOpeningHours(),
            place.getTags() != null ? Arrays.asList(place.getTags()) : List.of(),
            place.getImageUrl(),
            place.getAvgRating(),
            null
        );
    }

    private PlaceSummaryResponse toResponse(PlaceRepository.PlaceWithDistance row) {
        PlaceCategory category = PlaceCategory.valueOf(row.getCategory());
        DalatRouteArea routeArea = DalatRouteArea.valueOf(row.getWardArea());
        return new PlaceSummaryResponse(
            row.getId(),
            row.getSlug(),
            row.getName(),
            category,
            category.getLabel(),
            routeArea,
            routeArea.getLabel(),
            row.getAddress(),
            row.getDescription(),
            row.getLatitude(),
            row.getLongitude(),
            row.getPriceMin(),
            row.getPriceMax(),
            row.getOpeningHours(),
            row.getTags() != null ? Arrays.asList(row.getTags()) : List.of(),
            row.getImageUrl(),
            row.getAvgRating(),
            row.getDistanceMeters()
        );
    }
}
