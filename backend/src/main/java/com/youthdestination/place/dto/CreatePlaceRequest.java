package com.youthdestination.place.dto;

import java.util.List;

import com.youthdestination.place.model.DalatRouteArea;
import com.youthdestination.place.model.PlaceCategory;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record CreatePlaceRequest(
    @NotBlank(message = "Tên địa điểm không được để trống")
    @Size(max = 200, message = "Tên địa điểm tối đa 200 ký tự")
    String name,

    @NotNull(message = "Vui lòng chọn danh mục")
    PlaceCategory category,

    @NotNull(message = "Vui lòng chọn cung đường Đà Lạt")
    DalatRouteArea routeArea,

    @NotBlank(message = "Địa chỉ không được để trống")
    @Size(max = 300, message = "Địa chỉ tối đa 300 ký tự")
    String address,

    String description,

    @DecimalMin(value = "-90.0", message = "Vĩ độ phải >= -90")
    @DecimalMax(value = "90.0", message = "Vĩ độ phải <= 90")
    double latitude,

    @DecimalMin(value = "-180.0", message = "Kinh độ phải >= -180")
    @DecimalMax(value = "180.0", message = "Kinh độ phải <= 180")
    double longitude,

    @PositiveOrZero(message = "Giá tối thiểu không được âm")
    Long priceMin,

    @PositiveOrZero(message = "Giá tối đa không được âm")
    Long priceMax,

    @Size(max = 80, message = "Giờ mở cửa tối đa 80 ký tự")
    String openingHours,

    List<String> tags,

    @Size(max = 500, message = "Đường dẫn ảnh tối đa 500 ký tự")
    String imageUrl
) {
}
