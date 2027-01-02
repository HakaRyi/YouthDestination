package com.youthdestination.place.repository;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import com.youthdestination.place.model.Place;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PlaceRepository extends JpaRepository<Place, UUID> {

    Optional<Place> findBySlugAndStatus(String slug, String status);

    boolean existsBySlug(String slug);

    @Query(
        value = """
            SELECT p.*
            FROM places p
            WHERE p.status = 'APPROVED'
              AND (CAST(:routeArea AS text) IS NULL OR p.ward_area = CAST(:routeArea AS text))
              AND (CAST(:category AS text) IS NULL OR p.category = CAST(:category AS text))
              AND (
                    CAST(:query AS text) IS NULL
                    OR p.name ILIKE '%' || CAST(:query AS text) || '%'
                    OR COALESCE(p.description, '') ILIKE '%' || CAST(:query AS text) || '%'
                  )
            ORDER BY p.avg_rating DESC, p.name ASC
            """,
        countQuery = """
            SELECT COUNT(*)
            FROM places p
            WHERE p.status = 'APPROVED'
              AND (CAST(:routeArea AS text) IS NULL OR p.ward_area = CAST(:routeArea AS text))
              AND (CAST(:category AS text) IS NULL OR p.category = CAST(:category AS text))
              AND (
                    CAST(:query AS text) IS NULL
                    OR p.name ILIKE '%' || CAST(:query AS text) || '%'
                    OR COALESCE(p.description, '') ILIKE '%' || CAST(:query AS text) || '%'
                  )
            """,
        nativeQuery = true
    )
    Page<Place> searchApproved(
        @Param("routeArea") String routeArea,
        @Param("category") String category,
        @Param("query") String query,
        Pageable pageable
    );

    @Query(
        value = """
            SELECT p.id AS id,
                   p.slug AS slug,
                   p.name AS name,
                   p.category AS category,
                   p.ward_area AS wardArea,
                   p.address AS address,
                   p.description AS description,
                   ST_Y(CAST(p.location AS geometry)) AS latitude,
                   ST_X(CAST(p.location AS geometry)) AS longitude,
                   p.price_min AS priceMin,
                   p.price_max AS priceMax,
                   p.opening_hours AS openingHours,
                   p.tags AS tags,
                   p.image_url AS imageUrl,
                   p.avg_rating AS avgRating,
                   ST_Distance(
                       p.location,
                       CAST(ST_SetSRID(ST_MakePoint(:lng, :lat), 4326) AS geography)
                   ) AS distanceMeters
            FROM places p
            WHERE p.status = 'APPROVED'
              AND (CAST(:routeArea AS text) IS NULL OR p.ward_area = CAST(:routeArea AS text))
              AND (CAST(:category AS text) IS NULL OR p.category = CAST(:category AS text))
              AND ST_DWithin(
                    p.location,
                    CAST(ST_SetSRID(ST_MakePoint(:lng, :lat), 4326) AS geography),
                    :radiusMeters
                  )
            ORDER BY distanceMeters ASC, p.avg_rating DESC
            """,
        countQuery = """
            SELECT COUNT(*)
            FROM places p
            WHERE p.status = 'APPROVED'
              AND (CAST(:routeArea AS text) IS NULL OR p.ward_area = CAST(:routeArea AS text))
              AND (CAST(:category AS text) IS NULL OR p.category = CAST(:category AS text))
              AND ST_DWithin(
                    p.location,
                    CAST(ST_SetSRID(ST_MakePoint(:lng, :lat), 4326) AS geography),
                    :radiusMeters
                  )
            """,
        nativeQuery = true
    )
    Page<PlaceWithDistance> findNearbyApproved(
        @Param("lat") double lat,
        @Param("lng") double lng,
        @Param("radiusMeters") double radiusMeters,
        @Param("routeArea") String routeArea,
        @Param("category") String category,
        Pageable pageable
    );

    interface PlaceWithDistance {
        UUID getId();
        String getSlug();
        String getName();
        String getCategory();
        String getWardArea();
        String getAddress();
        String getDescription();
        Double getLatitude();
        Double getLongitude();
        Long getPriceMin();
        Long getPriceMax();
        String getOpeningHours();
        String[] getTags();
        String getImageUrl();
        BigDecimal getAvgRating();
        Double getDistanceMeters();
    }
}
