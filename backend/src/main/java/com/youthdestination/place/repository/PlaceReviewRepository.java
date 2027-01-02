package com.youthdestination.place.repository;

import java.util.List;
import java.util.UUID;

import com.youthdestination.place.model.PlaceReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PlaceReviewRepository extends JpaRepository<PlaceReview, UUID> {

    List<PlaceReview> findByPlaceIdOrderByCreatedAtDesc(UUID placeId);

    @Query("SELECT COALESCE(AVG(r.rating), 0) FROM PlaceReview r WHERE r.placeId = :placeId")
    Double calculateAverageRating(@Param("placeId") UUID placeId);
}
