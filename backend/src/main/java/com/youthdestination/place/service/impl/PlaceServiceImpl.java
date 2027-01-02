package com.youthdestination.place.service.impl;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.text.Normalizer;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

import com.youthdestination.common.exception.ResourceNotFoundException;
import com.youthdestination.place.dto.CreatePlaceRequest;
import com.youthdestination.place.dto.CreatePlaceReviewRequest;
import com.youthdestination.place.dto.PlaceReviewResponse;
import com.youthdestination.place.dto.PlaceSummaryResponse;
import com.youthdestination.place.dto.RouteAreaResponse;
import com.youthdestination.place.model.DalatRouteArea;
import com.youthdestination.place.model.Place;
import com.youthdestination.place.model.PlaceCategory;
import com.youthdestination.place.model.PlaceReview;
import com.youthdestination.place.repository.PlaceRepository;
import com.youthdestination.place.repository.PlaceReviewRepository;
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
    private final PlaceReviewRepository placeReviewRepository;

    public PlaceServiceImpl(PlaceRepository placeRepository, PlaceReviewRepository placeReviewRepository) {
        this.placeRepository = placeRepository;
        this.placeReviewRepository = placeReviewRepository;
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
        return toResponse(findApprovedPlace(slug));
    }

    @Override
    @Transactional
    public PlaceSummaryResponse createPlace(CreatePlaceRequest request) {
        String slug = generateUniqueSlug(request.name());
        String[] tags = request.tags() == null
            ? new String[0]
            : request.tags().stream().map(String::trim).filter(s -> !s.isEmpty()).toArray(String[]::new);

        // shortcut: auto-approve for group MVP, switch to PENDING + moderation when opening public UGC
        Place place = Place.create(
            slug,
            request.name().trim(),
            request.category(),
            request.routeArea(),
            request.address().trim(),
            trimOrNull(request.description()),
            request.longitude(),
            request.latitude(),
            request.priceMin(),
            request.priceMax(),
            trimOrNull(request.openingHours()),
            tags,
            trimOrNull(request.imageUrl()),
            APPROVED
        );

        return toResponse(placeRepository.save(place));
    }

    @Override
    public List<PlaceReviewResponse> listReviews(String slug) {
        Place place = findApprovedPlace(slug);
        return placeReviewRepository.findByPlaceIdOrderByCreatedAtDesc(place.getId()).stream()
            .map(this::toReviewResponse)
            .toList();
    }

    @Override
    @Transactional
    public PlaceReviewResponse addReview(String slug, CreatePlaceReviewRequest request) {
        Place place = findApprovedPlace(slug);
        PlaceReview review = PlaceReview.create(
            place.getId(),
            request.authorName().trim(),
            request.rating(),
            request.content().trim(),
            request.visitedMonth()
        );

        PlaceReview saved = placeReviewRepository.saveAndFlush(review);
        Double avg = placeReviewRepository.calculateAverageRating(place.getId());
        BigDecimal roundedAvg = BigDecimal.valueOf(avg != null ? avg : 0.0)
            .setScale(1, RoundingMode.HALF_UP);
        place.updateAvgRating(roundedAvg);
        placeRepository.save(place);

        return toReviewResponse(saved);
    }

    @Override
    public List<RouteAreaResponse> listRoutes() {
        return Arrays.stream(DalatRouteArea.values())
            .map(area -> new RouteAreaResponse(area.name(), area.getLabel()))
            .toList();
    }

    private Place findApprovedPlace(String slug) {
        return placeRepository.findBySlugAndStatus(slug, APPROVED)
            .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy địa điểm: " + slug));
    }

    private String generateUniqueSlug(String rawName) {
        String normalized = Normalizer.normalize(rawName.trim(), Normalizer.Form.NFD)
            .replaceAll("\\p{M}", "")
            .replace('đ', 'd')
            .replace('Đ', 'D')
            .toLowerCase(Locale.ROOT)
            .replaceAll("[^a-z0-9]+", "-")
            .replaceAll("^-+|-+$", "");

        String base = normalized.isEmpty() ? "dia-diem" : normalized;
        String candidate = base;
        int suffix = 2;
        while (placeRepository.existsBySlug(candidate)) {
            candidate = base + "-" + suffix++;
        }
        return candidate;
    }

    private String trimOrNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private PlaceReviewResponse toReviewResponse(PlaceReview review) {
        return new PlaceReviewResponse(
            review.getId(),
            review.getAuthorName(),
            review.getRating(),
            review.getContent(),
            review.getVisitedMonth(),
            review.getCreatedAt()
        );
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
