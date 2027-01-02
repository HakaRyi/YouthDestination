package com.youthdestination.place.model;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.locationtech.jts.geom.Coordinate;
import org.locationtech.jts.geom.GeometryFactory;
import org.locationtech.jts.geom.Point;
import org.locationtech.jts.geom.PrecisionModel;

@Entity
@Table(name = "places")
public class Place {

    private static final GeometryFactory GEOMETRY_FACTORY =
        new GeometryFactory(new PrecisionModel(), 4326);

    @Id
    private UUID id;

    @Column(nullable = false, unique = true, length = 160)
    private String slug;

    @Column(nullable = false, length = 200)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 40)
    private PlaceCategory category;

    @Enumerated(EnumType.STRING)
    @Column(name = "ward_area", nullable = false, length = 80)
    private DalatRouteArea wardArea;

    @Column(nullable = false, length = 300)
    private String address;

    @Column(columnDefinition = "text")
    private String description;

    // PostGIS geography(Point, 4326): JTS luôn lưu (x = longitude, y = latitude)
    @Column(name = "location", columnDefinition = "geography(Point, 4326)", nullable = false)
    private Point location;

    @Column(name = "price_min")
    private Long priceMin;

    @Column(name = "price_max")
    private Long priceMax;

    @Column(name = "opening_hours", length = 80)
    private String openingHours;

    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(name = "tags", columnDefinition = "text[]", nullable = false)
    private String[] tags = new String[0];

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Column(name = "avg_rating", precision = 2, scale = 1, nullable = false)
    private BigDecimal avgRating;

    @Column(nullable = false, length = 20)
    private String status;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected Place() {
    }

    public static Place create(
        String slug,
        String name,
        PlaceCategory category,
        DalatRouteArea wardArea,
        String address,
        String description,
        double longitude,
        double latitude,
        Long priceMin,
        Long priceMax,
        String openingHours,
        String[] tags,
        String imageUrl,
        String status
    ) {
        Place place = new Place();
        place.id = UUID.randomUUID();
        place.slug = slug;
        place.name = name;
        place.category = category;
        place.wardArea = wardArea;
        place.address = address;
        place.description = description;
        place.location = createPoint(longitude, latitude);
        place.priceMin = priceMin;
        place.priceMax = priceMax;
        place.openingHours = openingHours;
        place.tags = tags != null ? tags : new String[0];
        place.imageUrl = imageUrl;
        place.avgRating = BigDecimal.ZERO.setScale(1);
        place.status = status;
        place.createdAt = Instant.now();
        return place;
    }

    public void updateAvgRating(BigDecimal avgRating) {
        this.avgRating = avgRating;
    }

    /**
     * Đóng gói việc tạo Point tại duy nhất một nơi để tránh nhầm thứ tự (lat, lng).
     * Trong JTS và PostGIS: x = kinh độ (lng), y = vĩ độ (lat).
     */
    public static Point createPoint(double lng, double lat) {
        return GEOMETRY_FACTORY.createPoint(new Coordinate(lng, lat));
    }

    public double getLatitude() {
        return location.getY();
    }

    public double getLongitude() {
        return location.getX();
    }

    public UUID getId() { return id; }
    public String getSlug() { return slug; }
    public String getName() { return name; }
    public PlaceCategory getCategory() { return category; }
    public DalatRouteArea getWardArea() { return wardArea; }
    public String getAddress() { return address; }
    public String getDescription() { return description; }
    public Long getPriceMin() { return priceMin; }
    public Long getPriceMax() { return priceMax; }
    public String getOpeningHours() { return openingHours; }
    public String[] getTags() { return tags; }
    public String getImageUrl() { return imageUrl; }
    public BigDecimal getAvgRating() { return avgRating; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
}
