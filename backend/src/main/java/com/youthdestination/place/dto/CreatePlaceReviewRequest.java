package com.youthdestination.place.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreatePlaceReviewRequest(
    @NotBlank(message = "Vui lòng nhập tên người đánh giá")
    @Size(max = 100, message = "Tên tối đa 100 ký tự")
    String authorName,

    @Min(value = 1, message = "Số sao từ 1 đến 5")
    @Max(value = 5, message = "Số sao từ 1 đến 5")
    int rating,

    @NotBlank(message = "Vui lòng nhập cảm nhận")
    @Size(max = 2000, message = "Nội dung tối đa 2000 ký tự")
    String content,

    @Min(value = 1, message = "Tháng đi từ 1 đến 12")
    @Max(value = 12, message = "Tháng đi từ 1 đến 12")
    Integer visitedMonth
) {
}
